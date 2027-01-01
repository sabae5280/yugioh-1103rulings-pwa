"""Rebuild media-list.json after changing images, with the same browser as check-effect-tags.py."""
import json
import os
from pathlib import Path
import re
import shutil
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
IMAGE = re.compile(r"[A-Za-z0-9_][A-Za-z0-9_/-]*\.(?:png|webp|jpe?g|svg|gif)\b(?:\?v=\d+)?")
ORIGIN = "http://localhost/"


def read(file):
    return (ROOT / file).read_text(encoding="utf8")


def public_cards():
    # 差し替え前の画像を取り込まないよう、裁定の上書きを反映した状態で参照する。
    def local(route):
        file = ROOT / (urlsplit(route.request.url).path[1:] or "index.html")
        if (route.request.url.startswith(ORIGIN) and file.is_file() and file.parent == ROOT
                and file.suffix in {".html", ".js", ".css"}):
            route.fulfill(path=file)
        else:
            route.abort()

    with sync_playwright() as p:
        executable = os.environ.get("CHROME_BIN") or shutil.which("google-chrome") or shutil.which("chromium")
        browser = p.chromium.launch(executable_path=executable)
        page = browser.new_page(service_workers="block")
        page.route("**/*", local)
        page.goto(ORIGIN, wait_until="domcontentloaded")
        return page.evaluate("""() => [
          JSON.stringify([allRulings, GBBattleCards, GBCardRecords]),
          CARD_IMAGE_PREVIEWS, MR2Guides, allRulings.map(card => card.name)
        ]""")


def collect():
    cards, previews, guides, names = public_cards()
    images = set(IMAGE.findall(cards))
    # 現在の画面から参照される固定画像。カードの旧データ、余白指定表、未使用ファイルは除外。
    sources = {"index.html", "damage-step.html", "mr2-guide.html", "kaiser-board.html"}
    for page in list(sources):
        sources.update(re.findall(r'\b([\w-]+\.(?:js|css))\b', read(page)))
    for file in sources:
        if (file.startswith(("rulings", "mr2-", "card-english-")) or file in {
            "sw.js", "card-margins.js", "card-image-previews.js", "site-enhancements.js"
        } or not (ROOT / file).is_file()):
            continue
        images.update(IMAGE.findall(re.sub(r"^\s*//.*", "", read(file), flags=re.M)))

    # 動的に組み立てる URL も画面と同じ版指定で収録する。
    credits = read("contributors.js")
    for file in (ROOT / "images/credits").glob("*.webp"):
        if f'"{file.stem.removesuffix("-sm")}"' in credits:
            images.add(file.relative_to(ROOT).as_posix())
    recipes = read("credit-cards.js").split("const recipeOnly = {")[1].split("\n};")[0]
    for name, cid in re.findall(r'"([^"]+)":\s*\{"cid":(\d+)', recipes):
        if name not in names:
            images.add(f"recipe-{cid}.png")
    for mode, guide in guides.items():
        images.add(guide["source"] + (".webp" if mode == "valley" else ".png"))
        images.update(f"{mode}-{art}.webp?v=519" for art in ["cards", "decor"])
    for file in ROOT.glob("flow-*.jpg"):
        if f"'{file.stem[5:]}'" in read("decision-flow.js"):
            images.add(file.name)
    for file in (ROOT / "images/guide").glob("*.webp"):
        name = re.sub(r"^death-guide-|-(?:site|open|closed)$", "", file.stem)
        if f"'{name}'" in read("menu-guide.js"):
            images.add(file.relative_to(ROOT).as_posix())
    images.update(f"images/heroes-20261012/hero-{i:02}.webp?v=648" for i in range(1, 20))
    images.update(value.removeprefix("./") for key, value in previews.items()
                  if key.removeprefix("./") in images)
    images.difference_update({"icons/icon-192.png", "icons/icon-512.png"})
    return {url: (ROOT / url.split("?")[0]).stat().st_size for url in sorted(images)
            if (ROOT / url.split("?")[0]).is_file()}


if __name__ == "__main__":
    media = collect()
    (ROOT / "media-list.json").write_text(json.dumps(media, indent=2) + "\n", encoding="utf8")
    print(f"{len(media):,} images, {sum(media.values()) / 1e6:.1f} MB")
