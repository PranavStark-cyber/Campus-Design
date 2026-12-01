#!/usr/bin/env python3
"""Draws the original "students standing" illustrations in public/art/.

These are drawings of no one in particular, used as backgrounds until approved Nova 782 photographs are added.
Run from Source-Code/:  python scripts/make-student-art.py
"""
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "public" / "art"

RED, RED_DARK = "#b91f24", "#8f161b"
BLUE, BLUE_MID, BLUE_LIGHT = "#013b80", "#2c66ad", "#a9c8ee"
WHITE, GREY, INK, KHAKI = "#f4f7fc", "#c9d3e1", "#14213a", "#b9a183"
HAIR = "#17110f"


def path(d, fill, extra=""):
    return f'<path d="{d}" fill="{fill}"{extra}/>'


def limb(points, colour, width):
    d = "M" + " L".join(f"{x} {y}" for x, y in points)
    return f'<path d="{d}" fill="none" stroke="{colour}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round"/>'


def circle(x, y, r, fill):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}"/>'


def arm(side, pose, skin, sleeve, short):
    """side is -1 (left) or 1 (right). Returns (shape, hand shape) so hands can sit above carried items."""
    s = side
    pts = {
        "down": [(46, 148), (62, 232), (60, 312)],
        "pocket": [(46, 148), (70, 226), (44, 292)],
        "books": [(46, 148), (64, 232), (8, 238)],
        "strap": [(46, 148), (68, 226), (36, 178)],
        "hold": [(46, 148), (60, 228), (62, 296)],
    }[pose]
    pts = [(s * x, y) for x, y in pts]
    shoulder, elbow, hand = pts
    if short:
        mid = (shoulder[0] + (elbow[0] - shoulder[0]) * 0.62, shoulder[1] + (elbow[1] - shoulder[1]) * 0.62)
        shape = limb([shoulder, elbow, hand], skin, 19) + limb([shoulder, mid], sleeve, 29)
    else:
        shape = limb([shoulder, elbow, hand], sleeve, 27)
    return shape, circle(hand[0], hand[1], 12.5, skin)


def hair(style, colour=HAIR):
    """Returns (behind head, in front of head)."""
    cap = path("M-33 62 C-38 22 -14 12 4 14 C30 15 39 34 33 62 C28 47 22 40 12 36 C-2 47 -20 48 -28 46 C-31 50 -33 56 -33 62Z", colour)
    if style == "short":
        return "", cap
    if style == "crop":
        return "", path("M-32 52 C-36 20 -14 14 0 14 C24 14 36 28 32 52 C26 36 14 33 0 33 C-14 33 -26 38 -32 52Z", colour)
    if style == "long":
        back = path("M-38 56 C-42 6 42 6 38 56 C40 100 50 140 44 166 C24 178 -24 178 -44 166 C-50 140 -40 100 -38 56Z", colour)
        return back, cap
    if style == "bun":
        return circle(14, 18, 20, colour), cap
    if style == "pony":
        back = path("M20 26 C60 24 62 80 48 140 C44 112 34 92 22 76Z", colour)
        return back, cap
    if style == "scarf":
        back = path("M-42 60 C-46 0 46 0 42 60 C44 96 58 128 62 158 C30 182 -30 182 -62 158 C-58 128 -44 96 -42 60Z", colour)
        front = path("M-34 66 C-40 20 -16 10 0 10 C16 10 40 20 34 66 C30 40 18 30 0 30 C-18 30 -30 40 -34 66Z", colour)
        return back, front
    raise ValueError(style)


def backpack(colour):
    return f'<rect x="-66" y="136" width="132" height="150" rx="40" fill="{colour}"/>'


