from PIL import Image, ImageDraw, ImageFont
import glob, os
fs=sorted(glob.glob('f2/*.png'))
BAR=40
bar=Image.new('RGB',(1280,BAR),'#f1f3f5'); d=ImageDraw.Draw(bar)
for i,c in enumerate(['#ff5f57','#febc2e','#28c840']): d.ellipse((18+i*22,14,30+i*22,26),fill=c)
d.rounded_rectangle((110,7,1180,33),radius=13,fill='#ffffff',outline='#e0e4e8')
try: ft=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',14)
except: ft=ImageFont.load_default()
d.text((130,12),'https://cocolegeek.github.io/Jackyskishop---Event-page/',fill='#4a5560',font=ft)
d.line((0,BAR-1,1280,BAR-1),fill='#e0e4e8')
os.makedirs('g2',exist_ok=True)
for i,f in enumerate(fs):
    im=Image.open(f).convert('RGB'); c=Image.new('RGB',(1280,420+BAR),'white'); c.paste(bar,(0,0)); c.paste(im,(0,BAR)); c.save(f'g2/{i:04d}.png')
print(len(fs))
