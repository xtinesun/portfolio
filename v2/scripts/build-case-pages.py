#!/usr/bin/env python3
"""
Builds the Portfolio 2.0 case-study pages and resume page from the main site's versions.

    cd v2 && python3 scripts/build-case-pages.py

For each ../case-study-0N.html it keeps all the content, media and interactions, and:
  - swaps the old top header, "On this page" nav, footer and gesture button
    for the 2.0 shell (side rail, color slider, grid, gesture mode, footer: src/case.ts)
  - points styles and scripts at the shared copies in public/
  - sends links that don't exist in 2.0 to christinenoh.com
  - drops Add to Bag and Personalization from "More projects"
  - swaps each header visual for the same crisp laptop image used on the homepage

Edit the original case study, then run this again. Don't edit the generated files by hand.
"""
import json
import re
from pathlib import Path

V2 = Path(__file__).resolve().parent.parent
ROOT = V2.parent
PAGES = ["case-study-01.html", "case-study-02.html", "case-study-03.html", "resume.html"]

# Resume sections get ids (handy for links), but the resume has no side-rail section nav.
RESUME_SECTIONS = [
    ('<div class="experience">', "experience", "Experience"),
    ('<div class="skills-wide">', "skills", "Skills"),
    ('<div class="bottom-col">', "education", "Education"),
]
SITE = "https://christinenoh.com"

# Header image per case study: the homepage's laptop "stage" image (assets/stage/).
HEROES = {
    "case-study-01.html": ("stage-cs.webp", "Creator Studio picking AI-suggested highlights from a video, with the finished social post beside it"),
    "case-study-02.html": ("stage-ab.webp", "Two email versions side by side, with the A, B and winner split in front"),
    "case-study-03.html": ("stage-ctd.webp", "Setting up a Comment to DM automation, with the keyword trigger card in front"),
}

FONTS = (
    '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500'
    "&family=Lora:ital,wght@0,400;0,500;0,600;1,400;1,500"
    '&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet" />'
)
RESTORE = """<script>
      // Case studies open in White. Paint the visitor's saved case-study color (or White) and grid
      // choice before the page shows, so nothing flashes.
      try {
        var v = JSON.parse(localStorage.getItem('cn-case-tone-vars') || 'null') ||
          { '--bg': '#ffffff', '--panel': '#f2f2f2', '--text': '#111111', '--muted': '#5f5f5f', '--line': '#e6e6e6', '--accent': '#a8432e' };
        for (var k in v) document.documentElement.style.setProperty(k, v[k]);
        document.documentElement.dataset.dark = localStorage.getItem('cn-case-tone-dark') || 'false';
        if (localStorage.getItem('cn-grid') === '1') document.documentElement.dataset.grid = 'on';
      } catch (e) {}
    </script>"""


def cut(html: str, pattern: str) -> tuple[str, str]:
    """Remove the first match of pattern; return (new_html, removed_text)."""
    m = re.search(pattern, html, flags=re.S)
    if not m:
        raise SystemExit(f"Pattern not found: {pattern[:60]}")
    return html[: m.start()] + html[m.end() :], m.group(0)


def replace_element(html: str, class_name: str, new: str) -> str:
    """Replace the whole element (with everything nested in it) whose class list includes class_name."""
    m = re.search(r'<(div|figure)\b[^>]*class="[^"]*\b' + re.escape(class_name) + r'\b[^"]*"[^>]*>', html)
    if not m:
        raise SystemExit(f"Element not found: {class_name}")
    tag = m.group(1)
    depth, pos = 0, m.start()
    for t in re.finditer(rf"<(/?){tag}\b[^>]*>", html[m.start():]):
        depth += -1 if t.group(1) else 1
        if depth == 0:
            end = m.start() + t.end()
            return html[: m.start()] + new + html[end:]
    raise SystemExit(f"Unclosed element: {class_name}")


def build(name: str) -> None:
    html = (ROOT / name).read_text(encoding="utf-8")

    # Head: shared styles from public/, new fonts, color restore.
    # Shared styles from public/, kept in their original spot so page-specific styles still win.
    html = re.sub(r'<link rel="stylesheet" href="\./(styles|mockups)\.css[^"]*" />', r'<link rel="stylesheet" href="/\1.css" />', html)
    html = re.sub(r'<link\s+href="https://fonts\.googleapis\.com/css2\?[^"]*"\s+rel="stylesheet"\s*/>', FONTS, html, flags=re.S)
    html = html.replace("</head>", "    " + RESTORE + "\n  </head>", 1)

    # Old shell pieces out.
    html, _ = cut(html, r'\s*<header class="site-header" data-header>.*?</header>')
    is_resume = name == "resume.html"
    if is_resume:
        nav = ""
        for marker, sid, _label in RESUME_SECTIONS:
            assert marker in html, marker
            html = html.replace(marker, marker[:-1] + f' id="{sid}">', 1)
        assert "← Back home</a>" in html
        html = html.replace("← Back home</a>", "← Back</a>", 1)
    else:
        html, nav = cut(html, r'\s*<nav class="case-nav"[^>]*>.*?</nav>')
    html, _ = cut(html, r'\s*<footer class="site-footer">.*?</footer>')
    html, _ = cut(html, r'\s*<div class="gesture-ui">.*?<script type="module" src="\./gestures\.js[^"]*"></script>')

    sections = [] if is_resume else [
        {"id": m.group(1), "label": re.sub(r"<[^>]+>", "", m.group(2)).replace("&amp;", "&").replace("&#39;", "’").replace("'", "’").strip()}
        for m in re.finditer(r'<a href="#([^"]+)" data-nav-link>(.*?)</a>', nav, flags=re.S)
    ]

    # Header visual: the crisp laptop image, like the homepage.
    img, alt = HEROES.get(name, (None, None))
    if img:
        html = replace_element(
            html,
            "case-hero-mockup",
            f'<figure class="case-hero-stage reveal" data-reveal><img src="./assets/stage/{img}" alt="{alt}" '
            'width="2112" height="1320" decoding="async" fetchpriority="high" /></figure>',
        )

    # Scripts and links.
    html = re.sub(r'src="\./(script|media)\.js[^"]*"', r'src="/\1.js"', html)
    html = html.replace('href="./index.html#projects"', 'href="./index.html#work"')
    for page in ("cs1-presentation.html", "colophon.html", "case-study-04.html", "case-study-05.html"):
        html = html.replace(f'href="./{page}"', f'href="{SITE}/{page}"')
    html = re.sub(r'\s*<li><a href="https://christinenoh\.com/case-study-0[45]\.html".*?</li>', "", html, flags=re.S)

    # 2.0 shell.
    html = html.replace(
        "</body>",
        f'  <script type="application/json" id="case-sections">{json.dumps(sections, ensure_ascii=False)}</script>\n'
        '    <script type="module" src="/src/case.ts"></script>\n  </body>',
        1,
    )
    note = "<!-- Generated by v2/scripts/build-case-pages.py from ../" + name + ". Edit the original, then rebuild. -->\n"
    (V2 / name).write_text(note + html, encoding="utf-8")
    print(f"{name}: {len(sections)} sections")


if __name__ == "__main__":
    for page in PAGES:
        build(page)