def student(x, y, scale=1.0, skin="#a86b47", style="short", top=WHITE, bottom=INK, shoes="#0b1324",
            outfit="shirt", poses=("down", "down"), pack=None, item=None, short=False, flip=False, scarf=HAIR):
    female = outfit in ("blouse", "kurta", "skirt")
    g = [f'<ellipse cx="0" cy="598" rx="78" ry="9" fill="#000" opacity=".22"/>']
    back, front = hair(style, scarf if style == "scarf" else HAIR)
    g.append(back)
    if pack:
        g.append(backpack(pack))

    # Legs and shoes
    if outfit == "skirt":
        g.append(limb([(-19, 420), (-20, 572)], skin, 21) + limb([(19, 420), (21, 572)], skin, 21))
        g.append(path("M-42 292 L42 292 C50 350 58 410 64 468 C24 482 -24 482 -64 468 C-58 410 -50 350 -42 292Z", bottom))
        g.append(path("M6 292 L42 292 C50 350 58 410 64 468 C48 474 32 476 18 477Z", "#000", ' opacity=".12"'))
    else:
        hip = 44 if female else 46
        g.append(path(f"M{-hip} 288 L{hip} 288 L{hip-6} 420 L39 574 L13 574 L3 372 L-3 372 L-13 574 L-39 574 L{-hip+6} 420Z", bottom))
        g.append(path(f"M3 288 L{hip} 288 L{hip-6} 420 L39 574 L26 574 L14 390Z", "#000", ' opacity=".14"'))
    g.append(path("M-42 572 L-12 572 L-12 590 C-12 596 -16 598 -22 598 L-52 598 C-58 598 -58 586 -48 582Z", shoes))
    g.append(path("M42 572 L12 572 L12 590 C12 596 16 598 22 598 L52 598 C58 598 58 586 48 582Z", shoes))

    # Neck, then torso
    g.append(f'<rect x="-12" y="84" width="24" height="44" rx="10" fill="{skin}"/>')
    g.append(path("M-12 94 L12 94 L12 104 C4 112 -4 112 -12 104Z", "#000", ' opacity=".16"'))
    if outfit == "kurta":
        torso = "M-14 116 C-34 120 -52 128 -54 148 L-42 224 C-42 270 -56 350 -62 400 C-20 414 20 414 62 400 C56 350 42 270 42 224 L54 148 C52 128 34 120 14 116 C8 130 -8 130 -14 116Z"
        shade = "M12 122 C34 120 52 128 54 148 L42 224 C42 270 56 350 62 400 C48 405 36 408 24 409 C30 320 20 210 12 122Z"
    elif female:
        torso = "M-14 116 C-34 120 -52 128 -54 148 L-40 228 L-46 302 C-16 312 16 312 46 302 L40 228 L54 148 C52 128 34 120 14 116 C8 130 -8 130 -14 116Z"
        shade = "M12 122 C34 120 52 128 54 148 L40 228 L46 302 C36 305 28 307 20 308Z"
    else:
        torso = "M-15 116 C-40 120 -60 128 -62 150 L-48 232 L-48 300 C-16 308 16 308 48 300 L48 232 L62 150 C60 128 40 120 15 116 C8 130 -8 130 -15 116Z"
        shade = "M14 122 C40 120 60 128 62 150 L48 232 L48 300 C38 303 30 304 22 305Z"
    g.append(path(torso, top))
    g.append(path(shade, "#000", ' opacity=".12"'))
    if outfit == "shirt":
        g.append(limb([(0, 128), (0, 296)], "#00000026", 2.5))
        g.append(path("M-17 115 L0 130 L-12 142 L-26 120Z", top) + path("M17 115 L0 130 L12 142 L26 120Z", top))
        g.append(limb([(-46, 296), (46, 296)], "#0b1324", 7))
    if outfit == "blazer":
        g.append(path("M-17 117 L0 214 L17 117 C8 128 -8 128 -17 117Z", WHITE))
        g.append(limb([(-17, 117), (-5, 214), (-3, 300)], "#00000040", 3.5) + limb([(17, 117), (5, 214)], "#00000040", 3.5))
    if pack:
        g.append(limb([(-34, 124), (-40, 170), (-38, 214)], pack, 13) + limb([(34, 124), (40, 170), (38, 214)], pack, 13))

    # Head
    g.append(circle(-30, 64, 7, skin) + circle(30, 64, 7, skin))
    g.append(f'<ellipse cx="0" cy="62" rx="30" ry="39" fill="{skin}"/>')
    g.append(front)

    # Arms and carried items
    left, right = arm(-1, poses[0], skin, top, short), arm(1, poses[1], skin, top, short)
    g.append(left[0] + right[0])
    if item == "books":
        g.append(f'<g transform="rotate(-6 -6 214)"><rect x="-38" y="178" width="62" height="76" rx="5" fill="{RED}"/>'
                 f'<rect x="-30" y="170" width="60" height="72" rx="5" fill="{WHITE}"/><rect x="-24" y="182" width="36" height="6" rx="3" fill="{BLUE}"/></g>')
    if item == "folder":
        g.append(f'<g transform="rotate(7 62 316)"><rect x="40" y="276" width="52" height="68" rx="5" fill="{RED}"/><rect x="48" y="286" width="30" height="5" rx="2" fill="{WHITE}"/></g>')
    if item == "laptop":
        g.append(f'<g transform="rotate(-9 -62 306)"><rect x="-96" y="272" width="62" height="80" rx="6" fill="{GREY}"/><circle cx="-65" cy="312" r="6" fill="{BLUE}"/></g>')
    g.append(left[1] + right[1])

    sx = -scale if flip else scale
    return f'<g transform="translate({x} {y}) scale({sx} {scale}) translate(0 -598)">{"".join(g)}</g>'


def slant(x, width, colour, height, top=0, opacity=1):
    """A parallelogram echoing the tiles in the logo."""
    lean = (height - top) * 0.21
    return path(f"M{x+lean} {top} L{x+lean+width} {top} L{x+width} {height} L{x} {height}Z", colour, f' opacity="{opacity}"')


