"""Check the live card renderer against the card data in the current checkout."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import os
import shutil
import sys

from playwright.sync_api import sync_playwright


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def main():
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
        review = page.evaluate("() => GBProfile.auditEffectTags(allRulings)")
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
