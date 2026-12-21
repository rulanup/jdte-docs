---
title: 大型温室大棚
entries:
  - large_greenhouse
summary: 用 12 个模板槽并行种植，所有作物共用一个输出仓。
config:
  - common/greenhouse
stats:
  - 3×3×2 结构尺寸
  - "{{LargeGreenhouse.INPUT_SLOTS}} 种植槽"
guide:
  file: large-greenhouse.md
---

大型温室大棚是一次放置成型的 **3×3×2** 机器。界面提供 **{{LargeGreenhouse.INPUT_SLOTS}} 个模板槽**，玻璃舱内只展示 9 株植物。检查每个槽的进度时请打开界面。

## 快速使用

1. 预留完整的 3×3×2 空间并放置温室。
2. 放入最多 {{LargeGreenhouse.INPUT_SLOTS}} 种种子、花朵或树苗。模板可以重复使用，堆叠数量决定并行种植数量。
3. 接入 FE 和配方所需流体（默认时间流体），选择 1-32x 速度。
4. 从底层基座任意面接管道，或在界面中配置自动输出。

## 核心参数

| 项目 | 数值 |
|------|------|
| 速度 | 1-32x。超频或创造升级固定为 64 倍，顶级超频为 640 倍 |
| 基础消耗 | 每次收获 10 FE。流体按植物配方计算 |
| 大型结构加成 | 每条生产线 {{LargeGreenhouse.STRUCTURE_WORK_MULTIPLIER}} 倍生产速度。批量配方流体成本再除以 9 |
| 输出库存 | 基础 16 格。每张容量升级增加 16 格，最多 64 格 |
| 单槽上限 | 无升级 64。1/2/3 张容量升级为 2,048、4,096、8,192。顶级容量升级为 6,400,000 |
| 时运 | 最多 3 张，每张使长期平均产出增加 10% |

小批次配方流体成本最低为 1 mB，因此低速运行时可能无法获得完整的 9 倍流体效率。拆除容量升级不会删除已有的超量堆叠，但数量降到当前上限前不能继续填入。

## 升级

- 支持容量、流体、时运、超频、创造、顶级容量和顶级超频升级。
- 三档精华转化卡共用一个安装名额。用铁砧绑定[合成样板](/items/crafting-pattern.html)即可指定配方。种子转化卡可先将神秘农业种子转为精华。
- 支持 AE 合成读取和两档 AE 输出。温室先合成再向网络输出，暂时凑不齐的原料留在机器中。
- 不支持：范围、过滤、降频、精准。

## 植物与配方

- 内置常用原版作物、树苗、花朵和同类植物。
- 自动发现 Mystical Agriculture、Mystical Agradditions 和 Botany Pots 作物。
- 通用识别带成熟年龄的模组作物，并保留成熟方块掉落表中的副产物。
- 整合包可添加共享的 `jdte:greenhouse` 数据配方。

JEI 会显示模板、基础 FE、配方所需流体和预览产物。点击界面的苗床进度区域也可打开对应分类。

## KubeJS：可配置流体

大型温室使用共享的 `jdte:greenhouse` 配方格式。以下示例让胡萝卜消耗水而不是默认时间流体：

```js
ServerEvents.recipes(event => {
  event.remove({ id: 'jdte:greenhouse/carrot' })
  event.custom({
    type: 'jdte:greenhouse',
    seed: { item: 'minecraft:carrot' },
    outputs: [{ id: 'minecraft:carrot', count: 2 }],
    display_block: 'minecraft:carrots',
    growth_work: 20,
    fluid: 'minecraft:water',
    time_fluid: 100
  }).id('jdte:greenhouse/carrot')
})
```

省略 `fluid` 时使用 `justdirethings:time_fluid_source`。`time_fluid` 仍是每次收获的数量。机器的单个储罐不会混装流体。`/reload` 后旧内容仍可抽出，但只会驱动所需流体仍匹配的配方。

## 自动化与加速

产物先进入内部库存，再于真实服务器 Tick 末合批输出。容器堵塞时生产会受到背压。时间加速器产生的虚拟 Tick 会合并结算，不会重复冲击库存。Botany Pots 等动态收获默认每台温室每个真实 Tick 最多执行 128 次，剩余工作会保留到后续 Tick。

## 放置与拆除

预留 3×3×2 的空间，放置一次即可展开整机。右键机器的任意位置都能打开界面。底层基座的任意一面都能接入种子、配方流体和 FE，也能抽取产物。生存模式拆除任意一格会收回一台保留数据的完整机器。
