#!/usr/bin/env python3
"""Writes the Indonesian pages (id/) from the English pages and i18n/id.json.

Run it after changing an English page or a translation:  python3 tools/build_id.py
With --check it writes nothing and fails when id/ is out of date.
"""
import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HOST = "https://snapsl.dglabs-ai.dev"
PAGES = {"index.html": "/", "beta/index.html": "/beta/", "privacy/index.html": "/privacy/"}
WORDS = json.loads((ROOT / "i18n/id.json").read_text(encoding="utf-8"))
NOTE = "<!-- Written by tools/build_id.py. Edit the English page or i18n/id.json. -->\n"


def look_up(table, key, page):
    if key not in WORDS[table]:
        sys.exit(f"{page}: no Indonesian {table} for: {key}")
    return html.escape(WORDS[table][key], quote=table != "text")


def swap(text, old, new, page):
    if old not in text:
        sys.exit(f"{page}: expected to find: {old}")
    return text.replace(old, new)


def build(page, path):
    s = (ROOT / page).read_text(encoding="utf-8")
    tagged = len(re.findall(r"data-i18n=", s))
    s, done = re.subn(r'(data-i18n="(\w+)"[^>]*>)[^<]*(?=</)',
                      lambda m: m[1] + look_up("text", m[2], page), s)
    if done != tagged:
        sys.exit(f"{page}: {tagged - done} data-i18n elements hold other tags; use plain text only")
    head, body = s.split("</head>", 1)
    body = re.sub(r'\b(alt|aria-label|placeholder)="([^"]+)"',
                  lambda m: f'{m[1]}="{look_up("attrs", html.unescape(m[2]), page)}"', body)
    # Links between pages stay in Indonesian; the language switch keeps its own addresses.
    body = re.sub(r'href="/(?=["#]|beta/|privacy/)(?![^>]*data-lang)', 'href="/id/', body)
    body = swap(body, ' aria-current="true">EN', ">EN", page)
    body = swap(body, ">ID</a>", ' aria-current="true">ID</a>', page)
    for old, new in WORDS["meta"].items():
        head = head.replace(old, new)
    head = swap(head, '<html lang="en">', '<html lang="id">', page)
    head = swap(head, f'rel="canonical" href="{HOST}{path}"', f'rel="canonical" href="{HOST}/id{path}"', page)
    head = swap(head, f'property="og:url" content="{HOST}{path}"', f'property="og:url" content="{HOST}/id{path}"', page)
    head = swap(head, 'og:locale" content="en_US"', 'og:locale" content="id_ID"', page)
    head = swap(head, 'og:locale:alternate" content="id_ID"', 'og:locale:alternate" content="en_US"', page)
    head = swap(head, "/assets/share/en.jpg", "/assets/share/id.jpg", page)
    title = re.search(r"<title>(.*?)</title>", head)[1]
    if title not in WORDS["meta"].values():
        sys.exit(f"{page}: the title has no Indonesian version in i18n/id.json")
    description = re.search(r'name="description" content="(.*?)"', head)[1]
    if description not in WORDS["meta"].values():
        sys.exit(f"{page}: the description has no Indonesian version in i18n/id.json")
    return swap(head + "</head>" + body, "<!DOCTYPE html>\n", "<!DOCTYPE html>\n" + NOTE, page)


stale = []
for page, path in PAGES.items():
    target = ROOT / "id" / page
    text = build(page, path)
    if target.exists() and target.read_text(encoding="utf-8") == text:
        continue
    stale.append(f"id/{page}")
    if "--check" not in sys.argv:
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(text, encoding="utf-8")
if stale and "--check" in sys.argv:
    sys.exit("Out of date, run python3 tools/build_id.py: " + ", ".join(stale))
print("Wrote " + ", ".join(stale) if stale else "id/ is up to date")
