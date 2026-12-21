"""Assemble an isometric demonstration factory from the rendered JDTE catalogue."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageOps

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / 'assets'
scene = Image.new('RGBA', (1040, 920))


def tile(dark, light, rim, height=34):
    top = [(84,0),(168,42),(84,84),(0,42)]
    block = Image.new("RGBA",(169,85+height))
    draw = ImageDraw.Draw(block)
    for d in range(height,0,-1):
        draw.line([(0,42+d),(84,84+d)],fill=dark,width=2)
        draw.line([(84,84+d),(168,42+d)],fill=rim,width=2)
    draw.polygon(top,fill=light,outline=rim)
    draw.line([(0,42),(84,84),(168,42)],fill="#e1f6ff",width=2)
    return block


def put(img, i, j, h=0):
    x, y = 520+84*(i-j), 430+42*(i+j)-h
    scene.alpha_composite(img,(round(x-img.width/2),round(y-42)))


def machine(key, i, j, h, size):
    sprite = Image.open(ASSETS/'icons'/(key+'.png')).convert("RGBA")
    sprite = sprite.crop(sprite.getbbox())
    sprite = sprite.resize((size,round(sprite.height*size/sprite.width)),Image.Resampling.NEAREST)
    x, y = 520+84*(i-j), 430+42*(i+j)-h
    scene.alpha_composite(sprite,(round(x-size/2),round(y+size*.25-sprite.height)))


def main():
    base = tile('#213c56','#436785','#34536c',65)
    cap = tile('#6796ad','#e3f2fa','#95baca',28)
    stripe = tile('#0d8ab6','#8ceeff','#52d5ee',12)
    steel = tile('#153450','#3a6179','#245375',16)
    tiles = [(i,j) for i in range(-2,3) for j in range(-2,3) if (i,j) not in {(-2,2),(2,-2),(2,2)}]
    for z, part in [(-64,base),(-52,stripe),(-24,steel),(0,cap)]:
        for i,j in sorted(tiles,key=sum):
            put(part,i,j,z)
    for i,j in [(-1,-1),(0,-1),(-1,0),(0,0)]:
        for h,part in [(9,steel),(20,stripe),(36,steel)]:
            put(part,i,j,h)
    machine("time_freezer",1.45,-1.6,0,175)
    machine("charged_lightning_rod",1.45,-1.6,151,158)
    machine("advanced_bio_crusher",-1.65,1.25,0,186)
    machine("large_mineral_extractor",-.49,-.49,37,354)
    machine("advanced_fluid_mixer",1.6,-.02,0,154)
    machine("large_greenhouse",.92,1.29,0,286)
    # Detached modules around the main platform.
    machine("advanced_gel_generator",-3.18,1.85,4,96)
    machine("creative_energy_cell",2.74,-2.36,117,102)
    machine("advanced_item_collector",3.39,-1.4,-97,108)
    machine("advanced_time_accelerator",-2.95,.32,118,73)
    b = scene.getbbox()
    ImageOps.expand(scene.crop(b),border=3).save(ASSETS/'factory.png', optimize=True)


if __name__ == '__main__':
    main()
