"""Build only the cross-referenced readings used to accelerate full-text search."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import shutil
from threading import Thread

from playwright.sync_api import sync_playwright


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


root = Path(__file__).resolve().parents[1]
handler = partial(Quiet, directory=str(root))
with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as p:
    Thread(target=server.serve_forever, daemon=True).start()
    origin = f"http://127.0.0.1:{server.server_port}/"
    executable = os.environ.get("CHROME_BIN") or shutil.which("google-chrome") or shutil.which("chromium")
    browser = p.chromium.launch(executable_path=executable)
    page = browser.new_page(service_workers="block")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("**/*", lambda route: route.continue_() if
               route.request.url.startswith(origin) and route.request.resource_type in
               {"document", "script", "stylesheet"} else route.abort())
    page.goto(origin, wait_until="domcontentloaded")
    # Use the published renderer and the unaccelerated matcher, even when an old index is present.
    index = page.evaluate("""() => {
        const cards = Object.create(null), words = new Map(), values = [];
        for (const item of allRulings) {
            const raw = searchableText(item);
            const text = searchBaseText(raw);
            const expanded = expandSearchText(raw);
            const extra = expanded.slice(text.length + 1).split(" ").filter(Boolean);
            const ids = extra.map(word => {
                if (!words.has(word)) words.set(word, values.push(word) - 1);
                return words.get(word);
            });
            if ([text, ...ids.map(i => values[i])].join(" ") !== expanded)
                throw Error(item.name);
            cards[item.name] = [searchTextKey(text), ...ids];
        }
        return {version: SITE_RELEASE.version, words: values, cards};
    }""")
    browser.close()
    server.shutdown()

if errors or not index["cards"]:
    raise RuntimeError(errors or "検索対象がありません。")
file = root / "search-readings.json"
file.write_text(json.dumps(index, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
print(f'{index["version"]}  {len(index["cards"])}件  {file.stat().st_size:,} bytes')
