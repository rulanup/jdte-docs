把下面的示例放在实例的 `kubejs/server_scripts/` 目录中，保存为 `.js` 文件。修改脚本后执行 `/reload`，留意服务端日志里的配方错误。修改 `config/jdte/jdte.toml` 后重启游戏和服务器。

## 选择修改方式

| 目标 | 操作 |
|---|---|
| 关闭特定方块或配方 | 在[内容配置](/config.html#common-content)中编辑 `disabledBlocks` 或 `disabledRecipes`。省略命名空间时使用 `jdte` |
| 关闭动态 JEI 配方 | 将对应机器的 `recipeGenerationEnabled` 设为 `false` |
| 替换静态配方 | 先按 ID 移除旧配方，再用同一 ID 注册 |
| 增加新配方 | 用整合包自己的命名空间，例如 `my_pack` |

[温室](/config.html#common-greenhouse)、[战利品制造机](/config.html#common-lootFabricator)和[生物工厂](/config.html#common-bioFactory)会在运行时生成部分 JEI 条目。关闭动态生成会保留数据包和脚本提供的静态配方。

## 修改晦潮凝胶的成功率

下面将[创造升级](/upgrades/creative-upgrade.html)的成功率从 1% 提到 2%，保留[创造能量单元](/logistics/creative-energy-cell.html)的 0.1%。`one_in` 是正整数分母，成功率等于 1 除以该值。`tier: 4` 指晦潮凝胶，`ticks: 720` 约为 36 秒。

```js
ServerEvents.recipes(event => {
  const upgrade = 'jdte:gel_catalysis/creative_upgrade'
  const cell = 'jdte:gel_catalysis/creative_energy_cell'
  event.remove({ id: upgrade })
  event.remove({ id: cell })
  event.custom({
    type: 'jdte:gel_catalysis',
    input: 'jdte:extended_time_accelerator',
    item_output: 'jdte:creative_upgrade',
    one_in: 50, tier: 4, ticks: 720
  }).id(upgrade)
  event.custom({
    type: 'jdte:gel_catalysis',
    input: 'jdte:advanced_energy_transmitter',
    output: 'jdte:creative_energy_cell',
    one_in: 1000, tier: 4, ticks: 720
  }).id(cell)
})
```

`item_output` 表示掉落物品，`output` 表示原位生成方块。两者只能填一项。两条概率配方仅在世界中触发，失败会消耗机器。修改配方不会改变[遗城隐藏箱](/ruins.html#宝箱)的奖励。

## 让温室用水种小麦

这个示例让[温室](/machines/greenhouse.html)和[大型温室](/machines/large-greenhouse.html)共用小麦配方。用 `fluid` 指定源流体，`time_fluid` 填用量。关闭战利品表后，机器按 `outputs` 给出固定产物。替换流体后请先抽空旧储罐。

```js
ServerEvents.recipes(event => {
  event.remove({ id: 'jdte:greenhouse/wheat' })

  event.custom({
    type: 'jdte:greenhouse',
    seed: { item: 'minecraft:wheat_seeds' },
    outputs: [
      { id: 'minecraft:wheat', count: 2 },
      { id: 'minecraft:wheat_seeds', count: 1 }
    ],
    display_block: 'minecraft:wheat',
    use_loot_table: false,
    growth_work: 4096,
    fluid: 'minecraft:water',
    time_fluid: 100
  }).id('jdte:greenhouse/wheat')
})
```

## 用标签匹配灌注原料

[灌注机](/machines/infusion-machine.html)的 `input.ingredient` 可以指定材料标签，`input.count` 表示数量。下例消耗 4 个铁锭、500 mB 生命流体和 10,000 FE，产出 1 个回响碎片。

```js
ServerEvents.recipes(event => {
  event.custom({
    type: 'jdte:infusion',
    input: { ingredient: { tag: 'c:ingots/iron' }, count: 4 },
    fluid: { id: 'jdte:life_fluid_source', amount: 500 },
    output: { id: 'minecraft:echo_shard', count: 1 },
    energy: 10000
  }).id('my_pack:infusion/iron_to_echo')
})
```

## 按生物指定提取流体

[生命提取器](/machines/life-extractor.html)读取 `entity` 和 `output_fluid`。省略 `energy` 时默认消耗 300 FE。`damage` 与 `process_ticks` 对这个配方类型无效。

```js
ServerEvents.recipes(event => {
  event.custom({
    type: 'jdte:life_extractor',
    entity: 'minecraft:warden',
    output_fluid: { id: 'justdirethings:time_fluid_source', amount: 2000 },
    energy: 50000
  }).id('my_pack:life_extractor/warden')
})
```
