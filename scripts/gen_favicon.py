#!/usr/bin/env python3
"""Render the `lg.` favicon PNGs (green rounded square, black monogram)."""
from PIL import Image, ImageDraw, ImageFont

GREEN = (0x1E, 0xD7, 0x60, 255)
BLACK = (0, 0, 0, 255)
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"


def make(size, path):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=int(size * 0.23), fill=GREEN)

    font = ImageFont.truetype(FONT, int(size * 0.5))
    bbox = d.textbbox((0, 0), "lg", font=font)
    w = bbox[2] - bbox[0]
    gap = size * 0.05
    dot = size * 0.095
    start_x = (size - (w + gap + dot)) / 2
    d.text((start_x - bbox[0], size * 0.55), "lg", font=font, fill=BLACK, anchor="lm")

    # the period, drawn as a square so it hugs the monogram
    dot_x = start_x + w + gap
    d.rounded_rectangle(
        [dot_x, size * 0.62, dot_x + dot, size * 0.62 + dot],
        radius=int(dot * 0.35), fill=BLACK,
    )
    img.save(path)
    print("wrote", path, size)


make(32, "public/favicon-32.png")
make(180, "public/apple-touch-icon.png")
