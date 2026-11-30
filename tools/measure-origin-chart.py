#!/usr/bin/env python3
"""Measure Jennifer Johnson's chart "The Origin of the Solar System Elements" (SDSS blog, 9 January 2017).

The chart shows, for each element from H to U, the approximate share of each cosmic source as the area of
its color in the element's cell ("Elements with more than one source have the approximate amount due to each
process indicated by the amount of area", in the blog post). This script measures those areas.

    python3 tools/measure-origin-chart.py periodic_table.png > shares.json

The image is the full-size chart (3000 x 2100 pixels) linked from the post:
https://blog.sdss.org/2017/01/09/origin-of-the-elements-in-the-solar-system/
It is not kept in this repository. Needs Pillow (pip install pillow); nothing else.

For each cell, every pixel within 40 (RGB distance) of a legend color counts for that source; text and edges
match none and are left out. A source must cover a solid patch of at least MIN_PATCH (25) pixels, so the blurred edges
between two colors do not count as a third source. Gray ("no stable isotopes") counts only when it fills the
cell. The output is {Z: {category: share}}, largest share first, for Z = 1 to 92.
"""
import json
import sys
from collections import deque

from PIL import Image

MIN_PATCH = 25   # pixels: a solid patch this big or bigger counts as a source
LEGEND = {  # sampled from the legend boxes of the chart
    "bigbang": (0, 142, 211), "merger": (238, 117, 1), "lowmass": (250, 244, 85), "cosmicray": (232, 149, 200),
    "massive": (5, 191, 144), "whitedwarf": (109, 212, 248), "none": (173, 173, 173),
}
# cell edges in the full-size image: 18 columns, 7 periods, then the lanthanides (L) and actinides (A)
COLS = [(242, 371), (396, 521), (544, 671), (690, 819), (843, 971), (990, 1116), (1140, 1268), (1290, 1414), (1440, 1564),
        (1590, 1716), (1743, 1871), (1893, 2021), (2043, 2171), (2193, 2321), (2340, 2468), (2491, 2621), (2640, 2766), (2790, 2916)]
ROWS = {1: (412, 543), 2: (562, 690), 3: (712, 843), 4: (865, 993), 5: (1015, 1143), 6: (1162, 1292), 7: (1312, 1443),
        "L": (1537, 1668), "A": (1689, 1818)}


def position(z):
    """(row, column) of element z on the chart."""
    if z == 1: return 1, 1
    if z == 2: return 1, 18
    if z <= 4: return 2, z - 2
    if z <= 10: return 2, z + 8
    if z <= 12: return 3, z - 10
    if z <= 18: return 3, z
    if z <= 36: return 4, z - 18
    if z <= 54: return 5, z - 36
    if z <= 56: return 6, z - 54
    if z <= 71: return "L", z - 53
    if z <= 86: return 6, z - 68
    if z <= 88: return 7, z - 86
    return "A", z - 85


def largest_patch(mask, w, h):
    seen = bytearray(w * h)
    best = 0
    for start in range(w * h):
        if not mask[start] or seen[start]:
            continue
        seen[start] = 1
        q, n = deque([start]), 0
        while q:
            i = q.popleft()
            n += 1
            x, y = i % w, i // w
            for j in ((i - 1) if x > 0 else -1, (i + 1) if x < w - 1 else -1, (i - w) if y > 0 else -1, (i + w) if y < h - 1 else -1):
                if j >= 0 and mask[j] and not seen[j]:
                    seen[j] = 1
                    q.append(j)
        best = max(best, n)
    return best


def measure(path):
    img = Image.open(path).convert("RGB")
    names = list(LEGEND)
    out = {}
    for z in range(1, 93):
        r, c = position(z)
        (x0, x1), (y0, y1) = COLS[c - 1], ROWS[r]
        cell = img.crop((x0, y0, x1 + 1, y1 + 1))
        w, h = cell.size
        px = list(cell.get_flattened_data() if hasattr(cell, 'get_flattened_data') else cell.getdata())
        label = []
        for p in px:
            best, bd = None, 40.0 ** 2
            for k in names:
                q = LEGEND[k]
                d = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2
                if d < bd:
                    best, bd = k, d
            label.append(best)
        total = sum(1 for v in label if v)
        shares = {}
        for k in names:
            n = sum(1 for v in label if v == k)
            if n and largest_patch([v == k for v in label], w, h) >= MIN_PATCH:
                shares[k] = n / total
        if len(shares) > 1:
            shares.pop("none", None)
        s = sum(shares.values())
        out[z] = {k: round(v / s, 3) for k, v in sorted(shares.items(), key=lambda kv: -kv[1])}
    return out


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    json.dump(measure(sys.argv[1]), sys.stdout, indent=1)
    print()
