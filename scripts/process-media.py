#!/usr/bin/env python3
"""Process the legacy media into web-ready files under public/media/<page>/.

Usage (from the repo root; run with -I so nothing in the source folder can be imported):

    python3 -I scripts/process-media.py <source-dir> [--only images|videos]

<source-dir> holds the downloaded legacy files (see docs/legacy-assets.md); they are treated as
untrusted input and only ever read. Requires Pillow (with WebP) and ffmpeg on PATH.

Images: sRGB, all metadata (EXIF/XMP/ICC) stripped, WebP + JPEG at widths 640/1280/1920
(never upscaled; an asset can cap its largest width), quality ~76-78.
Marks: small square crops at explicit widths (brand mark).
Loops (--only loops): contained background loops, seamless crossfade cut, no audio, <= 2.45 MB each.
Videos: H.264 MP4 with +faststart. Home loop: 1280x720, no audio, <= 3 MB. Founder highlight:
pillarbox and burned-in chapter title cropped away, 864x720, AAC 96k, <= 12 MB.

Every output here must have a matching entry in src/content/media.ts (alt text, source, licence).
"""
from __future__ import annotations

import io
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageCms, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'media'
WIDTHS = (640, 1280, 1920)
JPEG_Q = 78
WEBP_Q = 76

# (source file, page dir, output name, largest width, optional crop box (l, t, r, b) in source px)
IMAGES: list[tuple[str, str, str, int, tuple[int, int, int, int] | None]] = [
    # Owner upload. 4:5 crop around the baked-in circle portrait on its dark grey background.
    ('home-1-1_img_owner-photo-b-edited.png', 'leadership', 'lloyd-eason', 1920, (117, 175, 1050, 1341)),
    ('about-us-1_img_farmer-greens.jpg', 'about', 'farmer-greens', 1920, None),
    ('about-us-1_img_mechanic-tablet.jpg', 'about', 'mechanic-tablet', 1280, None),
    ('services_img_chocolate-shopkeeper.jpg', 'about', 'chocolate-shopkeeper', 1280, None),
    ('about-us-1_img_basket-weaving.jpg', 'about', 'basket-weaving', 1280, None),
    ('services-1-1-1-1_img_diverse-hands-unity.jpeg', 'gemach', 'hands-unity', 1280, None),
    ('services-1-1_bg-video_team-collaboration_poster.jpg', 'join', 'team-collaboration', 1280, None),
    ('services-1-1-1-3_img_office-collaboration.jpg', 'services', 'office-collaboration', 1920, None),
    # "Graphics" pass (2026-11-30): the old site's striking stills, each on the page that now holds its old content.
    ('home-1-1_img_city-skyline-night.jpeg', 'leadership', 'city-skyline-night', 1920, None),
    ('services-1-1-1-3_img_financial-data-chart.jpg', 'services', 'financial-data-chart', 1280, None),
    ('services-1-1-1-3_img_business-handshake.jpg', 'services', 'business-handshake', 1280, None),
    ('services_img_classical-columns.jpg', 'companies', 'classical-columns', 1920, None),
    ('sitewide_logo_header-logo-image.jpg', 'donate', 'globe-hands', 1920, None),
]

# Small square marks: explicit widths (1x/2x/3x of a 32px nav mark and a 48px footer mark).
# Owner upload (Statue of Liberty with a broken chain), cropped square to the torch, crown and face.
MARKS: list[tuple[str, str, str, tuple[int, ...], tuple[int, int, int, int]]] = [
    ('sitewide_logo_lg-mark-owner.jpg', 'brand', 'lg-mark', (64, 96, 144), (75, 50, 1335, 1310)),
]

# Background loops, contained in rounded frames. Each is cut to `length` s and made seamless by crossfading
# its last `xfade` s into its own head (out = src[start+xfade : start+length+xfade], tail blended with
# src[start : start+xfade]), so frame 0 of the output == the frame the loop returns to. No audio, faststart,
# CRF raised until the file fits BUDGET. The poster is frame 0 of the encoded loop.
# (source, page, name, start, length, xfade, crop filter or '', out w, out h)
LOOPS: list[tuple[str, str, str, float, float, float, str, int, int]] = [
    ('about-us-3_bg-video_earth-from-space.mp4', 'vision', 'earth-from-space', 0.0, 12.0, 1.0, '', 1280, 720),
    # Portrait 9:16 aerial of Lower Manhattan, cropped to a 4:5 tall frame that keeps the spire.
    ('about-us_bg-video_downtown-skyline-vertical.mp4', 'about', 'downtown-skyline', 0.0, 12.0, 1.0, 'crop=1080:1350:0:40', 864, 1080),
    # 8.7 s with a hard cut at 8.63 s: keep 0-8.4 s.
    ('blank_bg-video_business-presentation-meeting.mp4', 'approach', 'business-presentation', 0.0, 7.6, 0.8, '', 1280, 720),
    # First shot only (the dissolve to a close-up starts ~8.3 s).
    ('services-1-1-1-2_bg-video_greenhouse-worker.mp4', 'approach', 'greenhouse-worker', 0.0, 7.2, 0.8, '', 1280, 720),
    ('services-1-1_bg-video_team-collaboration.mp4', 'companies', 'team-collaboration', 0.0, 10.4, 1.0, '', 1280, 720),
]
LOOP_BUDGET = 2_450_000  # bytes

