from PIL import Image, ImageDraw
import math

def hex_to_rgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

BG_DEEP = hex_to_rgb("0E0B16")
BG_SURFACE = hex_to_rgb("1A1525")
GOLD = hex_to_rgb("F2C14E")
FURY = hex_to_rgb("E63946")
CALM = hex_to_rgb("52B788")
MIND = hex_to_rgb("4895EF")
BODY = hex_to_rgb("F4A259")
CHAOS = hex_to_rgb("9B5DE5")

DOMAINS = [FURY, CALM, MIND, BODY, CHAOS, GOLD]

def hexagon_points(cx, cy, r, rotation=0):
    pts = []
    for i in range(6):
        angle = math.radians(60 * i + rotation)
        pts.append((cx + r * math.cos(angle), cy + r * math.sin(angle)))
    return pts

def make_icon(size):
    img = Image.new("RGB", (size, size), BG_DEEP)
    draw = ImageDraw.Draw(img, "RGBA")

    cx, cy = size / 2, size / 2

    # subtle radial glow toward the center, blended manually onto the RGB base
    glow_layer = Image.new("RGB", (size, size), BG_DEEP)
    glow_draw = ImageDraw.Draw(glow_layer)
    steps = 50
    for i in range(steps, 0, -1):
        t = i / steps
        r = size * 0.55 * t
        # interpolate from deep bg to a slightly lifted purple as we approach center
        mix = (1 - t) * 0.35
        col = tuple(int(BG_DEEP[c] * (1 - mix) + BG_SURFACE[c] * mix) for c in range(3))
        bbox = [cx - r, cy - r, cx + r, cy + r]
        glow_draw.ellipse(bbox, fill=col)
    img.paste(glow_layer, (0, 0))
    draw = ImageDraw.Draw(img, "RGBA")

    # outer hexagon ring (Order gold)
    outer_r = size * 0.42
    pts = hexagon_points(cx, cy, outer_r, rotation=-90)
    draw.polygon(pts, outline=GOLD + (255,), width=max(2, size // 80))

    # six domain shards radiating from center, between outer hex vertices
    inner_r = size * 0.16
    mid_r = size * 0.34
    for i in range(6):
        a1 = math.radians(60 * i - 90)
        a2 = math.radians(60 * (i + 1) - 90)
        p1 = (cx + inner_r * math.cos(a1), cy + inner_r * math.sin(a1))
        p2 = (cx + mid_r * math.cos(a1), cy + mid_r * math.sin(a1))
        p3 = (cx + mid_r * math.cos(a2), cy + mid_r * math.sin(a2))
        p4 = (cx + inner_r * math.cos(a2), cy + inner_r * math.sin(a2))
        color = DOMAINS[i % len(DOMAINS)]
        draw.polygon([p1, p2, p3, p4], fill=color + (235,))

    # inner hexagon (dark) to create a faceted gem look
    inner_hex_r = size * 0.155
    pts_inner = hexagon_points(cx, cy, inner_hex_r, rotation=-90)
    draw.polygon(pts_inner, fill=BG_SURFACE + (255,), outline=(237, 230, 242, 255), width=max(1, size // 160))

    # small center dot
    dot_r = size * 0.035
    draw.ellipse([cx - dot_r, cy - dot_r, cx + dot_r, cy + dot_r], fill=GOLD + (255,))

    return img

for s in (192, 512):
    icon = make_icon(s)
    icon.save(f"icon-{s}.png")
    print(f"saved icon-{s}.png")
