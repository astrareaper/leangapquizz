"""Build the link-preview pages and images for sharing.

For each type in questions.js this writes:
  t/<type>/index.html          a tiny page with Open Graph tags, which sends visitors to the quiz
  images/share/<type>.png      the 1200 x 630 preview image that Facebook, WhatsApp, etc. show
It also writes images/share/quiz.png, the preview for the quiz's main page.

Run it again after you change a type's name, emoji, or tagline, or the site's address:
  pip install playwright && playwright install chromium
  python tools/make_share_pages.py
"""
import html
import json
import pathlib
import re
import subprocess

from playwright.sync_api import sync_playwright

SITE_URL = "https://astrareaper.github.io/leangapquizz/"  # must end with /
ROOT = pathlib.Path(__file__).resolve().parent.parent

# Read TYPES straight from questions.js, so the pages always match the quiz.
types = json.loads(subprocess.check_output(
    ["node", "-e",
     "const fs=require('fs');const vm=require('vm');const c={};vm.createContext(c);"
     "vm.runInContext(fs.readFileSync(process.argv[1],'utf8')+';this.T=TYPES;',c);"
     "console.log(JSON.stringify(c.T));",
     str(ROOT / "questions.js")]))

logo_path = re.search(r'<svg viewBox="0 0 999\.02 259\.35".*?</svg>',
                      (ROOT / "index.html").read_text(), re.S).group(0)

CARD = """<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  * {{ box-sizing: border-box; margin: 0; }}
  body {{ width: 1200px; height: 630px; background: #fff; font-family: "Plus Jakarta Sans", "Liberation Sans", Arial, sans-serif;
         position: relative; overflow: hidden; }}
  .bar {{ position: absolute; inset: 0 0 auto 0; height: 14px; background: #dd3048; }}
  .logo {{ position: absolute; left: 80px; top: 64px; width: 170px; color: #000; }}
  .logo svg {{ width: 100%; height: auto; display: block; }}
  .text {{ position: absolute; left: 80px; top: 170px; width: 700px; }}
  .kicker {{ font-size: 40px; font-weight: 700; }}
  .name {{ font-size: {size}px; font-weight: 800; letter-spacing: -0.045em; line-height: 1.02; color: #dd3048; margin: 6px 0 18px; }}
  .tag {{ font-size: 38px; font-weight: 700; line-height: 1.2; letter-spacing: -0.01em; }}
  .emoji {{ position: absolute; right: 80px; top: 150px; width: 300px; height: 300px; border-radius: 24px;
           background: #f7f7f7; display: grid; place-items: center; font-size: 170px; }}
  .foot {{ position: absolute; inset: auto 0 0 0; height: 96px; background: #f7f7f7; display: flex; align-items: center;
          justify-content: space-between; padding: 0 80px; font-size: 30px; font-weight: 700; }}
  .foot span {{ color: #dd3048; font-weight: 500; font-size: 26px; }}
</style></head><body>
  <div class="bar"></div>
  <div class="logo">{logo}</div>
  <div class="text"><p class="kicker">{kicker}</p><p class="name">{name}</p><p class="tag">{tag}</p></div>
  <div class="emoji">{emoji}</div>
  <div class="foot">{foot}<span>{site}</span></div>
</body></html>"""

PAGE = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{title}</title>
  <meta name="description" content="{desc}" />
  <meta name="robots" content="noindex" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="{url}" />
  <meta property="og:title" content="{title}" />
  <meta property="og:description" content="{desc}" />
  <meta property="og:image" content="{image}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="{alt}" />
  <meta name="twitter:card" content="summary_large_image" />
  <!-- People who open a shared link go straight to the quiz. Link-preview bots
       don't run scripts, so they read the tags above instead. -->
  <script>location.replace("../../");</script>
</head>
<body>
  <p><a href="../../">Take the quiz: what kind of entrepreneur are you?</a></p>
</body>
</html>
"""

def render(page, out, **kw):
    page.set_content(CARD.format(logo=logo_path, site=SITE_URL.replace("https://", "").rstrip("/"), **kw))
    page.wait_for_timeout(150)
    page.screenshot(path=str(out))

share_dir = ROOT / "images" / "share"
share_dir.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1200, "height": 630})
    for key, t in types.items():
        size = 120 if len(t["name"]) <= 10 else 84
        render(page, share_dir / f"{key}.png", kicker="I'm a", name=html.escape(t["name"]),
               tag=html.escape(t["tagline"]), emoji=t["emoji"], size=size,
               foot="What kind of entrepreneur are you?")
        title = f"I'm a {t['name']}! What kind of entrepreneur are you?"
        desc = f"{t['tagline']} Take the 12-question Leangap quiz and find the role you play best on a startup team."
        folder = ROOT / "t" / key
        folder.mkdir(parents=True, exist_ok=True)
        (folder / "index.html").write_text(PAGE.format(
            title=html.escape(title), desc=html.escape(desc), site=SITE_URL,
            url=f"{SITE_URL}t/{key}/", image=f"{SITE_URL}images/share/{key}.png",
            alt=html.escape(f"{t['name']}: {t['tagline']}")))
        print("wrote", key)
    render(page, share_dir / "quiz.png", kicker="Leangap quiz", name="What kind of entrepreneur are you?",
           tag="12 questions. No right answers.", emoji="🎩", size=70,
           foot="Find the role you play best on a startup team")
    browser.close()
print("done")
