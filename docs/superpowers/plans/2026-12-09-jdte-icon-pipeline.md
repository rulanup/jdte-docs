# JDTE 文档站：图标管线 实现计划

> **面向 AI 代理的工作者：** 必需子技能：使用 subagent-driven-development（推荐）或 executing-plans 逐任务实现此计划。步骤使用复选框（`- [ ]`）语法来跟踪进度。

**目标：** 把 `content/generated/icons.json` 描述的贴图合成为 64×64 像素图标，写入 `assets/icons/`，并产出 `assets/icons/manifest.json` 供生成器与校验器使用。

**架构：** `tools/build-icons.py` 是唯一入口（argparse），内部三个模块：`tools/icons/geometry.py`（纯数学：等距投影与面贴图映射，无 Pillow 依赖）、`tools/icons/sources.py`（贴图来源解析与动画条裁切）、`tools/icons/render.py`（Pillow 合成）。测试用标准库 `unittest`。

**技术栈：** Python 3.12 + Pillow 12.2.0（用 `load_workspace_dependencies` 报告的 `python` 路径）、`zipfile`（读原版资源 jar）、`unittest`。**不使用 PyYAML**（环境未提供），来源路径一律读计划 1 产出的 `content/generated/icon-sources.json`。

**规格：** `docs/superpowers/specs/2026-12-09-jdte-docs-redesign-design.md` §4.5（图标管线）、§2.6（动画条清单）、§6.3。执行者必须同时读这份规格。

## 全局约束

- 输出尺寸固定 64×64（16 像素槽位 × GUI 缩放 4），RGBA，不做抗锯齿、不做半透明混合插值。
- 采样一律最近邻：输出图的调色板必须是输入贴图调色板的子集。
- 动画条贴图（`height > width`）必须先裁首帧 `crop(0, 0, width, width)`，**裁切是合成与复制的共同前置**；判断必须动态读尺寸，不得读规格里的清单或写死计数。
- 可见面固定为 `up` + 左 `east` + 右 `north`（复刻原版 `models/block/block.json` 的 GUI 变换 `rotation: [30, 225, 0]`、`scale: 0.625`）；机器正面（`orientable` 的 `front`）落在**右**面的 `north`。
- 贴图来源只读，不修改源码仓库与 jar。
- `assets/icons/` 由本脚本独占；全量运行前先清空该目录（校验路径以 `assets\\icons` 结尾再删）。
- 任务 5 是**暂停点**：必须等用户确认样例图标后才能执行任务 6。

## 审查重点（Review Focus）

1. **动画条未裁切**——图标会被压扁或只显示首帧的一部分。测试：任务 1 `crop_strip` 精确断言；任务 6 对 `manifest.json` 中 `strip: true` 的条目用 `--only` 重渲并断言字节一致。
2. **面贴图左右错位或镜像**（正面板跑到左面）——机器外观看错。测试：任务 2 断言 `east` 四边形中心 x < 32、`north` 四边形中心 x > 32；任务 3 用纯色贴图断言 `front` 颜色只出现在右半区。
3. **借用贴图解析失败**（jar 内路径、JDT 源码路径）——5 个借用条目没有图标。测试：任务 1 用 fixture 目录 + fixture jar 断言三种来源都能解析；任务 6 断言 `unresolved` 为空且每个条目都有图标文件。
4. **多层贴图合成顺序错误**——`thunderstorm_upgrade` 只剩底层。测试：任务 3 两层 fixture（底层不透明红、顶层半透明蓝盖住中心）断言中心像素为蓝、四角为红。
5. **被插值糊掉像素风格**——站点 CSS 的 `image-rendering: pixelated` 失效、图标发虚。测试：任务 3 断言输出调色板 ⊆ 输入调色板；任务 6 抽取 5 个已生成图标重复该断言。

---

### 任务 1：贴图来源解析与动画条裁切

**文件：**
- 创建：`tools/icons/__init__.py`（空文件）、`tools/icons/sources.py`
- 创建：`tools/test/fixtures/icons/`（`jdte/textures/…`、`justdirethings/textures/…`、`sample.jar`）
- 测试：`tools/test/test_icon_sources.py`

