"""Browser tests against a running production server.
Usage: python3 tests/e2e.py http://localhost:3000   (needs Python Playwright and `npm install`)"""
import json, pathlib, re, sys, urllib.request, urllib.error
from urllib.parse import urljoin, urlsplit
from playwright.sync_api import sync_playwright

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3000").rstrip("/")
ROOT = pathlib.Path(__file__).resolve().parent.parent
AXE = (ROOT / "node_modules/axe-core/axe.min.js").read_text()
programs = sorted(p.stem for p in (ROOT / "content/programs").glob("*.json"))
news = [n["slug"] for n in json.loads((ROOT / "content/news.json").read_text())]
PAGES = ["/", "/about", "/programs", "/admissions", "/partners", "/campus-life", "/student-stories",
         "/news", "/contact", "/faq", "/privacy"] + [f"/programs/{s}" for s in programs] + [f"/news/{s}" for s in news]
passed, failed = 0, []
def check(ok, label):
    global passed
    if ok: passed += 1
    else: failed.append(label); print("FAIL", label)

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a): return None
def http(path, **kw):
    try:
        r = urllib.request.build_opener(NoRedirect).open(urllib.request.Request(BASE + path, **kw), timeout=20)
        return r.status, dict((k.lower(), v) for k, v in r.headers.items()), r.read()
    except urllib.error.HTTPError as e:
        return e.code, dict((k.lower(), v) for k, v in e.headers.items()), e.read()