HOME_VIDEO = 'index_bg-video_father-son-learning.mp4'
FOUNDER_VIDEO = 'portfolio_video_my-movie-owner.mp4'
# Founder highlight: the opening of the "Introduction" chapter, 0:00.0 -> 1:04.9. Both cut points sit in
# the two longest pauses near the start/one-minute mark (ffmpeg silencedetect + an RMS envelope; the
# end pause runs 64.25-65.30 s), so the clip begins and ends between sentences.
FOUNDER_START = 0.0
FOUNDER_DURATION = 64.9
# Source is 1920x1080 with the 1080x1080 picture pillarboxed at x=420; the chapter title is burned in
# from y~945, so keep y 40-940 (6:5) and scale to 864x720.
FOUNDER_CROP = 'crop=1080:900:420:40'
FOUNDER_POSTER_AT = 12.0

_SRGB = ImageCms.createProfile('sRGB')


def to_srgb(im: Image.Image) -> Image.Image:
    """Convert to 8-bit RGB in sRGB using the embedded ICC profile when there is one."""
    icc = im.info.get('icc_profile')
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA')
        bg = Image.new('RGB', im.size, (32, 32, 32))
        bg.paste(im, mask=im.getchannel('A'))
        im = bg
    elif im.mode != 'RGB':
        im = im.convert('RGB')
    if icc:
        try:
            src = ImageCms.ImageCmsProfile(io.BytesIO(icc))
            im = ImageCms.profileToProfile(im, src, _SRGB, outputMode='RGB')
        except (ImageCms.PyCMSError, OSError):
            pass  # malformed profile: keep pixel values as-is
    return im


def save_variants(im: Image.Image, page: str, name: str, max_w: int, only: tuple[int, ...] | None = None) -> list[Path]:
    dest = OUT / page
    dest.mkdir(parents=True, exist_ok=True)
    src_w = im.width
    widths = [w for w in (only or WIDTHS) if w <= min(src_w, max_w)]
    if not only and src_w < max_w and src_w not in widths and src_w > (widths[-1] if widths else 0):
        widths.append(src_w)  # largest available size when the source is smaller than the cap
    written = []
    for w in widths:
        h = round(im.height * w / src_w)
        r = im if w == src_w else im.resize((w, h), Image.Resampling.LANCZOS)
        # Fresh image: no info dict, so no EXIF/XMP/ICC is carried into the output.
        clean = Image.new('RGB', r.size)
        clean.paste(r)
        jpg = dest / f'{name}-{w}.jpg'
        webp = dest / f'{name}-{w}.webp'
        clean.save(jpg, 'JPEG', quality=JPEG_Q, optimize=True, progressive=True)
        clean.save(webp, 'WEBP', quality=WEBP_Q, method=6)
        written += [webp, jpg]
    print(f'{page}/{name}: {im.width}x{im.height} -> widths {widths}')
    return written


def process_image(src_dir: Path, file: str, page: str, name: str, max_w: int, crop) -> None:
    with Image.open(src_dir / file) as raw:
        im = ImageOps.exif_transpose(raw)
        im = to_srgb(im)
    if crop:
        im = im.crop(crop)
    save_variants(im, page, name, max_w)


def process_mark(src_dir: Path, file: str, page: str, name: str, widths: tuple[int, ...], crop) -> None:
    with Image.open(src_dir / file) as raw:
        im = to_srgb(ImageOps.exif_transpose(raw)).crop(crop)
    save_variants(im, page, name, max(widths), widths)


def ffmpeg(*args: str) -> None:
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *args], check=True)