**接口（供后续任务使用）：**
```python
# tools/icons/sources.py
from PIL import Image

def load_sources(path: str) -> dict:
    """读 content/generated/icon-sources.json，返回 {jdte, justdirethings, minecraftJar, missing}；文件缺失或缺键时抛错并指出键名。"""

def resolve_texture_bytes(rel: str, sources: dict) -> bytes:
    """rel 形如 'assets/<ns>/textures/<path>.png'。ns=jdte / justdirethings 读对应根目录；ns=minecraft 从 jar 的
    'assets/minecraft/textures/<path>.png' 条目读。来源为 None 或文件/条目不存在时抛错，消息含 rel 与来源键名。"""

def open_texture(rel: str, sources: dict) -> Image.Image:
    """resolve_texture_bytes → RGBA Image。"""

def crop_strip(img: Image.Image) -> tuple[Image.Image, bool]:
    """height > width 时返回 (img.crop((0, 0, width, width)), True)，否则返回 (img, False)。"""

def load_layers(spec: dict, sources: dict) -> list[tuple[Image.Image, str]]:
    """按 spec['layers'] 顺序返回 [(裁切后的 RGBA 贴图, rel 路径), ...]；spec['unresolved'] 非空时抛错。"""
```

- [ ] **步骤 1：编写失败的测试**

fixture 用 `setUpClass` 现场生成（不提交二进制）：`tools/test/fixtures/icons/jdte/textures/block/cube_top.png`（16×16 纯红）、`…/cube_strip.png`（16×160，**首帧 16×16 纯绿、其余帧纯蓝**）、`…/justdirethings/textures/item/abilityupgrades/potionarrow.png`（16×16 纯黄）、以及一个 `sample.jar`（用 `zipfile` 写入条目 `assets/minecraft/textures/item/paper.png`，16×16 纯白）。测试自建临时 `icon-sources.json` 指向这些路径。

```python
# tools/test/test_icon_sources.py
import io, json, os, tempfile, unittest, zipfile
from PIL import Image
from tools.icons.sources import load_sources, resolve_texture_bytes, open_texture, crop_strip, load_layers

FIX = os.path.join(os.path.dirname(__file__), 'fixtures', 'icons')

def solid(color, size=(16, 16)):
    return Image.new('RGBA', size, color)

class SourcesTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        os.makedirs(os.path.join(FIX, 'jdte', 'textures', 'block'), exist_ok=True)
        os.makedirs(os.path.join(FIX, 'justdirethings', 'textures', 'item', 'abilityupgrades'), exist_ok=True)
        solid((255, 0, 0, 255)).save(os.path.join(FIX, 'jdte', 'textures', 'block', 'cube_top.png'))
        strip = Image.new('RGBA', (16, 160), (0, 0, 255, 255))
        strip.paste((0, 255, 0, 255), (0, 0, 16, 16))
        strip.save(os.path.join(FIX, 'jdte', 'textures', 'block', 'cube_strip.png'))
        solid((255, 255, 0, 255)).save(os.path.join(FIX, 'justdirethings', 'textures', 'item', 'abilityupgrades', 'potionarrow.png'))
        cls.jar = os.path.join(FIX, 'sample.jar')
        buf = io.BytesIO()
        solid((255, 255, 255, 255)).save(buf, format='PNG')
        with zipfile.ZipFile(cls.jar, 'w') as z:
            z.writestr('assets/minecraft/textures/item/paper.png', buf.getvalue())
        cls.tmp = tempfile.mkdtemp()
        cls.cfg = os.path.join(cls.tmp, 'icon-sources.json')
        json.dump({
            'jdte': os.path.join(FIX, 'jdte'),
            'justdirethings': os.path.join(FIX, 'justdirethings'),
            'minecraftJar': cls.jar,
            'missing': [],
        }, open(cls.cfg, 'w'))

    def test_load_sources_返回四个键(self):
        s = load_sources(self.cfg)
        self.assertEqual(set(s), {'jdte', 'justdirethings', 'minecraftJar', 'missing'})

    def test_load_sources_缺键时报出键名(self):
        bad = os.path.join(self.tmp, 'bad.json')
        json.dump({'jdte': 'x'}, open(bad, 'w'))
        with self.assertRaises(KeyError) as ctx:
            load_sources(bad)
        self.assertIn('justdirethings', str(ctx.exception))

    def test_三种来源都能解析(self):
        s = load_sources(self.cfg)
        self.assertEqual(open_texture('assets/jdte/textures/block/cube_top.png', s).getpixel((0, 0)), (255, 0, 0, 255))
        self.assertEqual(open_texture('assets/justdirethings/textures/item/abilityupgrades/potionarrow.png', s).getpixel((0, 0)), (255, 255, 0, 255))
        self.assertEqual(open_texture('assets/minecraft/textures/item/paper.png', s).getpixel((0, 0)), (255, 255, 255, 255))

    def test_来源缺失时报错含路径与键名(self):
        s = load_sources(self.cfg)
        s['justdirethings'] = None
        with self.assertRaises(FileNotFoundError) as ctx:
            resolve_texture_bytes('assets/justdirethings/textures/item/abilityupgrades/potionarrow.png', s)
        self.assertIn('justdirethings', str(ctx.exception))
        self.assertIn('potionarrow', str(ctx.exception))

    def test_jar_条目不存在时报错(self):
        s = load_sources(self.cfg)
        with self.assertRaises(KeyError):
            resolve_texture_bytes('assets/minecraft/textures/item/nope.png', s)

    def test_crop_strip_裁首帧并标记(self):
        img = open_texture('assets/jdte/textures/block/cube_strip.png', load_sources(self.cfg))
        out, is_strip = crop_strip(img)
        self.assertTrue(is_strip)
        self.assertEqual(out.size, (16, 16))
        self.assertEqual(out.getpixel((0, 0)), (0, 255, 0, 255))
        self.assertEqual(out.getpixel((15, 15)), (0, 255, 0, 255))

    def test_crop_strip_对非条带原样返回(self):
        img = open_texture('assets/jdte/textures/block/cube_top.png', load_sources(self.cfg))
        out, is_strip = crop_strip(img)
        self.assertFalse(is_strip)
        self.assertEqual(out.size, (16, 16))

    def test_load_layers_按顺序裁切(self):
        s = load_sources(self.cfg)
        spec = {'layers': [
            {'texture': 'assets/jdte/textures/block/cube_strip.png', 'strip': True, 'frame': [16, 16]},
            {'texture': 'assets/jdte/textures/block/cube_top.png', 'strip': False, 'frame': None},
        ], 'unresolved': None}
        layers = load_layers(spec, s)
        self.assertEqual([l[0].size for l in layers], [(16, 16), (16, 16)])
        self.assertEqual(layers[0][0].getpixel((0, 0)), (0, 255, 0, 255))
        self.assertEqual(layers[1][0].getpixel((0, 0)), (255, 0, 0, 255))

    def test_unresolved_条目抛错(self):
        with self.assertRaises(ValueError):
            load_layers({'layers': [], 'unresolved': 'model not found'}, load_sources(self.cfg))
```