with sync_playwright() as p:
    browser = p.chromium.launch()
    ctx = browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
    page = ctx.new_page()
    errors, external = [], []
    page.on("console", lambda m: errors.append(f"{page.url}: {m.text}") if m.type in ("error", "warning") else None)
    page.on("pageerror", lambda e: errors.append(f"{page.url}: {e}"))
    page.on("request", lambda r: external.append(r.url) if not r.url.startswith((BASE, "data:")) else None)

    # Every page: status, one h1, metadata, structured data, images, accessibility
    links, titles, descriptions = set(), [], []
    for path in PAGES:
        res = page.goto(BASE + path, wait_until="networkidle")
        check(res.status == 200, f"{path} status {res.status}")
        check(page.locator("h1").count() == 1, f"{path} exactly one h1")
        title = page.title(); titles.append(title)
        desc = page.get_attribute('meta[name="description"]', "content"); descriptions.append(desc)
        check(bool(title) and bool(desc), f"{path} title and description")
        canonical = page.get_attribute('link[rel="canonical"]', "href") or ""
        check(urlsplit(canonical).path.rstrip("/") == path.rstrip("/"), f"{path} canonical {canonical}")
        check(page.locator('meta[property="og:title"]').count() == 1, f"{path} open graph")
        for s in page.locator('script[type="application/ld+json"]').all_text_contents():
            try: json.loads(s); check(True, "")
            except ValueError: check(False, f"{path} invalid JSON-LD")
        check(page.evaluate("[...document.images].every(i => i.hasAttribute('alt') && (!i.complete || i.naturalWidth > 0))"), f"{path} images load with alt")
        ids = page.evaluate("[...document.querySelectorAll('[id]')].map(e => e.id)")
        check(len(ids) == len(set(ids)), f"{path} duplicate ids")
        page.evaluate("document.querySelectorAll('details').forEach(d => d.open = true)")
        page.evaluate(AXE)
        v = page.evaluate("axe.run(document, {runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}).then(r => r.violations.map(v => v.id + ' ' + v.nodes.slice(0,2).map(n => n.target.join(' ')).join(' | ')))")
        check(not v, f"{path} axe: {v}")
        links |= {urljoin(BASE + path, h) for h in page.eval_on_selector_all("a[href]", "a => a.map(x => x.getAttribute('href'))")}
    check(len(set(titles)) == len(titles), "titles are unique")
    check(len(set(descriptions)) == len(descriptions), "descriptions are unique")

    # Every internal link and anchor
    internal = sorted(l for l in links if l.startswith(BASE))
    for link in internal:
        u = urlsplit(link)
        status = http(u.path + (f"?{u.query}" if u.query else ""))[0]
        check(status == 200, f"link {link} -> {status}")
        if u.fragment:
            page.goto(link, wait_until="networkidle")
            check(page.locator(f'[id="{u.fragment}"]').count() == 1, f"anchor {link}")
    outside = sorted(l for l in links if not l.startswith((BASE, "tel:", "mailto:")))
    check(not any("blccampus.edu.lk" in l for l in outside), "no links to the old compromised site")

    # Responsive: no horizontal scroll
    for width in (320, 390, 768, 1024, 1280, 1920):
        page.set_viewport_size({"width": width, "height": 800})
        for path in PAGES:
            page.goto(BASE + path, wait_until="load")
            sw = page.evaluate("document.documentElement.scrollWidth")
            check(sw <= width, f"{path} overflows at {width}px ({sw})")
        nav_desktop = page.locator('nav[aria-label="Main"]').is_visible()
        check(nav_desktop == (width >= 1280), f"correct navigation at {width}")
        box = page.locator("header .btn").bounding_box()
        check(box and box["x"] + box["width"] <= width, f"header fits at {width}")

    # Desktop navigation and dropdown by keyboard
    page.set_viewport_size({"width": 1440, "height": 900})
    page.goto(BASE + "/", wait_until="networkidle")
    page.keyboard.press("Tab")
    check(page.evaluate("document.activeElement.textContent") == "Skip to content", "skip link first")
    btn = page.get_by_role("button", name="Programs submenu")
    btn.focus(); page.keyboard.press("Enter")
    check(btn.get_attribute("aria-expanded") == "true", "dropdown opens")
    page.keyboard.press("Tab")
    check(page.evaluate("document.activeElement.textContent") == "All programs", "tab into dropdown")
    page.keyboard.press("Escape")
    check(btn.get_attribute("aria-expanded") == "false" and page.evaluate("document.activeElement.getAttribute('data-menu')") == "Programs", "escape closes and restores focus")
    btn.click(); page.mouse.click(700, 600)
    check(btn.get_attribute("aria-expanded") == "false", "outside click closes")
    btn.click(); page.get_by_role("link", name="IT and Computing", exact=True).first.click()
    page.wait_for_url("**/programs?school=technology"); page.wait_for_timeout(300)
    check("6 programs of 12" in page.get_by_role("status").inner_text(), "dropdown filter applies")
    btn.click(); page.locator("#sub-Programs").get_by_role("link", name="Education and English").click()
    page.wait_for_url("**school=language"); page.wait_for_timeout(300)
    check("2 programs of 12" in page.get_by_role("status").inner_text(), "filter updates on same page")
    for label in ["About", "Programs", "Admissions", "Campus Life", "News & Events", "Contact", "Home"]:
        page.locator('nav[aria-label="Main"] > ul > li > a', has_text=label).click()
        page.wait_for_timeout(500)
        current = page.locator('nav[aria-label="Main"] a[aria-current="page"]').inner_text()
        check(current.strip() == label, f"active state {label} (got {current})")

    # Hero finder
    page.goto(BASE + "/", wait_until="networkidle")
    for label, n in [("O/Levels, or age 16+", 10), ("A/Levels", 9), ("Level 3 diploma", 1), ("Level 4 diploma", 1), ("Management experience, 21+", 1)]:
        page.get_by_text(label, exact=True).click()
        got = page.locator('ul[aria-label="Matching programs"] li').count()
        check(got == n, f"finder {label}: {got} expected {n}")
    page.get_by_role("button", name="Compare these programs").click()
    page.wait_for_url("**/programs?from=experience"); page.wait_for_timeout(500)
    check("1 program of 12" in page.get_by_role("status").inner_text(), "finder carries into listing")

    # Search and filters
    page.goto(BASE + "/programs", wait_until="networkidle")
    status = page.get_by_role("status")
    page.get_by_label("Search programs").fill("cyber")
    check("3 programs of 12" in status.inner_text(), f"search cyber: {status.inner_text()}")
    check("q=cyber" in page.url, "search in URL")
    page.get_by_label("Qualification").select_option("bachelor"); page.wait_for_timeout(400)
    check("1 program of 12" in status.inner_text(), f"search + level: {status.inner_text()}")
    page.get_by_label("Search programs").fill("zzzz")
    check(page.get_by_text("No listed program matches").is_visible(), "empty state")
    page.get_by_role("button", name="Clear search and filters").click(); page.wait_for_timeout(400)
    check(status.inner_text().strip() == "12 programs" and page.get_by_label("Search programs").input_value() == "", "clear")
    page.reload(wait_until="networkidle")

    # News filter
    page.goto(BASE + "/news", wait_until="networkidle")
    page.get_by_role("button", name="Graduation").click()
    check(page.locator("main ul > li").count() == 1, "news category filter")
    page.get_by_role("button", name="All").click()
    check(page.locator("main ul > li").count() == 8, "news all")

    # Map loads only on request
    external.clear()
    page.goto(BASE + "/contact", wait_until="networkidle")
    check(not external, f"no third-party requests on load {external[:3]}")
    check(page.locator("iframe").count() == 0, "no map before click")
    page.get_by_role("button", name="Show map").click()
    check(page.locator("iframe[title^='Map']").count() == 1, "map shown")

    # Form: preselection, validation, honest failure without a delivery service
    page.goto(BASE + "/contact?type=application&program=bachelor-education-tesl", wait_until="networkidle")
    check(page.get_by_role("heading", name="Start your application enquiry").is_visible(), "application heading")
    check(page.get_by_label("Program of interest").input_value() == "bachelor-education-tesl", "program preselected")
    page.get_by_role("button", name="Send enquiry").click()
    check(page.locator('[aria-invalid="true"]').count() == 4, "validation errors shown")
    check(page.evaluate("document.activeElement.name") == "name", "focus first error")
    page.evaluate(AXE)
    v = page.evaluate("axe.run().then(r => r.violations.map(v => v.id))"); check(not v, f"form error state axe {v}")
    page.get_by_label("Name").fill("Test Person"); page.get_by_label("Email").fill("bad@"); page.get_by_label("Phone").fill("abc")
    page.get_by_label("Message").fill("I would like to know about the next intake."); page.get_by_role("checkbox").check()
    page.get_by_role("button", name="Send enquiry").click()
    check(page.locator('[aria-invalid="true"]').count() == 2, "bad email and phone rejected")
    page.get_by_label("Email").fill("test@example.com"); page.get_by_label("Phone").fill("077 123 4567")
    page.get_by_role("button", name="Send enquiry").click()
    page.get_by_text("not switched on yet").wait_for(timeout=10000)
    check(page.get_by_text("Enquiry sent.").count() == 0, "no false success")
    check(page.get_by_role("link", name="Send it from your email app").get_attribute("href").startswith("mailto:info@blccampus.com?"), "mailto fallback")
    errors[:] = [e for e in errors if "503" not in e]  # the expected unconfigured response above

    # Mobile menu
    m = browser.new_page(viewport={"width": 390, "height": 844}, has_touch=True)
    m.on("pageerror", lambda e: errors.append(str(e)))
    m.goto(BASE + "/", wait_until="networkidle")
    toggle = m.get_by_role("button", name="Open menu"); toggle.click()
    menu = m.locator("#mobile-nav")
    check(menu.is_visible() and m.evaluate("document.querySelector('main').inert"), "mobile menu opens, page inert")
    m.evaluate(AXE); v = m.evaluate("axe.run(document, {rules:{'landmark-one-main':{enabled:false},'page-has-heading-one':{enabled:false}}}).then(r => r.violations.map(v => v.id))"); check(not v, f"mobile menu axe {v}")  # main is deliberately inert here
    m.keyboard.press("Escape"); check(not menu.is_visible(), "escape closes mobile menu")
    m.get_by_role("button", name="Open menu").click()
    menu.get_by_role("button", name="About submenu").click(); menu.get_by_role("link", name="Leadership").click()
    m.wait_for_url("**/about#leadership"); m.wait_for_timeout(400)
    check(not menu.is_visible() and not m.evaluate("document.querySelector('main').inert"), "menu closes after navigation")
    m.get_by_role("button", name="Open menu").click(); menu.get_by_role("link", name="About", exact=True).click(); m.wait_for_timeout(400)
    check(not menu.is_visible(), "menu closes for same-route link")

    # Motion: blocks appear when scrolled to; nothing is ever hidden for reduced-motion visitors
    for motion in ("no-preference", "reduce"):
        a = browser.new_page(viewport={"width": 1280, "height": 800}, reduced_motion=motion)
        a.on("pageerror", lambda e: errors.append(str(e)))
        a.goto(BASE + "/", wait_until="networkidle")
        waiting = a.locator('[data-state="wait"]').count()
        check(waiting > 0 if motion == "no-preference" else waiting == 0, f"{motion}: {waiting} blocks waiting on load")
        a.evaluate("async () => { for (let y = 0; y < document.body.scrollHeight; y += 300) { scrollTo({top: y, behavior: 'instant'}); await new Promise(r => setTimeout(r, 70)) } }")
        a.wait_for_timeout(1200)
        check(a.locator('[data-state="wait"]').count() == 0, f"{motion}: every block shown after scrolling")
        hidden = a.evaluate("[...document.querySelectorAll('[data-reveal], .enter, .enter-title')].filter(e => getComputedStyle(e).opacity !== '1').length")
        check(hidden == 0, f"{motion}: {hidden} blocks left faded")
        a.get_by_role("link", name="Contact", exact=True).first.click(); a.wait_for_url("**/contact")
        a.go_back(); a.wait_for_url(BASE + "/"); a.wait_for_timeout(600)
        a.evaluate("scrollTo({top: 0, behavior: 'instant'})")
        a.get_by_role("button", name="Higher Diploma", exact=True).click()
        check(a.locator('#main li.card [href^="/programs/higher-diploma"]').first.is_visible(), f"{motion}: cards visible after changing tab")
        # Signature motion: the opening clears itself, pictures unveil, the progress tiles fill
        a.goto(BASE + "/", wait_until="networkidle"); a.wait_for_timeout(2200)
        opening = a.evaluate("getComputedStyle(document.querySelector('.opening')).display")
        if motion == "reduce":
            check(opening == "none" and not a.locator(".progress").is_visible(), "reduce: no opening or progress tiles")
        else:
            left = a.evaluate("[...document.querySelectorAll('.opening span')].filter(e => getComputedStyle(e).visibility !== 'hidden').length")
            check(opening == "block" and left == 0, f"opening tiles cleared ({left} left)")
            a.evaluate("scrollTo({top: document.body.scrollHeight, behavior: 'instant'})"); a.wait_for_timeout(300)
            p = float(a.evaluate("document.querySelector('.progress').style.getPropertyValue('--p')"))
            check(p > 0.99, f"progress tiles full at page end ({p})")
        for width in (1280, 390):
            a.set_viewport_size({"width": width, "height": 800}); a.wait_for_timeout(200)
            sw = a.evaluate("document.documentElement.scrollWidth")
            check(sw <= width, f"{motion}: no sideways scroll at {width} with motion ({sw})")
        a.set_viewport_size({"width": 1280, "height": 800})
        pictures = a.locator('[data-reveal="slant"]')
        check(pictures.count() == 3, f"{motion}: unveiling pictures present")
        for n in range(pictures.count()):
            pictures.nth(n).scroll_into_view_if_needed(); a.wait_for_timeout(1300)
            style = pictures.nth(n).evaluate("e => [getComputedStyle(e).opacity, getComputedStyle(e).clipPath, getComputedStyle(e, '::after').visibility, getComputedStyle(e, '::after').content]")
            check(style[0] == "1" and style[1] == "none" and (style[3] == "none" or style[2] == "hidden"), f"{motion}: picture {n} fully shown {style}")
        # Course ribbon, subject panels, admissions journey and quick answers
        a.goto(BASE + "/", wait_until="networkidle")
        track = lambda prop: a.evaluate(f"getComputedStyle(document.querySelector('.ticker-track')).{prop}")
        if motion == "reduce":
            check(track("animationName") == "none" and not a.locator(".ticker-button").is_visible() and not a.locator(".ticker-copy").is_visible(), "reduce: ribbon stands still")
        else:
            check(track("animationName") == "ticker" and track("animationPlayState") == "running", "ribbon moves")
            a.get_by_role("button", name="Pause moving course names").click(); a.mouse.move(2, 2)
            check(track("animationPlayState") == "paused", "ribbon pause button")
            a.get_by_role("button", name="Play moving course names").click(); a.mouse.move(2, 2); a.evaluate("document.activeElement.blur()")
            check(track("animationPlayState") == "running", "ribbon play button")
            a.locator(".ticker-row a").nth(5).focus()
            box = a.locator(".ticker-row a").nth(5).bounding_box()
            check(track("animationName") == "none" and box["x"] >= 0 and box["x"] + box["width"] <= 1280, f"ribbon stops and shows the focused name {box}")
            a.evaluate("document.activeElement.blur()")
            check(a.evaluate("document.querySelector('.ticker-view').scrollLeft") == 0, "ribbon returns to start after focus")
        lists = a.locator(".panel-list")
        a.locator(".panels").scroll_into_view_if_needed(); a.mouse.move(2, 2); a.wait_for_timeout(900)
        check([lists.nth(n).is_visible() for n in range(3)] == [True, False, False], "first subject panel open by default")
        a.locator(".panel").nth(1).hover(position={"x": 40, "y": 60}); a.wait_for_timeout(900)
        check([lists.nth(n).is_visible() for n in range(3)] == [False, True, False], "pointer opens a subject panel")
        a.mouse.move(2, 2); a.locator(".panel h3 a").nth(2).focus(); a.wait_for_timeout(900)
        a.keyboard.press("Tab")
        check(a.evaluate("document.activeElement.closest('.panel-list') === document.querySelectorAll('.panel-list')[2]"), "keyboard reaches courses in a panel")
        a.evaluate("document.activeElement.blur()")
        a.evaluate("scrollTo({top: document.querySelector('.journey').getBoundingClientRect().top + scrollY - 150, behavior: 'instant'})"); a.wait_for_timeout(500)
        check(a.locator(".journey li").count() == 6 and a.locator(".journey li[data-lit]").count() == 6, f"{motion}: journey complete when in view")
        answers = a.locator("details.answer")
        answers.nth(0).locator("summary").click(); answers.nth(1).locator("summary").click()
        check(answers.nth(1).get_attribute("open") is not None and answers.nth(0).get_attribute("open") is None, "one quick answer open at a time")
        check(not a.locator(".actionbar").is_visible(), "no action bar on desktop")
        a.set_viewport_size({"width": 390, "height": 800}); a.goto(BASE + "/", wait_until="networkidle")
        check(not a.locator(".actionbar").is_visible(), "action bar waits for scrolling")
        a.evaluate("scrollTo({top: 1500, behavior: 'instant'})"); a.wait_for_timeout(500)
        check(a.locator(".actionbar").is_visible(), "action bar appears on phones")
        a.get_by_role("button", name="Open menu").click()
        check(a.evaluate("document.querySelector('[data-actionbar]').inert"), "action bar inactive behind the menu")
        a.close()
    for width, touch in ((390, True), (1024, True)):
        t = browser.new_page(viewport={"width": width, "height": 800}, has_touch=touch, is_mobile=True, reduced_motion="reduce")
        t.goto(BASE + "/", wait_until="networkidle")
        shown = sum(t.locator(".panel-list").nth(n).is_visible() for n in range(3))
        check(shown == (0 if width < 640 else 3), f"touch {width}: {shown} subject lists shown")
        if width < 640:
            t.locator(".panel").nth(1).tap(position={"x": 40, "y": 60}); t.wait_for_url("**/programs?school=technology")
            check(True, "")
        t.evaluate("scrollTo({top: document.body.scrollHeight, behavior: 'instant'})"); t.wait_for_timeout(400)
        t.close()

    check(not errors, f"console errors/warnings: {errors[:6]}")
    nf = ctx.new_page(); r = nf.goto(BASE + "/does-not-exist")
    check(r.status == 404 and nf.get_by_role("heading", name="Page not found").is_visible(), "404 page")
    check(http("/programs/not-a-program")[0] == 404, "unknown program 404")
    browser.close()

