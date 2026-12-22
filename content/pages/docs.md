## 安装与检查

1. 使用 Java 21 启动 Minecraft 1.21.1，选择 NeoForge 实例。
2. 先安装 [Just Dire Things](https://www.curseforge.com/minecraft/mc-mods/just-dire-things)，再从 [CurseForge](@curseforge) 下载 `jdte-1.0.0.0.jar`。将两个模组放进实例的 `mods` 目录。文件名带 `-sources` 的包只含源码。也可从 [GitHub Releases](@github-releases) 下载同一版本。
3. 多人游戏的客户端和服务端要安装同一版本。启动后在模组列表中查找 **JDT Extras**。若装有 JEI，可搜索 `@jdte` 查找物品和配方。

::: tip 关于 AE2 加速
主模组可以独立于 AE2 运行。要加速整个 ME 网络，需要在两端额外安装 AE2 19.2.17 或更高版本和 `jdte-ae-1.0.0.0.jar`。单独安装主模组时，[AE 加速升级](/upgrades/ae-acceleration-upgrade.html)仍能加速兼容的单个设备。
:::

## 升级旧存档

升级前先备份世界。旧版能量传输器的扩展机型已移除，存档不会自动转换，请先在旧版本取出升级卡并拆机。新版保留的[高级能量传输器](/logistics/energy-transmitter.html)改用星棱锭、JDT 能量传输器和时间水晶块合成。

整合包作者请核对[自定义配方](/kubejs.html)，尤其是灌注、生命提取和凝胶催化的字段。

## 从一块矿石开始

1. 用一本书和一个黏液球合成[凝胶工程手记](/items/guide.html)。随身携带手记，在背包里悬停 JDTE 物品，按住 H 直到进度条填满。手持手记时，也可以潜行右键机器，直接翻到对应页面。
2. 准备三个黏液球、一个核源铁锭和一团原初浆凝胶，制成[岩髓凝胶](/goo/rockmarrow-goo.html)。放在铁矿石旁，用糖或腐肉喂醒。矿石变成母岩后，留出空面让晶簇生长，采下成熟晶簇即可反复收矿。
3. 把核源铁块放到岩髓凝胶旁，得到粗岩纹铁矿簇。用石镐采收，烧出岩纹铁锭，就能制作初级机器。继续制作[烬花金和星棱锭](/goo/alloys.html)，再升级产线。

## 第一条生产线

### 制造时间流体

先用多态催化剂和时间水晶合成[时间流体催化剂](/items/time-fluid-catalyst.html)。将它放入[流体稳定器](/machines/fluid-stabilizer.html)，在作用范围内准备水源。初级机型无需 FE。想在机器内部完成转换，也可以给[流体混合器](/machines/fluid-mixer.html)供水、供电并放入催化剂。

### 加快机器运行

把时间流体送入[初级时间加速器](/time/time-accelerator.html#basic_time_accelerator)，让范围覆盖需要加速的机器。它默认以 16 倍运行。两台 16 倍设备重叠时，目标共用一次原生更新，合计 31 倍。

需要生产生命流体、凝胶流体或发电燃液时，可查阅[流体分类](/fluids.html)。

### 调整产能

先观察原料、储能和输出空间。储能见底时先补足供电，输出堵塞时增加[物品接收器](/logistics/item-receiver.html)或开启自动输出。资源充足后，再按需安装[超频升级](/upgrades/overclock-upgrade.html)。

### 连接生产线

用[寄生凝胶刷](/goo/parasitic-goo.html)给原料箱、机器、成品箱与中间的地面涂层。在涂层旁放一台[凝胶网络控制器](/goo/network.html)，拖线连接物品输出与输入。先试一份原料，再设置过滤和库存。

## 继续探索

- **农场**　把箱子贴在[凝胶土壤](/goo/soil.html)边上，或给[克隆体](/items/player-clone-module.html)配备采集模块和种子。
- **建筑**　用[纹铸凝胶](/goo/pattern-goo.html)给机器换材质，搭配[折相方块](/goo/morph-goo.html)建暗门。
- **探险**　在三个维度寻找[凝胶工程遗城](/ruins.html)。已有存档请前往新生成的区块。

## 新版机器界面

温室、灌注机、流体混合器、生命合成舱、生物工厂、战利品制造机和矿物提取机采用统一布局。左侧查看能量和流体，中间查看处理进度，右侧调整设置。下方输出仓在一屏内展示所有槽位，灰色层级可用容量升级解锁。手持桶或流体容器点击界面的储罐即可装入或取出允许交换的流体。

## 找不到配方时

- 先检查需要的联动模组是否已安装。配方图旁会标出来自模组条件的要求。
- 在 JEI 中查看机器配方和产物概率。温室、生物工厂、矿物提取机和战利品制造机的产物较多时，装有 EMI 的玩家可以点击产物网格旁的滚动条翻阅。
- 如果服务器禁用了机器或配方，请查看[通用配置](/config.html#common-content)中的禁用清单。