- [ ] **步骤 2：运行测试验证失败**

运行（`PY` 为 `load_workspace_dependencies` 报告的 python 绝对路径）：`& $PY -m unittest tools.test.test_icon_sources -v`
预期：FAIL，报错 `ModuleNotFoundError: No module named 'tools.icons.sources'`

- [ ] **步骤 3：实现 `tools/icons/sources.py`**

按上方接口实现。`crop_strip` 的判断只看 `img.height > img.width`，与 `spec['layers'][i]['strip']` 无关（后者仅用于 manifest 记录）。`load_layers` 对每层调用 `crop_strip` 后统一转 `RGBA`。仓库根需在 `sys.path` 上，入口脚本负责（见任务 4）。

- [ ] **步骤 4：运行测试验证通过**

运行：`& $PY -m unittest tools.test.test_icon_sources -v`
预期：PASS（9 个测试全绿）

- [ ] **步骤 5：Commit**

```bash
git add tools/icons/__init__.py tools/icons/sources.py tools/test/test_icon_sources.py tools/test/fixtures/icons
git commit -m "feat: 图标贴图来源解析与动画条裁切"
```

---

### 任务 2：等距投影几何

**文件：**
- 创建：`tools/icons/geometry.py`
- 测试：`tools/test/test_icon_geometry.py`

**接口（供后续任务使用）：**
```python
# tools/icons/geometry.py
CANVAS = 64          # 输出边长（16 槽位 × GUI 缩放 4）
GUI_SCALE = 4
BLOCK_PX = 40.0      # 一个方块棱长在输出画布上的像素数 = 16 × 0.625 × GUI_SCALE
CENTER = 32.0
ROT_Y_DEG = 225.0
ROT_X_DEG = 30.0
VISIBLE_FACES = ('up', 'east', 'north')

def project(x: float, y: float, z: float) -> tuple[float, float]:
    """模型坐标 (0..1)³ → 输出像素坐标。变换链：以 (0.5,0.5,0.5) 为中心 → 绕 Y 轴 225° → 绕 X 轴 30° →
    正交投影 → 乘 BLOCK_PX → 以 CENTER 为原点、y 轴向下翻转。"""

def face_model_point(face: str, u: float, v: float) -> tuple[float, float, float]:
    """贴图坐标 (u 向右, v 向下, 均 0..1) → 模型坐标。
    up:    (u, 1, v)
    north: (1 - u, 1 - v, 0)
    east:  (1, 1 - v, 1 - u)"""

def face_quad(face: str) -> list[tuple[float, float]]:
    """按 (u,v) = (0,0) → (1,0) → (1,1) → (0,1) 顺序返回该面四个角的输出像素坐标。"""

def quad_center(quad) -> tuple[float, float]:
    """四个角点的平均值。"""
```

