from PIL import Image, ImageDraw
import sys

def round_corners(image, radius):
    image = image.convert("RGBA")
    mask = Image.new("L", image.size, 0)
    draw = ImageDraw.Draw(mask)
    draw.rounded_rectangle((0, 0, image.size[0], image.size[1]), radius=radius, fill=255)
    rounded_image = Image.new("RGBA", image.size)
    rounded_image.paste(image, (0,0), mask=mask)
    return rounded_image

img_path = "/Users/romy/.gemini/antigravity-ide/brain/c9118dec-61ab-48df-98d1-9711a335ffa4/media__1783686322465.jpg"
try:
    img = Image.open(img_path)
except Exception as e:
    print(f"Error opening image: {e}")
    sys.exit(1)

# Ensure it's square
min_side = min(img.size)
# crop to center
left = (img.size[0] - min_side) / 2
top = (img.size[1] - min_side) / 2
right = (img.size[0] + min_side) / 2
bottom = (img.size[1] + min_side) / 2
img = img.crop((left, top, right, bottom))

# Round corners (~22% radius for nice continuous curve look)
radius = int(min_side * 0.22)
rounded = round_corners(img, radius)

targets = [
    "web/favicon.png",
    "web/icons/Icon-192.png",
    "web/icons/Icon-512.png",
    "web/icons/Icon-maskable-192.png",
    "web/icons/Icon-maskable-512.png",
    "assets/images/favicon.png"
]

for t in targets:
    size = 512
    if "192" in t: size = 192
    elif "favicon" in t: size = 256
    
    try:
        resized = rounded.resize((size, size), Image.Resampling.LANCZOS)
        resized.save(t, "PNG")
        print(f"Saved {t}")
    except Exception as e:
        print(f"Failed to save {t}: {e}")
