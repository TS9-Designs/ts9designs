#!/usr/bin/env python3
"""Tell IndexNow search engines (Bing and others) about every URL in sitemap.xml.

Run from the repo root after GitHub Pages has deployed, and again whenever pages change:
    python3 tools/indexnow.py
The key file (<key>.txt in the repo root) must be live at https://www.ts9designs.com/<key>.txt.
"""
import json
import pathlib
import re
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
KEY = "2acee1a2d305453d60a7d687c50dbd67"
HOST = "www.ts9designs.com"

urls = re.findall(r"<loc>([^<]+)</loc>", (ROOT / "sitemap.xml").read_text())
body = json.dumps({
    "host": HOST,
    "key": KEY,
    "keyLocation": f"https://{HOST}/{KEY}.txt",
    "urlList": urls,
}).encode()
req = urllib.request.Request(
    "https://api.indexnow.org/indexnow",
    data=body,
    headers={"Content-Type": "application/json; charset=utf-8"},
)
with urllib.request.urlopen(req) as resp:
    print(f"{resp.status}: submitted {len(urls)} URLs (200 or 202 means accepted)")