- [ ] **步骤 1：编写失败的测试**

```python
# tools/test/test_icon_geometry.py
import unittest
from tools.icons.geometry import CANVAS, BLOCK_PX, VISIBLE_FACES, project, face_model_point, face_quad, quad_center

def close(a, b, tol=0.05):
    return abs(a - b) <= tol

class GeometryTest(unittest.TestCase):
    def test_常量取值(self):
        self.assertEqual(CANVAS, 64)
        self.assertEqual(BLOCK_PX, 40.0)
        self.assertEqual(VISIBLE_FACES, ('up', 'east', 'north'))

    def test_投影角点钉死变换链(self):
        # 这四个点是轮廓的上下左右极值，钉死「先绕 Y 225° 再绕 X 30°、scale 0.625、GUI 缩放 4」
        self.assertTrue(close(*project(0, 1, 0), (60.28, 14.68)))
        self.assertTrue(close(*project(1, 0, 1), (3.72, 49.32)))
        self.assertTrue(close(*project(0, 1, 1), (32.00, 0.54)))
        self.assertTrue(close(*project(1, 0, 0), (32.00, 63.46)))

    def test_轮廓完全落在画布内(self):
        corners = [project(x, y, z) for x in (0, 1) for y in (0, 1) for z in (0, 1)]
        self.assertTrue(all(0 <= px <= CANVAS and 0 <= py <= CANVAS for px, py in corners))

    def test_east_在左_north_在右(self):
        self.assertLess(quad_center(face_quad('east'))[0], 32.0)
        self.assertGreater(quad_center(face_quad('north'))[0], 32.0)

    def test_up_面中心在上方(self):
        self.assertLess(quad_center(face_quad('up'))[1], 32.0)

    def test_面贴图映射不镜像(self):
        # up 面：贴图左上角 (u=0,v=0) 对应模型西北上角 (0,1,0)
        self.assertEqual(face_model_point('up', 0, 0), (0.0, 1.0, 0.0))
        self.assertEqual(face_model_point('up', 1, 1), (1.0, 1.0, 1.0))
        # north 面：贴图左上角对应模型东北上角 (1,1,0)，u 增大向西
        self.assertEqual(face_model_point('north', 0, 0), (1.0, 1.0, 0.0))
        self.assertEqual(face_model_point('north', 1, 0), (0.0, 1.0, 0.0))
        # east 面：贴图左上角对应模型东南上角 (1,1,1)，u 增大向北
        self.assertEqual(face_model_point('east', 0, 0), (1.0, 1.0, 1.0))
        self.assertEqual(face_model_point('east', 1, 0), (1.0, 1.0, 0.0))

    def test_面四边形四角与映射一致(self):
        for face in VISIBLE_FACES:
            quad = face_quad(face)
            self.assertEqual(len(quad), 4)
            for (u, v), pt in zip(((0, 0), (1, 0), (1, 1), (0, 1)), quad):
                self.assertTrue(close(pt[0], project(*face_model_point(face, u, v))[0]))
                self.assertTrue(close(pt[1], project(*face_model_point(face, u, v))[1]))
```

- [ ] **步骤 2：运行测试验证失败**

运行：`& $PY -m unittest tools.test.test_icon_geometry -v`
预期：FAIL，报错 `ModuleNotFoundError: No module named 'tools.icons.geometry'`

- [ ] **步骤 3：实现 `tools/icons/geometry.py`**

实现公式（照抄，不要自由发挥）：

```
dx, dy, dz = x - 0.5, y - 0.5, z - 0.5
# 绕 Y 轴 225°
x1 = dx * cos(225°) + dz * sin(225°)
z1 = -dx * sin(225°) + dz * cos(225°)
y1 = dy
# 绕 X 轴 30°
y2 = y1 * cos(30°) - z1 * sin(30°)
z2 = y1 * sin(30°) + z1 * cos(30°)
# 正交投影 + 缩放 + 居中（y 向下翻转）
px = CENTER + BLOCK_PX * x1
py = CENTER - BLOCK_PX * y2
```

