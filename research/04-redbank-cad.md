# redbank-cad 中能借鉴什么

2026-12-13 复核 [第三红岸项目入口](https://github.com/redbank-iii/redbank-iii-public-prep/blob/main/docs/redbank-cad.md) 指向的 [BH3GEI/redbank-cad](https://github.com/BH3GEI/redbank-cad/tree/e03876b4bb413f31d36c650bb8005502ea173ca8)。本页对照该提交的文件树、源码和已提交结果，未运行对方的 OpenSCAD 工具链。

**先借鉴两套运动检查。** 该版本未找到 E_stars、S14 或本项目所需的 DEC 传动板、输入法兰、上端轴承座的直接替件。RB-EQ 和 RB-1X 都是独立的概念设计。

## 与当前工作最相关的四项

|来源|能用到哪里|不能直接套用的地方|
|---|---|---|
|[RB-EQ 双轴扫角](https://github.com/BH3GEI/redbank-cad/blob/e03876b4bb413f31d36c650bb8005502ea173ca8/models/src/eq/sweep.py) · [转动分组](https://github.com/BH3GEI/redbank-cad/blob/e03876b4bb413f31d36c650bb8005502ea173ca8/models/src/eq/rb_eq.scad)|固定件、随 RA 动的部件、随 DEC 动的部件分别求交。加入镜筒、配重、屋顶占位，补上本仓库装配路径之后的运行检查|RA 从 −180° 到 0° 每 30°，DEC 每 45°，共 56 个姿态。只记录大于 1 mm³ 的交叠。[结果为空](https://github.com/BH3GEI/redbank-cad/blob/e03876b4bb413f31d36c650bb8005502ea173ca8/models/src/eq/sweep.json) 只针对其分组、阈值和采样点。分组未把全部外购件纳入|
|[RB-1X 单轴检查](https://github.com/BH3GEI/redbank-cad/blob/e03876b4bb413f31d36c650bb8005502ea173ca8/models/src/x1/check.py) · [设计说明](https://github.com/BH3GEI/redbank-cad/blob/e03876b4bb413f31d36c650bb8005502ea173ca8/models/src/x1/README.md)|静态重合、网格封闭性、固定组与运动组分别记录。适合先验证单轴的方法|一根极轴配 T8×2 丝杆，设计行程 ±15°，脚本实际从 −20° 到 +20° 每 5°，共 9 个位置。没有 DEC。该角度范围不能用作 S14 的限位|
|[RB-EQ 参数](https://github.com/BH3GEI/redbank-cad/blob/e03876b4bb413f31d36c650bb8005502ea173ca8/models/src/eq/params.scad) · [结构件](https://github.com/BH3GEI/redbank-cad/blob/e03876b4bb413f31d36c650bb8005502ea173ca8/models/src/eq/parts.scad)|纬度楔台 25–50°、方位微调 ±10°、底部 3/8″-16 和 Vixen 鞍座是后续极轴座与负载接口的参考|RA/DEC 主轴 Ø25/20，6005/6004 轴承，多级皮带 132.75∶1。其主轴与 S14 的输入轴用途不同。NEMA17 孔距可作核对项，仍需重新定位|
|[快装板](https://github.com/BH3GEI/redbank-cad/blob/e03876b4bb413f31d36c650bb8005502ea173ca8/models/src/cad/qr_plate_38.scad) · [卡扣检查](https://github.com/BH3GEI/redbank-cad/blob/e03876b4bb413f31d36c650bb8005502ea173ca8/models/src/cad/v07/shell_checks/validate_shell.py)|参考脚架螺栓防转、卡尺实测清单和卡扣局部位移检查|快装板针对 AZ-GTi 的 3/8″ 母口，本机为阿卡板连接。卡扣假设位移无法证明材料能承受变形|

## 优先做什么

1. 先在 DEC 台架上定义固定体、输出法兰、快装座、模拟相机和线束的实际位置。按实物允许行程扫角，在最小间隙附近加密。记录角度、最接近的两件及间隙，同时保留未建模件列表。
2. 加入 RA 后让 DEC 整体跟随 RA 旋转，再施加 DEC 自转。用同一组镜筒、底座、线束尺寸比较不同姿态，检查跨中天和回零过程。现有连续检查器只处理直线平移，转动检查尚未实现。
3. 暂缓打印对方楔台或快装板。[RB-EQ 自述](https://github.com/BH3GEI/redbank-cad/blob/e03876b4bb413f31d36c650bb8005502ea173ca8/models/src/eq/README.md) 也列出张紧、顶板刚度和轴承座公差等未决问题。其参数文件中的张紧行程注释和自述中的待办要向作者确认。
4. 两边若共同试验，先交换一张带坐标基准的底座和负载接口图。写明脚架螺纹方向、可用牙深、锁紧面、夹座中心到轴线的距离，以及镜筒和接口线的最大外形。

RB-EQ 标注 CC BY-NC 4.0。本仓库仅引用链接和比较结果，没有移入该项目的源码、图纸或 STL。
