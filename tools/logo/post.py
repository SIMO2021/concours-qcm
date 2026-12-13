# Add the gold spark in the gap between the fingertips, crop to content, export web sizes.
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageChops

src, out_big, out_web = sys.argv[1], sys.argv[2], sys.argv[3]
im = Image.open(src).convert("RGBA")
W, H = im.size
a = im.getchannel("A")

# find the gap: on rows around the fingertips, the widest transparent run near the middle
best = None
split = W // 2
px = a.load()
for y in range(int(H * .3), int(H * .7)):
    l = max((x for x in range(split - 400, split) if px[x, y] > 40), default=None)
    r = min((x for x in range(split, split + 400) if px[x, y] > 40), default=None)
    if l is None or r is None: continue
    if best is None or r - l < best[0]: best = (r - l, l, r, y)
gap, l, r, y = best
cx, cy = (l + r) // 2, y
print("gap", gap, "centre", cx, cy)

def mask_layer(mask, color):
    lay = Image.new("RGBA", im.size, (*color, 0)); lay.putalpha(mask); return lay
# soft gold halo
halo = Image.new("L", im.size, 0); ImageDraw.Draw(halo).ellipse((cx - gap * .22, cy - gap * .22, cx + gap * .22, cy + gap * .22), fill=255)
halo = halo.filter(ImageFilter.GaussianBlur(gap * .2)).point(lambda v: min(255, int(v * 1.6)))
# four-point star rays and a hot core
st = Image.new("L", im.size, 0); ds = ImageDraw.Draw(st)
lx, ly, wd = gap * .46, gap * .34, max(2.5, gap * .028)
ds.polygon([(cx - lx, cy), (cx, cy - wd), (cx + lx, cy), (cx, cy + wd)], fill=255)
ds.polygon([(cx, cy - ly), (cx - wd, cy), (cx, cy + ly), (cx + wd, cy)], fill=255)
cr = gap * .06; ds.ellipse((cx - cr, cy - cr, cx + cr, cy + cr), fill=255)
st = ImageChops.lighter(st.filter(ImageFilter.GaussianBlur(1.2)), st.filter(ImageFilter.GaussianBlur(5)).point(lambda v: min(255, v * 2)))
im = Image.alpha_composite(im, mask_layer(halo, (255, 190, 80)))
im = Image.alpha_composite(im, mask_layer(st, (255, 244, 214)))

# crop to content
bbox = im.getchannel("A").point(lambda v: 255 if v > 10 else 0).getbbox()
pad = 12
bbox = (max(0, bbox[0] - pad), max(0, bbox[1] - pad), min(W, bbox[2] + pad), min(H, bbox[3] + pad))
im = im.crop(bbox)
im.save(out_big)
h = 96                                           # 2x of a 48px tall header mark
w = round(im.width * h / im.height)
im.resize((w, h), Image.LANCZOS).save(out_web, "WEBP", quality=92, method=6)
print("crop", im.size, "web", (w, h))
