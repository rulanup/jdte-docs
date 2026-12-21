"""Render documentation icons from Minecraft item models and the checked-in layer map."""
from functools import cache
from pathlib import Path
from zipfile import ZipFile
from io import BytesIO
import glob
import json
import os
import sys

import numpy as np
from PIL import Image, ImageColor
import yaml

ROOT = Path(__file__).resolve().parents[1]
SITE = yaml.safe_load((ROOT / "content/site.yaml").read_text("utf8"))
SOURCE = Path(os.getenv("JDTE_SRC", SITE["source"]["root"]))
EXTERNAL = SITE["icons"]["sources"]
DIRS = {"jdte": SOURCE / "src/main/resources/assets/jdte",
        "justdirethings": Path(EXTERNAL["justdirethings"])}
SIZE = 96
# The GUI convention places east on the left, north on the right.
VIEW = np.array([[-.70710678, 0, -.70710678], [.35355339, -.8660254, -.35355339],
                 [.61237244, .5, -.61237244]])
EGGS = {"wither_spawn_egg": ("#2b2b2b", "#737373"),
        "ender_dragon_spawn_egg": ("#161616", "#e079fa")}


@cache
def vanilla():
    jars = sorted(glob.glob(EXTERNAL["minecraftJarGlob"]))
    return ZipFile(max(jars, key=os.path.getmtime))


@cache
def addon(ns):
    patterns = {
        "ae2": "org.appliedenergistics/appliedenergistics2/19.2.17/*/appliedenergistics2-19.2.17.jar",
        "mysticalagriculture": "curse.maven/mystical-agriculture-*/8344249/*/*.jar",
        "justdynathings": "curse.maven/just-dyna-things-*/7851999/*/*.jar",
    }
    home = Path(os.getenv("GRADLE_USER_HOME", Path.home()/".gradle"))
    jars = sorted((home/"caches/modules-2/files-2.1").glob(patterns[ns]))
    if not jars:
        raise FileNotFoundError("Missing optional mod asset archive for "+ns)
    return ZipFile(jars[0])


def asset(name, kind, extension):
    ns, value = name.split(":") if ":" in name else ("minecraft", name)
    rel = f"{kind}/{value}.{extension}"
    if ns == "minecraft":
        return vanilla().read("assets/minecraft/" + rel)
    if ns not in DIRS:
        return addon(ns).read("assets/"+ns+"/"+rel)
    return (DIRS[ns] / rel).read_bytes()


@cache
def texture(name):
    image = Image.open(BytesIO(asset(name, "textures", "png"))).convert("RGBA")
    if image.height > image.width:
        image = image.crop((0, 0, image.width, image.width))
    return image


def layers(spec):
    result = []
    for i, layer in enumerate(spec["layers"]):
        _, ns, _, value = layer["texture"].split("/", 3)
        img = texture(ns + ":" + value[:-4])
        if i == 1 and "tint" in spec:
            # Keep the vanilla bucket rim and recolor only the liquid.
            pixels = np.array(img)
            liquid = np.any(pixels != np.asarray(result[0]), axis=2) & (pixels[:, :, 3] > 0)
            shade = pixels[liquid, :3].max(axis=1) / 255
            pixels[liquid, :3] = shade[:, None] * ImageColor.getrgb(spec["tint"])
            img = Image.fromarray(pixels)
        if spec["id"] in EGGS:
            rgb = ImageColor.getrgb(EGGS[spec["id"]][i])
            img = Image.fromarray((np.asarray(img) * np.array([*rgb, 255]) / 255).astype("uint8"))
        result.append(img)
    return result