def frame(video: Path, at: float, vf: str) -> Image.Image:
    out = subprocess.run(
        ['ffmpeg', '-v', 'error', '-ss', str(at), '-i', str(video), '-frames:v', '1', '-vf', vf,
         '-f', 'image2pipe', '-vcodec', 'png', '-'],
        check=True, capture_output=True,
    ).stdout
    return Image.open(io.BytesIO(out)).convert('RGB')


def process_videos(src_dir: Path) -> None:
    home = OUT / 'home'
    home.mkdir(parents=True, exist_ok=True)
    # 22.4 s loop, 1280x720, no audio. CRF 26 lands ~2.5 MB (CRF 24 overshoots 3 MB).
    ffmpeg('-i', str(src_dir / HOME_VIDEO), '-an', '-vf', 'scale=1280:720:flags=lanczos,format=yuv420p',
           '-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-profile:v', 'high', '-level', '4.0',
           '-map_metadata', '-1', '-movflags', '+faststart', str(home / 'father-son-learning-720.mp4'))
    save_variants(frame(src_dir / HOME_VIDEO, 0, 'scale=1280:720:flags=lanczos'), 'home', 'father-son-learning-poster', 1280)

    vision = OUT / 'vision'
    vision.mkdir(parents=True, exist_ok=True)
    end = FOUNDER_DURATION
    vf = f'{FOUNDER_CROP},scale=864:720:flags=lanczos,fade=t=in:st=0:d=0.3,fade=t=out:st={end - 0.6}:d=0.6,format=yuv420p'
    af = f'afade=t=in:st=0:d=0.3,afade=t=out:st={end - 0.7}:d=0.7'
    ffmpeg('-ss', str(FOUNDER_START), '-t', str(FOUNDER_DURATION), '-i', str(src_dir / FOUNDER_VIDEO),
           '-vf', vf, '-af', af, '-c:v', 'libx264', '-preset', 'slow', '-crf', '23', '-profile:v', 'high',
           '-c:a', 'aac', '-b:a', '96k', '-ac', '2', '-map_metadata', '-1', '-movflags', '+faststart',
           str(vision / 'founder-message-720.mp4'))
    poster = frame(src_dir / FOUNDER_VIDEO, FOUNDER_POSTER_AT, f'{FOUNDER_CROP},scale=864:720:flags=lanczos')
    save_variants(poster, 'vision', 'founder-message-poster', 1920)


def process_loop(src_dir: Path, file: str, page: str, name: str, start: float, length: float, xfade: float,
                 crop: str, w: int, h: int) -> None:
    dest = OUT / page
    dest.mkdir(parents=True, exist_ok=True)
    out = dest / f'{name}-{h if w > h else w}.mp4'
    pre = f'{crop},' if crop else ''
    scale = f'scale={w}:{h}:flags=lanczos,setsar=1,fps=30,format=yuv420p'
    graph = (
        f'[0:v]{pre}{scale},split[a][b];'
        f'[a]trim=start={start + xfade}:end={start + length + xfade},setpts=PTS-STARTPTS[main];'
        f'[b]trim=start={start}:end={start + xfade},setpts=PTS-STARTPTS[head];'
        f'[main][head]xfade=transition=fade:duration={xfade}:offset={length - xfade},format=yuv420p[v]'
    )
    for crf in range(23, 35):
        ffmpeg('-i', str(src_dir / file), '-filter_complex', graph, '-map', '[v]', '-an',
               '-c:v', 'libx264', '-preset', 'slow', '-crf', str(crf), '-profile:v', 'high', '-level', '4.0',
               '-map_metadata', '-1', '-movflags', '+faststart', str(out))
        size = out.stat().st_size
        if size <= LOOP_BUDGET:
            break
    print(f'{page}/{out.name}: {w}x{h} {length}s crf {crf} -> {size / 1e6:.2f} MB')
    save_variants(frame(out, 0, 'null'), page, f'{name}-poster', 1280, (640, 1280) if w > h else (432, 864))


def main() -> None:
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    src_dir = Path(sys.argv[1]).resolve()
    only = sys.argv[3] if len(sys.argv) > 3 and sys.argv[2] == '--only' else None  # images | videos | loops
    if only in (None, 'images'):
        for job in IMAGES:
            process_image(src_dir, *job)
        for mark in MARKS:
            process_mark(src_dir, *mark)
    if only in (None, 'videos'):
        process_videos(src_dir)
    if only in (None, 'videos', 'loops'):
        for loop in LOOPS:
            process_loop(src_dir, *loop)
    total = sum(p.stat().st_size for p in OUT.rglob('*') if p.is_file())
    print(f'public/media total: {total / 1e6:.1f} MB')


if __name__ == '__main__':
    main()
