#!/usr/bin/env python3
"""light_ct.py: turn photos of a small see-through object on a turntable into slices.

From the build guide at https://hcitexpert.com/build-a-light-ct-scanner/ (free to use and change).
For learning only. Use light, never X-rays, and never scan people or animals.

You need Python 3 and two free packages:   python3 -m pip install numpy pillow

    python3 light_ct.py photos --empty empty.jpg

photos/     one full turn, in equal steps, named so that they sort in order (001.jpg, 002.jpg, ...)
empty.jpg   the same view with nothing on the turntable
The slices go to a new folder called slices.
"""
import argparse
import pathlib
import sys

import numpy as np
from PIL import Image, ImageOps


def load(path, width):
    img = ImageOps.exif_transpose(Image.open(path)).convert("L")
    height = max(1, round(img.height * width / img.width))
    return np.asarray(img.resize((width, height), Image.LANCZOS), dtype=float) + 1.0


def find_centre(views):
    """The average of a full turn is the same on both sides of the axis, so find where it mirrors best."""
    mean = views.mean(axis=(0, 1))
    n = len(mean)
    best = (np.inf, n / 2)
    for c in np.arange(n * 0.3, n * 0.7, 0.25):
        reach = int(min(c, n - 1 - c))
        d = np.arange(1, reach)
        x = np.arange(n)
        diff = np.interp(c - d, x, mean) - np.interp(c + d, x, mean)
        best = min(best, (float(np.mean(diff ** 2)), float(c)))
    return best[1]


def sharpen(sinogram):
    """The ramp filter: without it, the slice comes out blurred."""
    n = sinogram.shape[1]
    size = 2 ** int(np.ceil(np.log2(2 * n)))
    k = np.fft.fftfreq(size)
    ramp = 2 * np.abs(k) * (0.5 + 0.5 * np.cos(2 * np.pi * k))
    return np.real(np.fft.ifft(np.fft.fft(sinogram, size, axis=1) * ramp, axis=1))[:, :n]


def make_slice(sinogram, centre, turn):
    """Smear every filtered view back across the picture at the angle it was taken from."""
    views, n = sinogram.shape
    half = int(min(centre, n - 1 - centre))
    y, x = np.mgrid[-half:half + 1, -half:half + 1]
    picture = np.zeros(x.shape)
    for row, angle in zip(sharpen(sinogram), np.deg2rad(np.arange(views) * turn / views)):
        picture += np.interp(x * np.cos(angle) + y * np.sin(angle) + centre, np.arange(n), row)
    picture[x ** 2 + y ** 2 > half ** 2] = 0
    return picture * np.pi / (2 * views)


def save(path, data, low=None, high=None):
    low = np.percentile(data, 1) if low is None else low
    high = np.percentile(data, 99.7) if high is None else high
    Image.fromarray((np.clip((data - low) / (high - low + 1e-9), 0, 1) * 255).astype("uint8")).save(path)


def main():
    a = argparse.ArgumentParser(description="Turn photos of a small see-through object into slices.")
    a.add_argument("photos", help="folder with one full turn of photos")
    a.add_argument("--empty", required=True, help="photo of the same view with nothing on the turntable")
    a.add_argument("--turn", type=float, default=360, help="how far the object turned in all, in degrees")
    a.add_argument("--width", type=int, default=400, help="work at this width in pixels")
    a.add_argument("--every", type=int, default=4, help="make a slice at every so many rows")
    a.add_argument("--centre", type=float, help="column of the turning axis, if the program guesses it wrong")
    a.add_argument("--out", default="slices", help="folder for the results")
    o = a.parse_args()

    kinds = {".jpg", ".jpeg", ".png"}
    empty_path = pathlib.Path(o.empty).resolve()
    files = sorted(p for p in pathlib.Path(o.photos).iterdir() if p.suffix.lower() in kinds and p.resolve() != empty_path)
    if len(files) < 12:
        sys.exit(f"Found {len(files)} photos in {o.photos}. Take at least 12, and 72 or more for a good picture.")
    empty = load(empty_path, o.width)
    photos = np.stack([load(p, o.width) for p in files])
    if photos.shape[1:] != empty.shape:
        sys.exit("The empty photo and the others have different shapes. Take them all the same way up.")

    # how much light went missing on the way through, for every pixel of every photo
    views = np.clip(-np.log(np.clip(photos / empty, 0.01, 1.5)), 0, None)
    centre = o.centre if o.centre is not None else find_centre(views)
    print(f"{len(files)} photos, turning axis at column {centre:.1f} of {o.width}")

    out = pathlib.Path(o.out)
    out.mkdir(exist_ok=True)
    solid = np.flatnonzero(views.mean(axis=(0, 2)) > 0.15 * views.mean(axis=(0, 2)).max())
    rows = range(int(solid[0]), int(solid[-1]) + 1, o.every)
    save(out / "views-of-the-middle-row.png", views[:, rows[len(rows) // 2], :])
    slices = [make_slice(views[:, r, :], centre, o.turn) for r in rows]
    low, high = 0, np.percentile(slices, 99.7)
    for i, s in enumerate(slices, 1):
        save(out / f"slice-{i:03d}.png", s, low, high)
    print(f"{len(slices)} slices saved in {out}, from top to bottom")


if __name__ == "__main__":
    main()