def flat(images):
    side = max(max(img.size) for img in images)
    canvas = Image.new("RGBA", (side, side))
    for img in images:
        layer = img.copy()
        layer.thumbnail((side, side))
        canvas.alpha_composite(layer, ((side-layer.width)//2, (side-layer.height)//2))
    return canvas


def model_for(item, namespace="jdte"):
    use_item = namespace not in DIRS or (DIRS[namespace] / f"models/item/{item}.json").exists()
    name = namespace + ":" + ("item/" if use_item else "block/") + item
    textures, seen = {}, set()
    while name and name not in seen:
        seen.add(name)
        model = json.loads(asset(name, "models", "json").decode("utf-8-sig"))
        textures = {**model.get("textures", {}), **textures}
        if model.get("elements"):
            return model["elements"], textures
        name = model.get("parent")
    raise ValueError(f"No element geometry for {item}")


def faces(element):
    """Top-left, top-right and bottom-left vertices in the UV coordinate system."""
    x, y, z = element["from"]
    X, Y, Z = element["to"]
    corners = {
        "up": [(x,Y,z),(X,Y,z),(x,Y,Z)],
        "down": [(x,y,Z),(X,y,Z),(x,y,z)],
        "north": [(X,Y,z),(x,Y,z),(X,y,z)],
        "south": [(x,Y,Z),(X,Y,Z),(x,y,Z)],
        "east": [(X,Y,Z),(X,Y,z),(X,y,Z)],
        "west": [(x,Y,z),(x,Y,Z),(x,y,z)],
    }
    rot = element.get("rotation", {})
    for direction, face in element["faces"].items():
        # JDT marks hidden contact surfaces between touching cuboids explicitly.
        if face["texture"] == "#missing":
            continue
        points = np.array(corners[direction], dtype=float)
        if rot.get("angle"):
            i = "xyz".index(rot["axis"])
            axes = [(i+1)%3, (i+2)%3]
            angle = np.deg2rad(rot["angle"])
            c, s = np.cos(angle), np.sin(angle)
            points -= rot["origin"]
            points[:, axes] = points[:, axes] @ np.array([[c,s],[-s,c]])
            if rot.get("rescale"):
                points[:, axes] /= abs(c)
            points += rot["origin"]
        yield points @ VIEW.T, direction, face


def project(elements, textures):
    planes = [plane for element in elements for plane in faces(element)]
    points = np.concatenate([np.vstack((p, p[1]+p[2]-p[0])) for p, _, _ in planes])
    center = (points.min(0) + points.max(0))/2
    scale = min(SIZE * .625/16, (SIZE-4)/max(np.ptp(points[:, :2], axis=0)))
    fragments = []
    for plane, side, face in planes:
        p, q, r = (plane-center)*scale + SIZE/2
        u, v = q-p, r-p
        det = u[0]*v[1]-u[1]*v[0]
        if det < 1e-6:
            continue
        bounds = np.array([p,q,r,q+r-p])
        l, t = np.floor(bounds.min(0)[:2]).astype(int)
        right, bottom = np.ceil(bounds.max(0)[:2]).astype(int)
        y, x = np.mgrid[t:bottom,l:right]
        dx, dy = x+.5-p[0], y+.5-p[1]
        a, b = (dx*v[1]-dy*v[0])/det, (dy*u[0]-dx*u[1])/det
        keep = (a>=0) & (b>=0) & (a<1) & (b<1)
        a, b = a[keep], b[keep]
        depth = p[2]+a*u[2]+b*v[2]
        for _ in range(face.get("rotation", 0)//90):
            a, b = b, 1-a
        name = face["texture"]
        for _ in range(len(textures)+1):
            if not name.startswith("#"):
                break
            name = textures[name[1:]]
        img = texture(name)
        x0,y0,x1,y1 = face.get("uv", (0,0,16,16))
        ix = np.clip(((x0+(x1-x0)*a)*img.width/16).astype(int),0,img.width-1)
        iy = np.clip(((y0+(y1-y0)*b)*img.height/16).astype(int),0,img.height-1)
        colors = np.asarray(img)[iy,ix].astype(float)
        colors[:,:3] *= {"up":1, "east":.73, "north":.9}.get(side,.8)
        opaque = colors[:,3] > 0
        fragments.append(((y[keep]*SIZE+x[keep])[opaque], depth[opaque], colors[opaque]))
    # Depth order is per pixel, so glass can show a lamp, drill or plant behind it.
    pixels, depths, rgba = [np.concatenate(parts) for parts in zip(*fragments)]
    order = np.lexsort((-depths, pixels))
    pixels, rgba = pixels[order], rgba[order]
    out = np.zeros((SIZE*SIZE,4))
    first = np.r_[True, pixels[1:] != pixels[:-1]]
    active = np.flatnonzero(first)
    while len(active):
        ids = pixels[active]
        c = rgba[active]
        weight = (1-out[ids,3])*c[:,3]/255
        out[ids,:3] += weight[:,None]*c[:,:3]
        out[ids,3] += weight
        active = active[(out[ids,3]<1) & (active+1<len(pixels))]+1
        active = active[~first[active]]
    out[:,:3] /= np.maximum(out[:,3:], 1e-8)
    out[:,3] *= 255
    return Image.fromarray(out.reshape(SIZE,SIZE,4).clip(0,255).astype("uint8"))


def fluid_drop(spec):
    """Clip the still texture to a pixel drop so it is distinct from a block or bucket."""
    still = layers(spec)[0].resize((16, 16), Image.Resampling.NEAREST)
    color = np.array(ImageColor.getrgb(spec["tint"]))
    rgb = np.asarray(still)[:, :, :3] * color / 255
    widths = [0, 1, 1, 2, 2, 3, 4, 5, 6, 6, 6, 6, 5, 4, 2, 0]
    y, x = np.indices((16, 16))
    inside = np.abs(x - 7.5) < np.array(widths)[:, None]
    core = inside & np.roll(inside, 1, 0) & np.roll(inside, -1, 0)
    core &= np.roll(inside, 1, 1) & np.roll(inside, -1, 1)
    rgb[~core] = color * .48
    rgb[core & ((x > 10) | (y > 11))] *= .77
    rgb[core & (x < 7)] = rgb[core & (x < 7)] * .7 + 76
    rgb[[7, 8, 9, 10], [6, 5, 5, 5]] = 246
    return Image.fromarray(np.dstack((rgb, inside * 255)).astype("uint8"))


def render(spec):
    item = spec["id"]
    if spec["kind"] == "fluid":
        return fluid_drop(spec)
    if spec["shape"] in ("item", "override"):
        return flat(layers(spec))
    if spec["shape"] == "noncube":
        return project(*model_for(item))
    refs = [layer["texture"].split("/", 3) for layer in spec["layers"]]
    top, *sides = [ns + ":" + ref[:-4] for _,ns,_,ref in refs]
    return cube(top, *sides)


def cube(top, front=None, side=None):
    visible = {"up":top, "north":front or top, "east":side or front or top}
    return project([{"from":[0,0,0], "to":[16,16,16],
                     "faces":{side:{"texture":name} for side,name in visible.items()}}], {})


def material(ref):
    ns, key = ref.split(":")
    if ns in ("ae2","mysticalagriculture","justdynathings"):
        model = json.loads(asset(ns+":item/"+key,"models","json"))
        if "layer0" in model.get("textures",{}):
            return texture(model["textures"]["layer0"])
        return project(*model_for(key,ns))
    if ns == "minecraft":
        overrides = {"clock":"item/clock_00", "compass":"item/compass_16", "chest":"item/chest",
                     "hopper":"item/hopper", "piston":"block/piston_side", "redstone_torch":"block/redstone_torch",
                     "lightning_rod":"block/lightning_rod", "iron_bars":"block/iron_bars", "lodestone":"block/lodestone_side",
                     "cauldron":"item/cauldron", "command_block":"block/command_block_front"}
        if key in {"dispenser", "dropper"}:
            return cube("block/furnace_top", "block/"+key+"_front", "block/furnace_side")
        if key in {"observer", "blast_furnace"}:
            return cube("block/"+key+"_top", "block/"+key+"_front", "block/"+key+"_side")
        if key == "hay_block":
            return cube("block/hay_block_top", "block/hay_block_side")
        if key == "sticky_piston":
            return cube("block/piston_top_sticky", "block/piston_side")
        if key == "grindstone":
            return project(*model_for(key, ns))
        if key == "glass_pane":
            return texture("block/glass")
        if key == "crafting_table":
            return cube("block/crafting_table_top","block/crafting_table_front","block/crafting_table_side")
        if key == "chest":
            return chest()
        for candidate in (overrides.get(key), "item/"+key, "block/"+key):
            if candidate:
                try:
                    return texture(candidate) if candidate.startswith("item/") or key in ("redstone_torch","iron_bars","lightning_rod") else cube(candidate)
                except KeyError:
                    pass
    if ns == "justdirethings":
        folder = DIRS[ns]/"textures"
        if (folder/f"item/{key}.png").exists():
            return texture(ns+":item/"+key)
        if key == "fluid_canister":
            return texture(ns+":item/fluidcanister/fluid_canister")
        if key == "portalgun_v2":
            return project(*model_for("portalgun_v2_0", ns))
        if key.startswith("gooblock_tier"):
            return cube(ns+":block/"+key)
        if key.startswith("upgrade_"):
            return texture(ns+":item/abilityupgrades/"+key[8:])
        if key in {"time_crystal","machinesettingscopier"}:
            return texture(ns+":item/"+("time_crystal_shard" if key=="time_crystal" else "machine_settings_copier"))
        prefix = ns+":block/"+key
        if (folder/f"block/{key}_top.png").exists():
            return cube(prefix+"_top",prefix+"_side")
        if key.endswith("_block"):
            return cube(prefix)
        return project(*model_for(key, ns))
    return None


def chest():
    # Vanilla chests use an entity texture rather than an item sprite.
    faceset = {side: {"texture":"entity/chest/normal", "uv":uv}
               for side,uv in {"up":[3.5,3.5,7,0], "north":[3.5,10.75,7,8.25],
                               "east":[0,10.75,3.5,8.25]}.items()}
    return project([{"from":[1,0,1],"to":[15,14,15],"faces":faceset},
                    {"from":[7,7,0],"to":[9,11,1],"faces":{"north":{"texture":"block/iron_block"}}}], {})


def materials():
    output = ROOT/"assets/materials"
    output.mkdir(parents=True, exist_ok=True)
    names = yaml.safe_load((ROOT/"content/materials.yaml").read_text("utf8"))
    for ref in names:
        image = material(ref)
        if image:
            flat([image]).save(output/(ref.replace(":", "-")+".png"))
        else:
            raise ValueError("Unresolved ingredient " + ref)


def main():
    specs = json.loads((ROOT/"content/generated/icons.json").read_text("utf8"))
    output = ROOT/"assets/icons"
    output.mkdir(parents=True, exist_ok=True)
    ids = sys.argv[1:] or sorted(specs)
    images = {}
    for item in ids:
        try:
            img = render(specs[item])
            if not img.getbbox() or img.width != img.height:
                raise ValueError("empty or non-square image")
            images[item] = img
        except Exception as exc:
            raise RuntimeError(item) from exc
    for item, image in images.items():
        image.save(output/(item+".png"))
    print("Icons:", len(ids))
    if not sys.argv[1:]:
        materials()


if __name__ == "__main__":
    main()
