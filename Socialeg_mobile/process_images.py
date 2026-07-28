from PIL import Image
import glob
import os

# Get the original generated images
files = glob.glob('/Users/romy/.gemini/antigravity-ide/brain/c9118dec-61ab-48df-98d1-9711a335ffa4/onboarding_*_transparent_*.png')
for f in files:
    img = Image.open(f).convert("RGBA")
    # use getdata() for older Pillow, or we can just use pixel access
    data = img.getdata()
    new_data = []
    
    for item in data:
        brightness = sum(item[:3]) / 3.0
        
        # Threshold: if it's very bright (near white), make it completely transparent
        if brightness > 235:
            alpha = 0
        else:
            # Map the remaining range to a strong alpha so it's not too transparent
            # Brightness 235 -> alpha 0
            # Brightness < 180 -> alpha 255 (fully opaque)
            # This makes the faint pencil lines stand out much more strongly
            alpha = int((235 - brightness) * 4.5)
            if alpha > 255: 
                alpha = 255
            elif alpha < 0:
                alpha = 0
                
        # We enforce the solid secondary color #8B5A2B -> (139, 90, 43)
        new_data.append((139, 90, 43, alpha))
        
    img.putdata(new_data)
    basename = os.path.basename(f)
    if "laws" in basename:
        name = "onboarding_laws.png"
    elif "security" in basename:
        name = "onboarding_security.png"
    else:
        name = "onboarding_business.png"
        
    img.save(f"assets/images/{name}", "PNG")
    print(f"Processed {name}")
