"""Check the live card renderer against the card data in the current checkout."""
from argparse import ArgumentParser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import hashlib
import os
import shutil
import sys

from playwright.sync_api import sync_playwright

from english_cards import check_english


# 管理者承認済みのカード名・質問・回答を改行で結合した原稿。変更時は AGENTS.md を参照。
PROTECTED_HUMOR = {
    "R-JAIN0001": "8034dfe55667cb25382d116a61edae0edeb7c8d8619947a0b1a47bca2c50817d",
    "R-461GW001": "955311d8557dd9cf83646e96e21efb3875e0a70f16c71c1bbbb940bc98cbbfe0",
    "R-4M10LXC7": "273960af25d9714fc1412cabb97aa6dcad115669382d0a81bd1d6925edfb1101",
    "R-3BV4KS4I": "0c721d3948f2d4e094992992fc87649b3f94acf5429378675c9a956f29dfe1c4",
    "R-ABZ00001": "03a58deda43a92fa1e3bbfcdc605d3aea119cdd5532e8853accb39dd77d29a0e",
    "R-BF691004": "30e4de99a2bdbda541e973a2c36bf6fcd5a28b9fc7360f96719381ab9f255dcf",
}


def check_humor(page):
    rows = page.evaluate(r"""() => {
        const rows = [];
        for (const item of allRulings) {
            const humor = (item.qa || []).filter(q => q.humor);
            if (!humor.length) continue;
            const panel = document.createElement('div');
            panel.innerHTML = qaPanel(item);
            const nodes = [...panel.querySelectorAll('.qa-item')].slice(-humor.length);
            humor.forEach((q, index) => {
                const node = nodes[index];
                const notice = node?.querySelector('.answer-body > .answer-line > small');
                const folds = [...(node?.querySelectorAll('details.answer-disclosure') || [])];
                const valid = node?.dataset.qaId === q.managementId && node.hasAttribute('data-humor')
                    && notice?.textContent === '※ネタです' && qaPlainText(node).includes('※ネタです')
                    && folds.length === (q.answer.match(/\[\[補足:/g) || []).length
                    && folds.every(fold => !fold.open) && !rulingEntries(item).includes(q);
                rows.push([q.managementId, [item.name, q.question, q.answer].join('\n'), !!valid]);
            });
        }
        return rows;
    }""")
    if sorted(key for key, _, _ in rows) != sorted(PROTECTED_HUMOR):
        sys.exit("ユーモアQ&Aの追加・削除または管理IDの変更・重複を検出しました。AGENTS.md を確認してください。")
    for key, manuscript, valid in rows:
        if hashlib.sha256(manuscript.encode()).hexdigest() != PROTECTED_HUMOR[key]:
            sys.exit(f"{key} のユーモアQ&A原稿が変更されています。AGENTS.md を確認してください。")
        if not valid:
            sys.exit(f"{key} のユーモアQ&Aの掲載位置・注記・綴じ込み・集計を確認してください。")
    print(f"ユーモアQ&A {len(rows)}件の原稿と表示を点検しました。")


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def main():
    parser = ArgumentParser()
    parser.add_argument("--english", type=Path, metavar="JSON",
                        help="未登録カードの米国版候補を新規JSONへ出力、または確認済みJSONを登録")
    args = parser.parse_args()
    root = Path(__file__).resolve().parents[1]
    handler = partial(QuietHandler, directory=str(root))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as playwright:
        Thread(target=server.serve_forever, daemon=True).start()
        origin = f"http://127.0.0.1:{server.server_port}/"
        executable = os.environ.get("CHROME_BIN") or shutil.which("google-chrome") or shutil.which("chromium")
        browser = playwright.chromium.launch(executable_path=executable)
        page = browser.new_page(service_workers="block")
        page.route("**/*", lambda route: route.continue_() if
                   route.request.url.startswith(origin) and route.request.resource_type in
                   {"document", "script", "stylesheet"} else route.abort())
        page.goto(origin, wait_until="domcontentloaded")
        try:
            check_english(page, root, args.english)
        except (ValueError, OSError) as error:
            sys.exit(str(error))
        review = page.evaluate("() => GBProfile.auditEffectTags(allRulings)")
        check_humor(page)
        browser.close()
        server.shutdown()

    if not review["cards"] or not review["editions"]:
        sys.exit("掲載カードを読み込めませんでした。")
    for issue in review["issues"]:
        print(f'{issue["status"]}  {issue["name"]} {issue["edition"]}  {issue["reason"]}')
    print(f'{review["cards"]}掲載項目・{review["editions"]}件のカード表示を点検しました。')
    return int(any(issue["status"] != "保留" for issue in review["issues"]))


if __name__ == "__main__":
    sys.exit(main())
