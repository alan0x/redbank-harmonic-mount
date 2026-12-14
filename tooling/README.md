# E_stars v0.12 装配台 · 路径复核源码

2026-12-13，基于 neko_null [E_start_harmonic_mount](https://github.com/wuhuqif176/E_start_harmonic_mount/tree/5c13df17457c129231cc5f62b623b28f67cd2535) 重制，保留原版 STEP。衍生程序、网格及数据按 GPL-3.0 提供，见 [LICENSE](../LICENSE)。Three.js r160 和 OrbitControls 按 MIT 提供，见 THREE-LICENSE.txt。

下载后打开 [docs/index.html](../docs/index.html)，推荐支持 WebGL 的 Chrome 或 Edge，无需联网。工序、限制和方法见上层报告。采购清单按浏览器及文件地址本地存储，跨文件请用 JSON 备份及导入。

## 构建

在 tooling 内运行 `python3 build.py` 即可离线重建 E_stars.html，在 tooling 目录中使用 Python 标准库和包内的显示网格、配合数据及路径结果。运行完整复算前请保留原始解压包，复算将替换目录内的输出。

## 路径复算

公开版独立复算使用 Python 3.12.14、numpy 2.3.5、cadquery-ocp-novtk 8.0.1.1.0、C++17 及 Apple clang。沿用原版界面的网格与局部配合表，显示用数据与路径计算相互独立。使用版本不同的 Open CASCADE 时先核对 231 个索引及坐标，尤其是 #0、#49、#62、#79、#81、#96、#206、#209。变更装配或索引后须重写工艺分组、方向及界面判据，禁止只替换 STEP。

1. 在隔离副本的 tooling 内，默认执行 `sh reproduce.sh` 使用仓库内的固定分析网格（NumPy 和 C++17 即可）。要从原始 STEP 重新建网，安装下列 OCP 并执行 `sh reproduce.sh --from-step`。base.py 校验原文件哈希并展开装配，fine.py 构建检测网格。外罩只取最大实体，去除清单在 fine.py。可选运行 mesh.py 和 sweep.py 重做原演练的显示网格与局部试装数据，之后重新运行 build.py。
2. plan.py、alternatives.py 决定移动件、已装件和直线进路，diag.py 计算斜向，pcb.py 检查工序 220 折线各段。scan.cpp 通过横截面扫描估算体积，wrench.cpp 投影 L 形工具角窗，compiledata.py 用细网格汇总。labels.json 为固定的界面清单。
3. ccdjobs.py 和 ccd.cpp 独立进行三角面连续平移接触测试。allcontacts 每行是工序号、移动 ID、参照 ID、首次接触距终点 mm。工序号加 1000 表示当步工具，加 2000 表示完工工具。工具 ID 为 1000 加螺钉 ID 加 300 乘工具段序号，0 到 6 分别为 A 的三段、B 的两段、C 的两段。compare.py 列出表面接触与体积结果差异，annotate.py 写接触表与界面提示。retained.py 对提前预穿的两颗螺钉补扫后续变化，retained.out 为空表示未发现新增接触。
4. 实体抽查另运行 `python3 cadconfirm.py` 及 `python3 gauges.py`，原输出为 confirmed 和 gauges.out。前者按移动件、参照件、位移、重合体积输出。后者末两列为求交体积与最近距离。仅取 PCB 行的距离值，复合主板的整体布尔体积异常返出外罩本体，舍弃该列。精确曲面抽查不能替代全程检测，网格也不足以确定加工公差。

[数据目录](../data/) 的三张装配 CSV 分别用于逐件对复核、工具与截止工序查询、连续接触追溯。界面中的体积为近似值。第 26 步无新增几何。第三方模型和软件的许可证随本包提供。



## 从原始 STEP 检查拆件

在 tooling 目录执行以下命令。第一步从 cad/upstream 解压整机 STEP，后续读取 cad/parts 的 14 个拆件。

```sh
python3 base.py > tree
python3 summary.py > volume
python3 export.py
python3 dist.py > cnc-samples.txt
python3 match.py > face-matches.txt
python3 verify.py > interface-checks.txt
```

导出文件保存在当前目录。dist.py 检查 9 种 CNC 件，输出尾号和两个方向的采样数、最大误差。match.py 对照面数、唯一匹配数及面积、几何、边数差。verify.py 打印孔轴及关键端面坐标。各项使用固定图版和顺序，切换模型必须重新建立映射。

## 复现记录

2026-12-13 在独立目录重建。原分析网格 SHA-256 为 `5462067e3cc9c6e7da62e47b00ba51560e4700c6522c962eac734c4501569cc7`。默认复算得到的 data.json、三张装配 CSV 及网页与归档一致。直接重建 STEP 时，OCCT 在 #62 存在未三角化面，故遇到缺面会清除该件网格并用 0.010 mm / 0.11 rad 重试。独立重建后 223 项分类、体积重合件对集合和紧固截止工序与基线一致，40 项的数值或细节有差异。审阅定量结果时请标明所用网格。原始 STEP 不是用网页网格逆向重建的。

更新公开网页请在 tooling 目录运行 `python3 build.py ../docs/index.html`，随后在仓库根目录运行 `python3 tests/check.py`。切勿直接编辑生成的 HTML。

## DEC 首件

在 tooling 目录中用上述 CAD 依赖运行 `python3 dec_fit.py`，直接从原拆件生成四个独立的 mm 制 STL。仅做刚体旋转和平移，保留原尺寸，校验实体有效性、三角面有向边配对及体积。STL 为试装用途。运行过 `python3 base.py` 后可执行 `python3 dec_seat.py` 复算 #181 贴座前后重合量。两者均不改原模型或基准碰撞表。

给装配台网址加 `#dec`，从采购页进入 06 与 07 对孔视图。切换“四件展开”查看四个试装件相对 S14 的位置。展开量只为显示，未模拟运动轨迹。采购清单仍为整机数量，记录键与旧版保持一致。