`z2` 不参与投影（正交视图），但保留变量以便调试。`face_model_point` 严格按接口注释的三行公式实现。

- [ ] **步骤 4：运行测试验证通过**

运行：`& $PY -m unittest tools.test.test_icon_geometry -v`
预期：PASS（7 个测试全绿）。若角点断言失败，**不要改期望值**，回去核对变换顺序（必须先 Y 后 X）。

- [ ] **步骤 5：Commit**

```bash
git add tools/icons/geometry.py tools/test/test_icon_geometry.py
git commit -m "feat: 等距投影几何"
```

---

### 任务 3：图标合成

**文件：**
- 创建：`tools/icons/render.py`
- 测试：`tools/test/test_icon_render.py`

**接口（供后续任务使用）：**
```python
# tools/icons/render.py
from PIL import Image

def render_flat(texture: Image.Image) -> Image.Image:
    """16×16 RGBA → 64×64，最近邻放大 4 倍。"""

def render_cube(faces: dict) -> Image.Image:
    """faces = {'up': Image, 'east': Image, 'north': Image}（均 16×16 RGBA）→ 64×64 RGBA。
    逐像素：按 VISIBLE_FACES 顺序做「点是否落在该面投影四边形内」判定（点在边界上归入先判定的面），
    命中后用该面的逆仿射求 (u,v)，最近邻取样（不插值），写入该像素。"""

def render_icon(shape: str, layers: list) -> Image.Image:
    """按 shape 分派：
    - 'item' / 'noncube' → 把所有 layers 自下而上 alpha_composite 成一张 16×16 后 render_flat
    - 'cube_column' → up=layers[0]（end），east=layers[1]（side），north=layers[1]
    - 'orientable'  → up=layers[0]（top），north=layers[1]（front），east=layers[2]（side）
    - 'cube'        → up=layers[0]（top），east=layers[1]（side），north=layers[1]
    其它 shape 抛 ValueError。"""

def palette_of(img: Image.Image) -> set:
    """返回图片中出现过的全部 RGBA 像素值集合。"""
```

- [ ] **步骤 1：编写失败的测试**

