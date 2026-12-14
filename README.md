# Redbank III · 谐波赤道仪复刻预研

[直接看 DEC 首件](https://alan0x.github.io/redbank-harmonic-mount/#dec)　·　[三维装配台](https://alan0x.github.io/redbank-harmonic-mount/)　·　[DEC 单轴试验](research/03-dec-first.md)　·　[零件索引](cad/README.md)　·　[装配路径](research/02-paths.md)　·　[复算说明](tooling/README.md)

以 neko_null 的 [E_stars v0.12](https://github.com/wuhuqif176/E_start_harmonic_mount/tree/5c13df17457c129231cc5f62b623b28f67cd2535) 为基准，研究第三红岸观测节点能否用外购谐波减速器组装赤经轴（RA）和赤纬轴（DEC）。第一步确认一套 Ø8 输入的 S14 样件，同时打印 DEC 接口样板、询单件 CNC 价格。先看 [DEC 首件流程](research/03-dec-first.md) 和 [四件打印清单](cad/dec-fit/README.md)。

> [!WARNING]
> **当前状态为数字样机，尚未实装。** 模型中仍有 5 项途中受阻、8 项到位冲突。未完成采购放行、实物配合、负载、断电制动或跟踪验证。不要将历史稿直接作为加工或接线指令。

[![工序 47，螺钉就位前与法兰相交](research/preview.png)](https://alan0x.github.io/redbank-harmonic-mount/)

## 从一颗装不进去的螺钉开始

在装配台点 **重放**，观察工序 47。RA 电机螺钉 #79 在最终位置没有重叠，但从外面放入时，距离终点还有 19.90 mm 就会碰到减速器。切换 **当步 A** 和 **完工 A**，看侧板装上前后的工具通道。再看 136、137、138、209，比较预穿两颗螺钉之后的装法。

|要回答的问题|入口|当前证据|
|---|---|---|
|第一套怎么采购、打印和发 CNC？|[单轴计划](research/03-dec-first.md) · [首件实测表](data/first-article.csv)|06、07 对孔 → 03、04 试配 → 金属单轴台架|
|拆件与原模型是否一致？|[STEP 与 CNC 独立复核](research/01-step-cnc.md) · [CAD 索引](cad/README.md)|14 个拆件，9 种 CNC 件，109 段完整圆柱孔壁|
|每一步能否放进去？|[路径报告](research/02-paths.md) · [逐件明细](data/E_stars-路径明细.csv) · [表面接触](data/E_stars-连续接触.csv)|217 个叶引用，125 项基准工序，98 个独立对照|
|哪些螺钉必须先紧？|[工具通道及截止工序](data/E_stars-螺钉工具.csv)|61 处已建模螺钉，31 处完工后细杆工具不可达|
|哪些件暂缓下单？|[整机采购核对表](data/E_stars-采购核对表.csv)|油封、法兰孔、支柱、制动器和输出紧固件需实测|
|其他第三红岸方案能否复用？|[redbank-cad 源码对照](research/04-redbank-cad.md)|两套转动检查思路、极轴座和脚架接口参考|
|早期方案写了什么？|[中英文装配与加工初稿](archive/README.md)|2026-12-11 草稿，已另行复核，保留历史依据|

## 两个值得先验证的动作

|完工后再拧 #79|斜移合罩|
|---|---|
|[![完工工具被挡](research/blocked.png)](research/02-paths.md)|[![15 度斜移合罩](research/cover.png)](research/02-paths.md)|
|工序 50 封侧板之前要完成六个紧固点。|工序 218 与 222 分别试带原板和空罩。E4、线束尚未加入。|

## 运行和复现

- **在线**　打开上方三维装配台。点击使用说明查看编号和颜色。数据只在浏览器本地处理，采购记录可导出备份。
- **离线**　[下载单文件 HTML](https://raw.githubusercontent.com/alan0x/redbank-harmonic-mount/main/docs/index.html) 保存后在现代 Chrome 或 Edge 打开。也可下载仓库并双击 `docs/index.html`。GitHub 文件预览页不执行三维程序。
- **验证**　仓库根目录运行 `python3 tests/check.py`。仅用 Python 标准库即可校验数据、链接、模型哈希和网页构建。重新计算几何需要额外依赖，见 [tooling](tooling/README.md)。

## 里程碑

- [x] 整机拆件、孔表、历史稿勘误及零件定义与装配实例映射。
- [x] 直线移入、三段主板路径、工具通道、贴面接触及换序对照。
- [x] Ø8 版本图纸与主要孔圈对照、DEC 四件 STL、#181 贴座复算。
- [ ] S14 样件验收，确定真实速比、输入法兰与两端孔深。
- [ ] 完成 DEC 支撑和联动，再验证 RA 预穿、带轮与制动。
- [ ] 整机运行扫角，加入线束、负载、回零、限位和跟踪实测。

项目背景见 [第三红岸](https://github.com/redbank-iii/redbank-iii-public-prep) 和 [原选型记录](https://github.com/redbank-iii/redbank-iii-public-prep/blob/main/hardware/谐波赤道仪-BOM与选型.md)。这是独立预研仓库，未修改原项目。

## 来源与许可

原设计、整机 STEP 及装配示意图来自 neko_null 的 E_stars。2026-12-11 至 13 日整理拆件、双语草稿、几何采样、计算脚本和交互演练，部分工作使用 AI 辅助。保留上游版本与已知局限。除另有标识外，本仓库使用 [GPL-3.0](LICENSE)。Three.js r160 与 OrbitControls 沿用 [MIT](tooling/THREE-LICENSE.txt)。同事的 CAD 项目仅作外链与方法比较。
