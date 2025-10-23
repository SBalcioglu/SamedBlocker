#!/usr/bin/env python3

try:
    from PIL import Image, ImageDraw, ImageFont
    has_pil = True
except ImportError:
    has_pil = False
    print("PIL/Pillow not installed. Installing...")
    import subprocess
    subprocess.check_call(["pip3", "install", "pillow"])
    from PIL import Image, ImageDraw, ImageFont
    has_pil = True

def create_icon(size):
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    margin = size // 10
    draw.ellipse([margin, margin, size-margin, size-margin],
                 fill=(102, 126, 234, 255))

    inner_margin = size // 8
    draw.ellipse([inner_margin, inner_margin, size-inner_margin, size-inner_margin],
                 fill=(118, 142, 250, 255))

    font_size = int(size * 0.5)

    try:
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", font_size)
    except:
        try:
            font = ImageFont.truetype("/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf", font_size)
        except:
            font = ImageFont.load_default()

    text = "SB"

    bbox = draw.textbbox((0, 0), text, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]

    x = (size - text_width) // 2 - bbox[0]
    y = (size - text_height) // 2 - bbox[1]

    shadow_offset = max(1, size // 32)
    draw.text((x + shadow_offset, y + shadow_offset), text, font=font, fill=(0, 0, 0, 100))
    draw.text((x, y), text, font=font, fill=(255, 255, 255, 255))

    return img

def main():
    sizes = [16, 48, 128]

    for size in sizes:
        print(f"Generating {size}x{size} icon...")
        icon = create_icon(size)
        icon.save(f'icon{size}.png', 'PNG')
        print(f"✓ Created icon{size}.png")

    print("\nAll icons generated successfully!")

if __name__ == '__main__':
    main()
