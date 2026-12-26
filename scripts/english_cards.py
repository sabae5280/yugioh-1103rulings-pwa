"""Prepare U.S. print candidates, import checked bilingual copy and audit the live data."""
from collections import defaultdict
from datetime import date
import json
import re
from urllib.request import urlopen


CUTOFF = "2014-03-20"
DB = "https://www.db.yugioh-card.com/yugiohdb/card_search.action?ope=2&cid={}&request_locale=en"
FILES = {kind: f"card-english-{kind}s.js" for kind in ("monster", "spell", "trap")}


def select_print(prints):
    # Keep the official order for ties. Undated promos require an independent check.
    dated = [row for row in prints if row[0]]
    if not dated:
        raise ValueError("米国での発売日を確認できません。")
    for day, _, _ in dated:
        date.fromisoformat(day)
    eligible = [row for row in dated if row[0] <= CUTOFF]
    return max(eligible, key=lambda row: row[0]) if eligible else min(dated, key=lambda row: row[0])


def prepare(page, card):
    url = DB.format(card["cid"])
    with urlopen(url, timeout=30) as response:
        source = response.read().decode("utf-8")
    # Use the DB for print history only. Its current text can differ from the selected print.
    name, prints = page.evaluate(r"""html => {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const rows = [...doc.querySelectorAll('.t_row > .inside')].filter(r => r.querySelector('.card_number'));
        const read = (r, selector) => r.querySelector(selector)?.textContent.trim().replace(/\s+/g, ' ') || '';
        return [doc.title.split(' |')[0].trim(), rows.map(r =>
            [read(r, '.time'), read(r, '.card_number'), read(r, '.pack_name')])];
    }""", source)
    day, code, pack = select_print(prints)
    entry = dict(name=name, date=day, code=code, pack=pack, text="", literal="", reference="")
    return dict(cid=card["cid"], card=card["name"], database=url, prints=prints, entry=entry)


def validate(entry):
    for field in ("name", "date", "code", "pack", "text", "literal"):
        if not isinstance(entry.get(field), str) or not entry[field].strip():
            raise ValueError(f"{field} が未登録です。")
    day = entry["date"]
    if entry.get("promo") and re.fullmatch(r"\d{4}-\d{2}", day):
        day += "-01"  # Some subscription bonuses are dated only to the month.
    if date.fromisoformat(day).isoformat() != day:
        raise ValueError("発売日の形式を確認してください。")
    if (day > CUTOFF) != bool(entry.get("first")):
        raise ValueError("基準日と米国初版の表示が一致しません。")
    link = entry.get("errata") or entry.get("reference") or ""
    if not re.match(r"https://(?:yugipedia\.com|yugioh\.fandom\.com)/wiki/\S+", link):
        raise ValueError("収録版の改訂履歴または出典がありません。")


def register(root, missing, drafts):
    """Check the entire batch before appending each CID to its type's existing data file."""
    additions = defaultdict(list)
    seen = set()
    for row in drafts:
        cid = row["cid"]
        card = missing.get(cid)
        if not card or cid in seen or row["card"] != card["name"]:
            raise ValueError(f"CID {cid} の重複・既存登録・カード名を確認してください。")
        seen.add(cid)
        entry = row["entry"].copy()
        if not entry.get("reference"):
            entry.pop("reference", None)
        day = select_print(row["prints"])[0]
        if entry["date"] != day or [day, entry["code"], entry["pack"]] not in row["prints"]:
            raise ValueError(f'{card["name"]} の収録版と基準日が一致しません。')
        if day > CUTOFF:
            entry["first"] = True
        validate(entry)
        data = json.dumps(entry, ensure_ascii=False, separators=(",", ":"))
        additions[root / FILES[card["type"]]].append(f"  {cid}: {data},\n")
    if seen != missing.keys():
        raise ValueError("未登録のカードと英語版原稿の対象が一致しません。")
    updates = {}
    for path, lines in additions.items():
        original = path.read_text(encoding="utf-8")
        if not original.endswith("});\n") or not original[:-4].rstrip().endswith(","):
            raise ValueError(f"{path.name} の末尾を確認してください。")
        updates[path] = original[:-4] + "".join(lines) + original[-4:]
    for path, contents in updates.items():
        path.write_text(contents, encoding="utf-8")


def check_english(page, root, draft=None):
    # Shared pages may hold multiple cards. Tokens use their parent's entry.
    cards, editions = page.evaluate("""async () => {
        await Promise.all(["trap", "spell", "monster"].map(window.loadEnglishCards));
        const published = new Set(allRulings.map(item => item.name));
        const cards = Object.entries(GBCardRecords)
            .filter(([name]) => published.has(name))
            .flatMap(([, records]) => records)
            .filter(d => !d.parent)
            .map(d => ({cid:d.cid, name:d.name, type:d.stats.type}));
        return [cards, window.GBEnglishCards || {}];
    }""")
    missing = {}
    for card in cards:
        cid = card.get("cid")
        if not isinstance(cid, int) or cid < 1 or card["type"] not in FILES:
            raise ValueError(f'{card["name"]} のCID・カード種別を確認してください。')
        if str(cid) not in editions:
            missing[cid] = card
            continue
        try:
            validate(editions[str(cid)])
        except ValueError as exc:
            raise ValueError(f'{card["name"]}（CID {cid}）の英語版：{exc}') from exc
    if not missing:
        print(f"英語版 {len(cards)}枚の英文・直訳・収録情報を点検しました。")
        return
    if draft:
        if draft.exists():
            register(root, missing, json.loads(draft.read_text(encoding="utf-8")))
            print(f"英語版 {len(missing)}枚を登録しました。")
            page.reload(wait_until="domcontentloaded")
            return check_english(page, root)
        rows = [prepare(page, card) for card in missing.values()]
        with draft.open("x", encoding="utf-8") as out:
            json.dump(rows, out, ensure_ascii=False, indent=2)
        print(f"米国版の収録候補を {draft} に保存しました。収録版の英文・直訳・出典を確認して再実行してください。")
    names = "、".join(card["name"] for card in missing.values())
    raise ValueError(f"英語版未登録 {len(missing)}枚：{names}")
