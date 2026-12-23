from PIL import Image
import os, sys
root = sys.argv[1]
m = {
 "Gemini_Generated_Image_16abb99d90f063bd (1).jpeg": "fachada",
 "Gemini_Generated_Image_14d6acca050d299c.jpeg": "galpao-entrada",
 "Gemini_Generated_Image_3733061a3bffc65a.jpeg": "triagem-pet",
 "Gemini_Generated_Image_60d49f2851a845dd.jpeg": "balanca-cacambas",
 "Gemini_Generated_Image_66d732d4d27d8cb4.jpeg": "fardos-aluminio",
 "Gemini_Generated_Image_7bb6e9f019316188.jpeg": "esteira-latinhas",
 "Gemini_Generated_Image_e3b517a46063c0c9.jpeg": "prensa-esteira",
}
for src, name in m.items():
    img = Image.open(os.path.join(root, src)).convert("RGB")
    img.thumbnail((1600, 1600), Image.LANCZOS)
    dst = os.path.join(root, "public", "images", name + ".webp")
    img.save(dst, "webp", quality=80, method=6)
    print(name, img.size, os.path.getsize(dst)//1024, "KB")
