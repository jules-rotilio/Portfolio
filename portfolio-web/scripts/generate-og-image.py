#!/usr/bin/env python3
"""Génère public/og-image.png (1200x630), l'image d'aperçu Open Graph, aux couleurs du thème sombre du site."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parent.parent / "public" / "og-image.png"
FONTS = "/usr/share/fonts/truetype/noto/NotoSans-{}.ttf"
BG, ACCENT, TEXT, MUTED, BORDER = "#18122B", "#4fb8a0", "#e2e8f0", "#94a3b8", "#3a3550"  # styles.scss, .dark-theme

img = Image.new("RGB", (1200, 630), BG)
d = ImageDraw.Draw(img)
font = lambda style, size: ImageFont.truetype(FONTS.format(style), size)
d.rectangle([0, 0, 14, 630], fill=ACCENT)
d.text((90, 132), "Bonjour, mon nom est", font=font("Regular", 38), fill=ACCENT)
d.text((84, 187), "Jules ROTILIO.", font=font("Bold", 110), fill=TEXT)
d.text((90, 332), "Du code à la production.", font=font("SemiBold", 48), fill=MUTED)
d.text((90, 410), "Développement · Déploiement · Supervision · Sécurité", font=font("Regular", 30), fill=MUTED)
d.line([90, 492, 1110, 492], fill=BORDER, width=2)
d.text((90, 518), "julesrotilio.fr", font=font("SemiBold", 36), fill=ACCENT)
d.text((1110, 518), "Projets · CV · Contact", font=font("Regular", 36), fill=MUTED, anchor="ra")
img.save(OUT, optimize=True)
print(f"{OUT} : {OUT.stat().st_size // 1024} ko")
