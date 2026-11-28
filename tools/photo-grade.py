"""
Professional photo grade for the portfolio.

For each (original, output name, width):
  1. resize from the full-resolution original (Lanczos)
  2. soften the warm cafÃ© colour cast (partial grey-world white balance)
  3. auto levels: set black / white points from the image's own histogram
  4. brighten: lift mid-tones so the subject reads clearly
  5. gentle S-curve for contrast and a soft shadow lift
  6. vibrance: boost muted colours more than already-saturated ones
  7. clarity (large-radius local contrast) + fine sharpening
Saves progressive JPEGs with no EXIF/GPS metadata.

Usage: python tools/photo-grade.py <photos_dir> <out_dir> [--compare <sheet.jpg>]
"""
import sys
import numpy as np
from PIL import Image, ImageOps, ImageFilter

JOBS = [
    ('IMG_7498', 'hero-desktop', 1800),
    ('IMG_7499', 'hero-mobile', 1100),
    ('IMG_7496', 'scene-sofa', 1600),
    ('IMG_7490', 'scene-shelf', 1600),
    ('IMG_7500', 'engineer-1', 900),
    ('IMG_7466', 'engineer-2', 900),
    ('IMG_7481', 'engineer-3', 900),
    ('IMG_7488', 'marketer-1', 900),
    ('IMG_7489', 'marketer-2', 900),
    ('IMG_7482', 'marketer-3', 900),
    ('IMG_7464', 'postcard', 1100),
]

LUMA = np.array([0.2126, 0.7152, 0.0722])


def luminance(rgb):
    return rgb @ LUMA


def white_balance(rgb, strength=0.5, keep_warmth=1.035):
    """Pull channel means of the mid-tones toward neutral grey (partially)."""
    lum = luminance(rgb)
    mask = (lum > 0.15) & (lum < 0.85)
    means = rgb[mask].mean(axis=0)
    gains = means.mean() / means
    gains = 1 + (gains - 1) * strength
    gains[0] *= keep_warmth          # leave a little warmth in skin tones
    return rgb * gains


def auto_levels(rgb, low_pct=0.4, high_pct=99.6):
    lum = luminance(rgb)
    lo, hi = np.percentile(lum, [low_pct, high_pct])
    lo = min(lo, 0.08)               # never crush shadows too hard
    hi = max(hi, 0.80)
    return (rgb - lo) / (hi - lo)


def brighten(rgb, target_median=0.50):
    med = float(np.median(np.clip(luminance(rgb), 1e-4, 1)))
    gamma = np.clip(np.log(target_median) / np.log(med), 0.72, 1.0)
    return np.clip(rgb, 0, 1) ** gamma


def tone_curve(rgb, contrast=0.16, shadow_lift=0.035):
    x = np.clip(rgb, 0, 1)
    s = x + contrast * x * (1 - x) * (2 * x - 1) * 2      # soft S-curve
    s = s + shadow_lift * (1 - x) ** 3                    # open up deep shadows
    return s


def vibrance(rgb, amount=0.22):
    lum = luminance(rgb)[..., None]
    chroma = np.abs(rgb - lum).max(axis=2, keepdims=True)
    k = 1 + amount * (1 - np.clip(chroma * 2.5, 0, 1))
    return lum + (rgb - lum) * k


def grade(img):
    rgb = np.asarray(img, dtype=np.float32) / 255
    rgb = white_balance(rgb)
    rgb = auto_levels(rgb)
    rgb = brighten(rgb)
    rgb = tone_curve(rgb)
    rgb = vibrance(rgb)
    out = Image.fromarray((np.clip(rgb, 0, 1) * 255 + 0.5).astype(np.uint8))
    out = out.filter(ImageFilter.UnsharpMask(radius=28, percent=18, threshold=0))   # clarity
    out = out.filter(ImageFilter.UnsharpMask(radius=1.1, percent=85, threshold=2))  # detail
    return out


def load(path, width):
    img = ImageOps.exif_transpose(Image.open(path)).convert('RGB')
    height = round(img.height * width / img.width)
    return img.resize((width, height), Image.LANCZOS)


def main():
    src, out = sys.argv[1], sys.argv[2]
    compare = sys.argv[sys.argv.index('--compare') + 1] if '--compare' in sys.argv else None
    only = sys.argv[sys.argv.index('--only') + 1].split(',') if '--only' in sys.argv else None
    pairs = []
    for name, target, width in JOBS:
        if only and target not in only:
            continue
        before = load(f'{src}/{name}.JPG', width)
        after = grade(before)
        path = f'{out}/{target}.jpg'
        after.save(path, 'JPEG', quality=79, optimize=True, progressive=True, subsampling='4:2:0')
        print(f'{target}.jpg  {after.width}x{after.height}')
        pairs.append((target, before, after))

    if compare:
        thumb_h = 520
        tiles = []
        for _, b, a in pairs:
            w = round(b.width * thumb_h / b.height)
            tiles.append((b.resize((w, thumb_h)), a.resize((w, thumb_h))))
        sheet_w = sum(t[0].width * 2 + 30 for t in tiles)
        sheet = Image.new('RGB', (sheet_w, thumb_h), 'white')
        x = 0
        for b, a in tiles:
            sheet.paste(b, (x, 0)); sheet.paste(a, (x + b.width + 4, 0))
            x += b.width * 2 + 30
        sheet.save(compare, quality=85)
        print('compare ->', compare)


if __name__ == '__main__':
    main()