```python
# tools/test/test_icon_render.py
import unittest
from PIL import Image
from tools.icons.geometry import face_quad, quad_center, project, face_model_point
from tools.icons.render import render_flat, render_cube, render_icon, palette_of

RED = (255, 0, 0, 255); GREEN = (0, 255, 0, 255); BLUE = (0, 0, 255, 255); CLEAR = (0, 0, 0, 0)

def solid(c):
    return Image.new('RGBA', (16, 16), c)

class RenderTest(unittest.TestCase):
    def test_render_flat_放大四倍且不插值(self):
        tex = solid(RED); tex.putpixel((0, 0), GREEN)
        out = render_flat(tex)
        self.assertEqual(out.size, (64, 64))
        self.assertEqual(out.getpixel((0, 0)), GREEN)
        self.assertEqual(out.getpixel((3, 3)), GREEN)
        self.assertEqual(out.getpixel((4, 4)), RED)
        self.assertTrue(palette_of(out) <= palette_of(tex))

    def test_cube_三个面颜色落在正确位置(self):
        out = render_cube({'up': solid(RED), 'east': solid(GREEN), 'north': solid(BLUE)})
        self.assertEqual(out.size, (64, 64))
        ux, uy = quad_center(face_quad('up'))
        ex, ey = quad_center(face_quad('east'))
        nx, ny = quad_center(face_quad('north'))
        self.assertEqual(out.getpixel((int(ux), int(uy))), RED)
        self.assertEqual(out.getpixel((int(ex), int(ey))), GREEN)
        self.assertEqual(out.getpixel((int(nx), int(ny))), BLUE)

    def test_cube_轮廓外保持透明(self):
        out = render_cube({'up': solid(RED), 'east': solid(GREEN), 'north': solid(BLUE)})
        self.assertEqual(out.getpixel((0, 0)), CLEAR)
        self.assertEqual(out.getpixel((63, 0)), CLEAR)
        self.assertEqual(out.getpixel((0, 63)), CLEAR)
        self.assertEqual(out.getpixel((63, 63)), CLEAR)

    def test_cube_无插值(self):
        faces = {'up': solid(RED), 'east': solid(GREEN), 'north': solid(BLUE)}
        out = render_cube(faces)
        self.assertTrue(palette_of(out) <= {RED, GREEN, BLUE, CLEAR})

    def test_cube_确定性(self):
        faces = {'up': solid(RED), 'east': solid(GREEN), 'north': solid(BLUE)}
        self.assertEqual(render_cube(faces).tobytes(), render_cube(faces).tobytes())

    def test_orientable_正面板在右面(self):
        top, front, side = solid(RED), solid(BLUE), solid(GREEN)
        out = render_icon('orientable', [top, front, side])
        self.assertEqual(out.getpixel(tuple(int(v) for v in quad_center(face_quad('north')))), BLUE)
        self.assertEqual(out.getpixel(tuple(int(v) for v in quad_center(face_quad('east')))), GREEN)
        self.assertEqual(out.getpixel(tuple(int(v) for v in quad_center(face_quad('up')))), RED)

    def test_cube_column_端面在上侧面在两侧(self):
        out = render_icon('cube_column', [solid(RED), solid(GREEN)])
        self.assertEqual(out.getpixel(tuple(int(v) for v in quad_center(face_quad('up')))), RED)
        self.assertEqual(out.getpixel(tuple(int(v) for v in quad_center(face_quad('east')))), GREEN)
        self.assertEqual(out.getpixel(tuple(int(v) for v in quad_center(face_quad('north')))), GREEN)

    def test_多层_item_按顺序合成(self):
        bottom = solid(RED)
        top = Image.new('RGBA', (16, 16), CLEAR)
        top.paste((0, 0, 255, 128), (4, 4, 12, 12))
        out = render_icon('item', [bottom, top])
        self.assertEqual(out.getpixel((0, 0)), RED)
        self.assertEqual(out.getpixel((63, 63)), RED)
        centre = out.getpixel((32, 32))
        self.assertEqual(centre[3], 255)          # 合成后不透明
        self.assertGreater(centre[2], 100)        # 蓝来自顶层（半透明混合后约 128）
        self.assertGreater(centre[0], 100)        # 红来自底层（约 127）
        self.assertLess(centre[0], 200)           # 顶层盖住了一部分红

    def test_未知_shape_抛错(self):
        with self.assertRaises(ValueError):
            render_icon('mystery', [solid(RED)])
```

- [ ] **步骤 2：运行测试验证失败**

运行：`& $PY -m unittest tools.test.test_icon_render -v`
预期：FAIL，报错 `ModuleNotFoundError: No module named 'tools.icons.render'`

- [ ] **步骤 3：实现 `tools/icons/render.py`**

`render_cube` 算法（不要用 `Image.transform` 的仿射采样，避免面与面之间出现透明缝）：
1. 新建 64×64 全透明 RGBA 画布，逐像素取像素中心 `(px + 0.5, py + 0.5)`。
2. 对 `VISIBLE_FACES` 里的每个面，用 `face_quad` 的四个角点做凸四边形包含判定（叉积符号一致即在内部，含边界）。
3. 命中后，由 `face_model_point` 的线性关系直接反解 `(u, v)`：把面四边形的 `(0,0)`、`(1,0)`、`(0,1)` 三个角点记为 `P0`、`Pu`、`Pv`，则 `(u, v) = 解 2×2 线性方程组`（用 `numpy.linalg.solve` 或手写克拉默法则），再 `tex_x = min(15, int(u * 16))`、`tex_y = min(15, int(v * 16))` 取样。
4. 三个面都不命中则该像素保持透明。
5. `render_flat` 用 `texture.resize((64, 64), Image.NEAREST)`。
6. `render_icon` 的 `item` / `noncube` 分支先把多层 `alpha_composite` 到一张 16×16 透明底上，再 `render_flat`。

- [ ] **步骤 4：运行测试验证通过**

运行：`& $PY -m unittest tools.test.test_icon_render -v`
预期：PASS（9 个测试全绿）

- [ ] **步骤 5：Commit**

```bash
git add tools/icons/render.py tools/test/test_icon_render.py
git commit -m "feat: 图标合成（等距立方体与平面贴图）"
```

---

### 任务 4：构建入口

**文件：**
- 创建：`tools/build-icons.py`
- 测试：`tools/test/test_build_icons_cli.py`