# One-off entrance (under two seconds) for the "-live" files: panels slide in, then people rise one by one.
ENTRANCE = (
    "<style>@media (prefers-reduced-motion:no-preference){"
    ".p{animation:slide .9s cubic-bezier(.2,.7,.2,1) backwards}.s{animation:rise .75s cubic-bezier(.2,.7,.2,1) backwards}"
    "@keyframes slide{from{opacity:0;transform:translateX(110px)}}@keyframes rise{from{opacity:0;transform:translateY(55px)}}"
    "}</style>"
)


def animate(parts):
    """parts is a list of (kind, markup). Wrappers keep CSS movement apart from each figure's own transform."""
    seen = {"p": 0, "s": 0}
    out = []
    for kind, markup in parts:
        delay = (0 if kind == "p" else .3) + seen[kind] * .12
        seen[kind] += 1
        out.append(f'<g class="{kind}" style="animation-delay:{delay:.2f}s">{markup}</g>')
    return "".join(out)


def svg(name, w, h, parts, label):
    OUT.mkdir(parents=True, exist_ok=True)
    plain = "".join(markup for _, markup in parts)
    for suffix, body in (("", plain), ("-live", ENTRANCE + animate(parts))):
        if suffix and name != "students-group":
            continue
        (OUT / f"{name}{suffix}.svg").write_text(
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">'
            f"<title>{label}</title>{body}</svg>\n", encoding="utf-8")


def panels(*items):
    return [("p", m) for m in items]


def people(*items):
    return [("s", m) for m in items]


# --- Cast -------------------------------------------------------------------
def a(x, y, s, **k):  # woman, red kurta, books
    return student(x, y, s, skin="#a96c48", style="long", top=RED, bottom=INK, outfit="kurta", poses=("books", "down"), item="books", **k)


def b(x, y, s, **k):  # man, white shirt, backpack
    return student(x, y, s, skin="#8d5636", style="short", top=WHITE, bottom=INK, outfit="shirt", poses=("down", "strap"), pack=RED_DARK, short=True, **k)


def c(x, y, s, **k):  # woman, blue blazer, folder
    return student(x, y, s, skin="#bd825a", style="bun", top=BLUE_MID, bottom="#222f4c", outfit="blazer", poses=("pocket", "hold"), item="folder", **k)


def d(x, y, s, **k):  # man, light blue shirt, laptop
    return student(x, y, s, skin="#9a6140", style="crop", top=BLUE_LIGHT, bottom=KHAKI, shoes="#3b2a1d", outfit="shirt", poses=("hold", "pocket"), item="laptop", **k)


def e(x, y, s, **k):  # woman, headscarf, backpack
    return student(x, y, s, skin="#b77a53", style="scarf", scarf="#c9d3e1", top="#1d4f91", bottom=INK, outfit="kurta", poses=("strap", "down"), pack=INK, **k)


def f(x, y, s, **k):  # man, grey shirt
    return student(x, y, s, skin="#7f4c30", style="short", top=GREY, bottom="#24385f", outfit="shirt", poses=("pocket", "down"), short=True, **k)


def g_(x, y, s, **k):  # woman, white blouse, skirt, ponytail
    return student(x, y, s, skin="#a06845", style="pony", top=WHITE, bottom=RED_DARK, outfit="skirt", poses=("strap", "down"), pack="#1d4f91", short=True, **k)


# A full group for the home hero
svg("students-group", 900, 700,
    panels(slant(180, 250, BLUE, 700, 30, .9), slant(470, 120, RED, 700, 0), slant(640, 70, BLUE, 700, 90, .8))
    + people(f(205, 640, .90), e(675, 642, .91), d(445, 636, .93), a(310, 688, 1.0), b(560, 690, 1.03), g_(790, 686, .96)),
    "Illustration of six students standing together")

# Three students, for side panels
svg("students-trio", 560, 660,
    panels(slant(60, 170, BLUE, 660, 40, .9), slant(300, 80, RED, 660, 0))
    + people(d(285, 618, .92), a(155, 650, .98), c(420, 650, .98)),
    "Illustration of three students standing")

# Two students
svg("students-pair", 460, 660,
    panels(slant(50, 150, BLUE, 660, 40, .9), slant(260, 60, RED, 660, 0))
    + people(g_(160, 648, 1.0), b(305, 650, 1.0)),
    "Illustration of two students standing")

# A wide row, for broad panels
svg("students-row", 1100, 660,
    panels(slant(140, 220, BLUE, 660, 50, .9), slant(520, 100, RED, 660, 0), slant(790, 170, BLUE, 660, 60, .85))
    + people(c(180, 640, .93), f(390, 628, .89), g_(540, 652, .98), d(700, 630, .90), e(850, 650, .96), b(990, 646, .95)),
    "Illustration of students standing in a row")

print("Wrote", *sorted(p.name for p in OUT.glob("*.svg")))