# Server behaviour
s, h, _ = http("/")
for k in ("content-security-policy", "x-content-type-options", "referrer-policy", "strict-transport-security"):
    check(k in h, f"header {k}")
check("x-powered-by" not in h, "no x-powered-by")
for old, new in [("/index.php/Pages/Course/15", "/programs/othm-level-4-diploma-information-technology"), ("/index.php/ContactUs", "/contact")]:
    s, h, _ = http(old); check(s == 308 and h.get("location") == new, f"redirect {old}: {s} {h.get('location')}")
s, _, body = http("/sitemap.xml"); check(s == 200 and body.count(b"<loc>") == len(PAGES), f"sitemap entries {body.count(b'<loc>')}")
s, h, body = http("/opengraph-image"); check(s == 200 and h["content-type"] == "image/png", "og image")
J = {"Content-Type": "application/json"}
def post(data, headers=J): return http("/api/inquiry", data=data if isinstance(data, bytes) else json.dumps(data).encode(), headers=headers, method="POST")[0]
good = {"type": "enquiry", "name": "A Person", "email": "a@example.com", "phone": "", "program": "", "message": "Hello, please contact me.", "consent": "yes"}
check(post({}) == 422, "api rejects empty")
check(post(b"{bad") == 400, "api rejects bad json")
check(post(good, {"Content-Type": "text/plain"}) == 415, "api rejects content type")
check(post(good, {**J, "Origin": "https://evil.example"}) == 403, "api rejects cross origin")
check(post({**good, "name": "x\r\nBcc: a@b.c"}) == 422, "api rejects header injection")
check(post({**good, "program": "fake"}) == 422, "api rejects unknown program")
check(post({**good, "website": "spam"}) == 400, "api honeypot is not a success")
check(post(b'{"message":"' + b"a" * 25000 + b'"}') == 413, "api size limit")
check(http("/api/inquiry")[0] == 405, "api GET not allowed")
print(f"\n{passed} passed, {len(failed)} failed; {len(internal)} internal links, {len(PAGES)} pages")
sys.exit(1 if failed else 0)