**接口（供后续任务使用）：**
```
python tools/build-icons.py                # 全量：读 icons.json + icon-sources.json，清空 assets/icons 后重写全部图标与 manifest.json
python tools/build-icons.py --only a,b     # 只重渲指定条目（不清空目录，只覆盖对应文件并更新 manifest 条目）
python tools/build-icons.py --sample 5     # 写 assets/icons/samples/<id>.png（每种 shape 取第一个，共 N 个），不动正式目录
python tools/build-icons.py --check        # 只校验：每个条目有图标、尺寸 64×64、manifest 与文件一致；不写盘
```

`manifest.json` 结构：`{ "<id>": { "file": "assets/icons/<id>.png", "size": [64, 64], "shape": "<shape>", "strip": <bool>, "sources": ["<rel>", ...] } }`

- [ ] **步骤 1：编写失败的测试**

```python
# tools/test/test_build_icons_cli.py
import json, os, subprocess, sys, tempfile, unittest
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

class CliTest(unittest.TestCase):
    def test_帮助信息列出四个参数(self):
        r = subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'build-icons.py'), '--help'],
                           capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(r.returncode, 0)
        for flag in ('--only', '--sample', '--check'):
            self.assertIn(flag, r.stdout)

    def test_源码缺失时以退出码1报错并提示JDTE_SRC(self):
        env = dict(os.environ, JDTE_SRC=os.path.join(tempfile.gettempdir(), 'jdte-nope-' + str(os.getpid())))
        r = subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'build-icons.py'), '--check'],
                           capture_output=True, text=True, cwd=ROOT, env=env)
        self.assertEqual(r.returncode, 1)
        self.assertIn('JDTE_SRC', r.stderr + r.stdout)
```

- [ ] **步骤 2：运行测试验证失败**

运行：`& $PY -m unittest tools.test.test_build_icons_cli -v`
预期：FAIL（`--help` 调用不存在的脚本，returncode 非 0）

- [ ] **步骤 3：实现 `tools/build-icons.py`**

要点：
- **校验顺序固定**：先确定源码根（环境变量 `JDTE_SRC` 优先，否则读 `content/generated/icon-sources.json` 的 `jdte` 键），目录不存在 → 打印含 `JDTE_SRC` 的错误并 `sys.exit(1)`；**然后**才读 `icons.json` 与 `icon-sources.json`，缺失 → 提示先运行 `node tools/extract.mjs` 并 `sys.exit(1)`。
- `render_icon` 只接收贴图对象：`[img for img, _ in load_layers(spec, sources)]`；`manifest` 的 `strip` 取 `any(layer['strip'] for layer in spec['layers'])`。
- 开头把仓库根加入 `sys.path`（`sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))`），使 `from tools.icons...` 可用。
- 读 `content/generated/icons.json`（`Record<id, IconSpec>`）与 `content/generated/icon-sources.json`；任一缺失 → 打印「先运行 `node tools/extract.mjs`」并 `sys.exit(1)`。
- 源码根校验：`JDTE_SRC` 环境变量优先，否则读 `icon-sources.json` 的 `jdte` 键；目录不存在 → 报错信息含 `JDTE_SRC` 并 `sys.exit(1)`。
- `unresolved` 非空的条目跳过并**汇总打印**，退出码仍为 0（任务 6 断言其为空）。
- 全量模式先校验 `os.path.abspath(out_dir).endswith(os.path.join('assets', 'icons'))` 再清空，然后写 PNG 与 `manifest.json`（键按 id 字典序、2 空格、末尾换行）。
- `--check` 模式逐条校验并统计，失败时 `sys.exit(1)`。

- [ ] **步骤 4：运行测试验证通过**

运行：`& $PY -m unittest tools.test.test_build_icons_cli -v`
预期：PASS（2 个测试全绿）

- [ ] **步骤 5：Commit**

```bash
git add tools/build-icons.py tools/test/test_build_icons_cli.py
git commit -m "feat: 图标构建入口"
```

---

### 任务 5：样例图标与用户确认（暂停点）

**文件：**
- 创建：`assets/icons/samples/*.png`（临时产物，确认后删除）

- [ ] **步骤 1：生成样例**

运行：`& $PY tools/build-icons.py --sample 5`
预期：`assets/icons/samples/` 下出现 5 个 PNG，覆盖 `icons.json` 中出现的每种 `shape`（种类不足 5 种时按 id 顺序补足），并打印每个样例的 id、shape、来源贴图路径。

- [ ] **步骤 2：把样例路径报给用户并等待确认**

用 `read_image` 逐张查看这 5 张图标，在回复里给出每张的 id / shape / 贴图来源，并**明确请用户确认**：正面板是否在右面、顶面与侧面贴图是否正确、像素是否清晰无插值、动画条条目是否显示首帧。

⏸ **暂停：等待用户回复「确认」或提出修改意见后再继续。** 用户提出修改时，回到任务 2 或任务 3 修正（按 `systematic-debugging` 流程先复现再改），重新生成样例并再次暂停。

- [ ] **步骤 3：确认后清理样例目录**

```bash
git status --porcelain assets/icons/samples
```
确认只有样例文件后删除 `assets/icons/samples/`（该目录不进版本库）。

---

### 任务 6：全量生成、校验与提交

**文件：**
- 创建：`assets/icons/*.png`、`assets/icons/manifest.json`
- 测试：`tools/test/test_icons_manifest.py`

- [ ] **步骤 1：编写失败的测试**

```python
# tools/test/test_icons_manifest.py
import json, os, unittest
from PIL import Image
from tools.icons.render import palette_of

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MANIFEST = os.path.join(ROOT, 'assets', 'icons', 'manifest.json')
ICONS = os.path.join(ROOT, 'content', 'generated', 'icons.json')
NAMES = os.path.join(ROOT, 'content', 'generated', 'names.json')

class ManifestTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.manifest = json.load(open(MANIFEST, encoding='utf-8')) if os.path.exists(MANIFEST) else None
        cls.icons = json.load(open(ICONS, encoding='utf-8')) if os.path.exists(ICONS) else None
        cls.names = json.load(open(NAMES, encoding='utf-8')) if os.path.exists(NAMES) else None

    def test_前置数据存在(self):
        self.assertIsNotNone(self.manifest, '先运行 python tools/build-icons.py')
        self.assertIsNotNone(self.icons)
        self.assertIsNotNone(self.names)

    def test_每个条目都有图标且无未解析项(self):
        ids = set(self.names['entries'])
        self.assertEqual(set(self.manifest), ids)
        self.assertEqual([i for i, s in self.icons.items() if s.get('unresolved')], [])

    def test_图标尺寸与文件一致(self):
        for i, m in self.manifest.items():
            path = os.path.join(ROOT, m['file'])
            self.assertTrue(os.path.exists(path), i)
            with Image.open(path) as im:
                self.assertEqual(im.size, (64, 64), i)
                self.assertEqual(im.mode, 'RGBA', i)
            self.assertEqual(m['size'], [64, 64])

    def test_条带条目被记录(self):
        strips = [i for i, s in self.icons.items() if any(l['strip'] for l in s['layers'])]
        for i in strips:
            self.assertTrue(self.manifest[i]['strip'], i)

    def test_抽样图标无插值(self):
        import random
        from tools.icons.sources import load_sources, open_texture, crop_strip
        sources = load_sources(os.path.join(ROOT, 'content', 'generated', 'icon-sources.json'))
        random.seed(20261209)
        for i in random.sample(sorted(self.manifest), 5):
            allowed = {(0, 0, 0, 0)}
            for layer in self.icons[i]['layers']:
                tex, _ = crop_strip(open_texture(layer['texture'], sources))
                allowed |= palette_of(tex)
            with Image.open(os.path.join(ROOT, self.manifest[i]['file'])) as im:
                out_palette = palette_of(im.convert('RGBA'))
            self.assertTrue(out_palette <= allowed, i)
```

- [ ] **步骤 2：运行测试验证失败**

运行：`& $PY -m unittest tools.test.test_icons_manifest -v`
预期：FAIL，`test_前置数据存在` 报「先运行 python tools/build-icons.py」

- [ ] **步骤 3：全量生成**

运行：`& $PY tools/build-icons.py`
预期：`assets/icons/` 下每个条目一个 PNG + `manifest.json`；打印的 `unresolved` 汇总为空。若非空，按 `systematic-debugging` 定位（先看 `content/generated/icons.json` 里该条目的 `unresolved` 原因），修好后重跑。

- [ ] **步骤 4：运行校验与全部 Python 测试**

运行：`& $PY tools/build-icons.py --check` 然后 `& $PY -m unittest discover -s tools/test -p "test_*.py" -v`
预期：`--check` 退出码 0；全部测试 PASS

- [ ] **步骤 5：确认可复现**

运行：`& $PY tools/build-icons.py` 后 `git status --porcelain assets/icons`
预期：重跑不产生差异（`manifest.json` 与全部 PNG 字节一致）

- [ ] **步骤 6：Commit**

```bash
git add assets/icons tools/test/test_icons_manifest.py
git commit -m "feat: 生成全部条目图标"
```
