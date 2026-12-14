const $=id=>document.getElementById(id), $p=$('panel'),$d=$('dock'),$f=$('foot'),V=(...x)=>new T.Vector3(...x), range=(a,b)=>Array.from({length:b-a+1},(_,i)=>i+a);
const RA=range(0,48),DE=range(96,144),list=[], labels={}, issues=[], stock=[];
const part=(ids,n)=>{for(const i of ids)labels[i]=n};
part(RA,'RA · S14 减速器总成');part(DE,'DEC · S14 减速器总成');
for(const [name,...ids] of [
['输入法兰',49,145],['油封',50,146],['步进电机',51,147],['8 mm 传动轴',53,150],['20 齿同步轮',54,60,149],['制动片',55],['六角接合器',56],['制动器隔套',57],['制动器本体',58],['5 mm D 轴',59],['RA 同步带 · 178',61],['RA 传动板',62],['电机铜柱',63,65,67,153,155,157],['制动器铜柱',69,70,73],['40 齿同步轮',71,159],['制动器轴承座',72],['M4 支撑柱',74,75,160,162],['传动轴承座',76,161],['M3×8',...range(77,85),168,169,170],['5×13×3 轴承',86],['制动器螺钉 · 模型 M3×12',87,88,89],['8×12×3.5 轴承',90,167],['M4×8',91,93,163,165,186,187,188,189],['5×9×3 轴承',95],['DEC 同步带 · 140',151],['DEC 传动板',152],['RA 外壳侧板',171],['DEC 外壳底板',172],['四方螺母',...range(173,176)],['M4×20',...range(177,181),...range(190,201)],['M4×12',...range(182,185),...range(219,230)],['M4×16',202,203,216,217,218],['原版控制板',206],['阿卡板',207],['快装连接座',208],['外罩主体',209],['提手手把',210],['提手',211],['GPS 天线',212],['GPS 支架',213],['附件燕尾座',214,215]])part(ids,name);
const A=[0,-1,0],B=[0,1,0],C=[0,0,1],D=[0,0,-1],L=[-1,0,0],R=[1,0,0];
const add=(title,groups,desc,warn='',test=-1)=>list.push({title,groups,desc,warn,test,ids:groups.flatMap(g=>g[0])});
add('定位 RA 减速器',[[RA,B,15]],'从一只完整的 S14 减速器开始。输出端以后接阿卡板，输入端装传动轴和法兰。此处用原图完整总成表示，不演示拆卸减速器。','先做 DEC 首件。此处沿用原图 RA 在前的演练顺序。');
add('装入传动轴与法兰',[[[53],A,38],[[49],A,65],[[50],A,82]],'沿中心轴观察 43 mm 传动轴、输入端法兰和油封的层次。零件依次移到原模型位置。','法兰座孔 Ø22，原 BOM 油封外径 30。不能直接照单购买。还需量轴径、密封座深度及实物唇口。',8);
add('定位 RA 传动板',[[[62],A,36],[[177,178,179],A,65],[[202,203],A,65]],'传动板有三个安装孔。其余两颗短螺钉直接到法兰。观察大圆弧与法兰肩部的配合。','法兰根部与传动板存在小范围模型重叠。另须在本步前试验工序 136、137 预穿电机钉。',5);
add('放置制动轴的小轴承',[[[95],A,24]],'将 5×9×3 轴承对准 RA 传动板背面的台阶孔。查看沉孔前方的局部避让。','孔径 9.02，名义直径间隙 0.02，轴承比台阶深度多 0.5。需要确认轴承定位方式。',2);
add('放入大带轮和 RA 皮带',[[[71],A,28],[[61],A,49]],'大轮套在输入轴上，178 mm 同步带跨过未来的电机和制动轮位置。此处用闭合皮带的最终形状表示。','真实装配需留穿带、调整张力和锁紧顶丝的空间。模型没有模拟皮带弹性。');
add('支起 RA 轴承座',[[[74,75],A,25],[[76],A,37],[[90],A,52],[[91,93],A,65]],'两根铜柱支撑三角座，轴承与传动轴同心。检查三角座厚度和上端螺钉能伸入的长度。','M4×8 穿过 6 mm 后仅余 2 mm。铜柱下端连接方案未确定。这里仅展示目标位置。',4);
add('装配制动器轴承座',[[[72],A,28],[[86],A,45],[[69,70,73],B,26],[[77,78,82],A,60]],'单独观察制动组件。大台阶朝六角接合器，另一面接三根铜柱。可点选轴承查看位置。','先确认 5×13×3 轴承的定位和轴向余量。11 mm 铜柱与 4 mm 隔套用途不同。',3);
add('组合制动器与小带轮',[[[59,56,55,57],A,37],[[58],A,60],[[87,88,89],B,46],[[60],B,28]],'核对 D 轴、六角接合器、隔套及本体之间的关系。20 齿小轮位于轴承座另一侧。','询问商家是否随附 Ø5×30 D 轴与隔套。图纸写 M3×14，模型为 M3×12。断电状态另行实测。');
add('制动组件与 RA 合装',[[[83,84,85],B,40]],'把刚才的组件移到 RA 传动板上。检查制动轴是否与小轴承对中，皮带是否处于同一平面。','先停在工序 37。制动小轮与 #179 在原图位相撞，须先核对头高、沉孔和带轮高度。');
add('装配 RA 电机',[[[51,54,63,65,67],A,54],[[79,80,81],B,36]],'电机配三根铜柱及 20 齿轮。将电机组件靠向 RA 传动板，核对带轮与皮带的轴向位置。','工序 47、49 的两颗螺钉不能按此动画直装。预穿方案见工序 136 至 138。');
add('安装 RA 外壳侧板',[[[171],B,48],[range(196,201),B,74]],'观察六颗长螺钉从外壳板穿过减速器本体，进入输入法兰 C 组孔的位置。','六个 Ø3.7 孔有用途。先确认螺纹及有效深度，不能按未使用光孔交付。',0);
const decStart=list.length;
add('定位 DEC 减速器',[[DE,D,15]],'切换到第二套减速器，已完成的 RA 组件暂时移出画面。DEC 输出端以后安装快装连接座。','首套只需 1 台 S14。核对 100 比、Ø8 孔、3 mm 键槽。先用 06 和 07 静态对孔，图中仍是原装配姿态。');
add('装入 DEC 轴与法兰',[[[150],C,35],[[145],C,61],[[146],C,76]],'沿 DEC 轴线装入传动轴、法兰与密封件。检查法兰的两组交错孔。','油封规格须实测。供货自带法兰时也要核对孔圈与止口。',8);
add('定位 DEC 传动板',[[[152],C,38],[[180,181],C,65],[[216,217,218],C,65]],'与 RA 侧对照。两颗 M4×20 穿过传动板，另三颗 M4×16 直接固定法兰。','工序 63 原位 #181 钉头陷入台阶。修正模型贴座后仍高出约 0.10 mm，先实测余隙。');
add('安装 DEC 皮带与带轮',[[[159],C,28],[[151],C,48]],'检查 40 齿同步轮与 140 mm 皮带的相对高度。DEC 侧只有一个小带轮。','核对皮带节距、宽度、中心距和预紧调整空间。');
add('安装 DEC 轴承座',[[[160,162],C,24],[[161],C,40],[[167],C,54],[[163,165],C,65]],'第二个三角座与 RA 共用同一种加工件。查看两根支撑柱在法兰上的落点。','模型中铜柱落座高度相差约 0.1 mm。确认支撑长度与紧固方式。',9);
add('加入 DEC 电机',[[[147,149,153,155,157],C,54],[[168,169,170],D,40]],'将第二个电机、三根隔柱和小轮放到传动板上。检查开窗范围及穿带方向。','带轮高度和顶丝可达性需要实物试装。');
add('安装 DEC 外壳底板',[[[172],D,40],[range(190,195),D,72]],'观察底板的止口和六颗贯穿螺钉。方螺母一侧的四个凹槽形成两轴连接面。','与 RA 一样，六颗 M4×20 进入法兰的 Ø3.7 孔。底板方螺母座从最高面量深 3 mm。',0);
add('预装四方螺母',[ [range(173,176),C,26],[range(186,189),D,34] ],'四个 12 mm 方螺母坐入底板凹槽，侧面螺纹将用于连接 RA 侧板。','模型有一颗螺钉偏心 0.70 mm。先校正装配姿态，避免照偏心位置改板。',7);
const join=list.length;
add('RA 与 DEC 合装',[[range(182,185),B,42]],'两块外壳板垂直拼合，四颗 M4×12 穿过 RA 侧板进入方螺母。两轴内部的电机和皮带在此相邻。','原装配中有偏心螺钉。先核对四个方螺母的方向和实际孔距。',6);
add('检查原版电控空间',[[[206],A,38],[[212,213],A,60]],'显示原版主板、GPS 天线和支架，用于理解机内空间。Redbank 计划使用的 FYSETC E4 没有装进这个模型。','原版主板未公开 PCB。替换方案需另核对尺寸、接口、走线、回零传感器及安装盒。');
add('套上外罩',[[[209],C,135],[range(223,230).filter(i=>[224,226,227,228].includes(i)),B,42],[[223,225,229,230],D,42],[[219],R,30],[[220],L,30]],'外罩只显示主体。顶部和侧面螺钉按原装配位置排列，点击“隐藏外罩”可继续查看内部。','原外罩 STEP 混有重复螺母和两个小实体。本动画直入会撞机芯，试验斜移方案见工序 218、222。');
add('添加提手和附件座',[[[210,211],A,52],[[214],L,34],[[215],R,34]],'可选外部附件。左右燕尾座各一，提手由两个独立文件组成。','手把和提手分件六向直装均受阻，原图缺固定方案。不要把未经验证的提手当作承重吊点。');
add('核对 RA 阿卡板',[[[207],B,42],[[221,222],B,68]],'阿卡板沿 RA 轴靠近输出面。长槽内的两颗螺钉按原模型展示，点击试装查看内部冲突。','原位重叠 5.4 mm。候选装法改对 Ø23 外圈，两钉各外移 3 mm，需核 9.1 mm 旋入量。',1);
add('核对 DEC 快装连接座',[[[208],D,44]],'圆形快装座装在 DEC 输出端，带凸键的一侧朝外。六个孔之间相隔 60°。','原装配的两组孔相差 2.5°。试装页可对照旋转前后。模型缺这六颗固定螺钉。',10);
add('检查整机与未决接口',[],'完成原版机械布局演练。旋转整机，检查两个输出端、外壳和附件。可切回总览拆开，或逐项核对采购记录。','仅展示 v0.12 有模型的部件。缺失的连接件、夹座、底座和 Redbank 电控仍需补齐，尚未通过实物验证。');

const tests=[
['法兰 C 孔','M4×20 ↔ 输入法兰','Ø3.7 孔跟螺钉同轴。螺纹简化可能产生重叠，确认攻丝规格、深度与供货法兰。',[31.3926,1,-3.4116],63,[1,.7,-1]],
['阿卡板反向螺钉','外螺钉 ↔ 内螺钉','两颗螺钉从相反方向进入同一孔，原位重叠 5.4 mm。查询允许旋入深度，勿拆内部螺钉。',[8.5,33,5],44,[1,.1,.5]],
['RA 小轴承','Ø9 轴承 ↔ RA 板','名义直径间隙 0.02 mm。没有干涉也不代表压得紧。',[-32.258,-9,28.688],49,[.35,-1,.52]],
['制动轴承','Ø13 轴承 ↔ 轴承座','直径间隙 0.02 mm，宽度比台阶多 0.2 mm。核对轴向限位。',[-32.258,-25,28.688],55,[.5,-1,.42]],
['RA 轴承座','Ø12 轴承 ↔ 三角座','配合名义差为零，实际松紧取决于加工和轴承公差。',[0,-25,5],55,[.6,-1,.55]],
['RA 板与法兰','RA 传动板 ↔ 法兰','肩部存在小范围重合，检查避让圆弧与根部过渡。',[0,-4,22],100,[1,-1,.65]],
['侧板偏心','M4×12 ↔ RA 侧板','螺杆中心偏 0.60 mm，超过单边余量 0.15。板孔与方螺母基本对齐，先核对螺钉姿态。',[-44.45,12,-34],48,[-.8,1,-.3]],
['底板偏心','M4×8 ↔ DEC 底板','螺杆中心偏 0.70 mm，先核对装配位置。',[-30.15,2,-42],46,[-.4,.7,-1]],
['密封件与轴','模型油封 ↔ 传动轴','简化唇口与轴存在重合，密封件会变形。切勿把刚体结果当作油封选型。原表外径 30 与座孔 22 另有冲突。',[0,-8,5],58,[1,-.4,.35]],
['DEC 轴承座','Ø12 轴承 ↔ 三角座','座孔与轴承名义尺寸相等，需复核实物公差。',[0,-43.295,-5],54,[.3,-.6,1]],
['快装座孔圈','快装座 ↔ DEC 输出端','在原图姿态下，分布圆同为 Ø23，角度差 2.5°。旋转对孔后还需核对凸键和夹座朝向。',[0,-43.29495,-68],78,[0,0,-1]]
];
const categories=['传动与支撑','制动与连接','加工件与外罩','输出与电控'];
const goods=[
[0,'S14-100-8-3 总成','2','整机 2 套，首轮 1 套。核 100 比、Ø8 孔、3 mm 键槽、附件和全检报价',0,0],
[0,'43 mm 传动轴','2','核对 Ø8、D 面长度与配套孔',53,8],
[0,'骨架油封','2','模型 8×22×6 与 BOM 8×30×7 冲突，等法兰与密封方案',50,8],
[0,'17HM15-0904S','2','轴伸、步距角、电流和插头',51],
[0,'2GT 20 齿轮','3','电机两只、制动器一只，核对轴孔',54],
[0,'2GT 40 齿轮','2','Ø8 轴孔、宽度与顶丝位置',71],
[0,'2GT 同步带','各 1','RA 178-6，DEC 140-6，核对张紧空间',61],
[0,'8×12×3.5 轴承','2','外径公差、装入深度和轴向定位',90,4],
[1,'DCY-37 12V 套装','1','确认断电状态及六角接合器',58],
[1,'Ø5×30 D 轴及隔套','1 + 3','清点随货附件，隔套长 4，勿与铜柱混淆',59],
[1,'5×13×3 轴承','1','测量外径、确认定位',86,3],
[1,'5×9×3 轴承','1','核对孔径与突出量',95,2],
[1,'M3 铜柱','待核','电机 20 长 ×6，制动器 11 长数量有争议',69],
[1,'M4 支撑柱','4','长 12，确认单通或双通、下端如何固定',74],
[1,'M3 螺钉','待核','原表 8 长 ×12、14 长 ×3，模型制动器用 12 长',87],
[1,'四方螺母','4','12 mm 立方，复核三个方向牙孔',173,6],
[1,'M4×8 / M4×16 / M4×20','待核','原表分别为 8 / 5 / 17 颗，另核对快装座',196,0],
[1,'M4×12','待核','原表仅 4，模型另有外罩和输出端，需逐处定长度',221,1],
[2,'01 · 制动器轴承座','1','Ø13.02 名义间隙 0.02',72,3],
[2,'02 · RA 传动板','1','肩部过渡与轴承台阶',62,5],
[2,'03 · DEC 传动板','1','首轮 1 件，试 #181 贴座后头部及带轮余隙',152],
[2,'04 · 传动轴承座','2','首轮 1 件，核轴承限位与柱两端啮合',76,4],
[2,'05 · RA 外壳侧板','1','止口、六个锁紧孔、方螺母孔距',171,6],
[2,'06 · DEC 外壳底板','1','首轮 1 件，先对止口与 Ø65 孔圈，确认槽深基准',172,7],
[2,'07 · 输入法兰','0 或 2','首轮 0 或 1 件，核随货法兰、油封与 C/D 孔牙深',49,0],
[2,'08 · 阿卡板','1','RA 后续试 Ø23 外圈，先核 9.1 mm 允许旋入量与盲孔余厚',207,1],
[2,'09 · 快装连接座','1','中心螺纹和两侧孔须配实际夹具',208,10],
[2,'外罩与可选提手、附件座','按需','打印前分离外罩内多余实体。改板后重新确认开口',209],
[3,'极轴底座与三脚架','各 1','核对 39 mm 阿卡接口、调节范围和锁紧空间',207],
[3,'相机燕尾夹与固定螺钉','待核','核对孔距、螺纹和输出端最大允许深度',208,10],
[3,'Redbank 控制板与盒体','待设计','当前只显示原版板。E4 的固定、线缆、散热另核',206],
[3,'回零组件及供电线束','待设计','传感器、磁铁弧、限位布线与制动控制尚未建模',null]
];
const meshes=[],scene=new T.Scene(),cam=new T.OrthographicCamera(-100,100,100,-100,.1,3200);
cam.up.set(0,0,1);
const ui=$('stage'),renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
renderer.localClippingEnabled=true;renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));const el=renderer.domElement;ui.prepend(el);
const ctrl=new OrbitControls(cam,el);ctrl.enableDamping=false;ctrl.minZoom=.28;ctrl.maxZoom=36;ctrl.zoomToCursor=true;
const badges=document.createElement('div');badges.id='badges';ui.insertBefore(badges,$('dock'));
function annotate(){
 if(mode!==0||selected>=0||clip||cam.zoom>1.6||ui.clientWidth<635||phase<.34){badges.innerHTML='';return}
 let w=ui.clientWidth,h=ui.clientHeight,placed=[],pts=[[209,'外罩'],[207,'RA 阿卡板'],[208,'DEC 快装座'],[206,'原版主板'],[172,'DEC 底板']],s='';
 for(let [i,name] of pts){
  let m=meshes[i];if(!m.visible)continue;
  let v=m.userData.o.clone().add(m.position).project(cam),x=(v.x+1)*w/2,y=(1-v.y)*h/2;
  if(y<86||y>h-128)continue;
  let left=i===206||i===209||i===172,xx=left?w*.165:w*.83;
  if(left&&xx>x-25||!left&&xx<x+25||placed.some(([side,yy])=>left===side&&Math.abs(yy-y)<36))continue;placed.push([left,y]);
  s+='<button style="position:absolute;left:'+xx+'px;top:'+y+'px;transform:translate('+(left?-100:0)+'%,-50%);" onclick="lab(\'p'+i+'\')">'+name+'</button><i style="top:'+y+'px;left:'+Math.min(x,xx)+'px;width:'+Math.abs(x-xx)+'px"></i><b style="left:'+x+'px;top:'+y+'px"></b>'
 }
 badges.innerHTML=s
}
const plane=new T.Plane(),cut=[plane],none=[],tmp=V();
scene.add(new T.HemisphereLight(0xfdfefe,0x95a4b6,1.1));
for(let [x,y,z,c,p] of [[.4,.65,1,0xfff6e5,2.18],[-.85,-.6,.22,0xedf7ff,1.62],[.85,-.4,-.6,0xe0eeff,.95]]){
 const light=new T.DirectionalLight(c,p);light.position.set(x,y,z);scene.add(light)
}
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
const sun=new T.DirectionalLight(0xfff7e6,1.42);sun.position.set(-180,340,510);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-216,right:216,bottom:-216,top:216,near:50,far:1100});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.00015;sun.shadow.normalBias=.11;scene.add(sun);
const envCanvas=document.createElement('canvas');envCanvas.width=512;envCanvas.height=256;const ctx=envCanvas.getContext('2d');
ctx.fillStyle='#556475';ctx.fillRect(0,0,512,256);
for(const [x,y,w,h,col] of [[0,0,512,45,'#eff6ff'],[0,62,512,36,'#303644'],[30,45,80,128,'#ffffff'],[230,50,120,80,'#fcf9ed'],[372,32,28,145,'#ffffff'],[0,176,512,80,'#a5b5bc']]){ctx.fillStyle=col;ctx.fillRect(x,y,w,h)}
const env=new T.CanvasTexture(envCanvas);env.mapping=T.EquirectangularReflectionMapping;env.colorSpace=T.SRGBColorSpace;scene.environment=env;
const dark=[51,147,58,61,151,50,146,211],gold=[63,65,67,69,70,73,74,75,153,155,157,160,162,56],blue=[62,152,171,172,76,161,72],cover=[209,210,211,214,215,...range(219,220),...range(223,230)],fast=[...range(77,85),87,88,89,91,93,163,165,168,169,170,...range(177,203),...range(216,230)];
function color(i){return i===209?0x284a5d:i===206?0x1d705e:dark.includes(i)?0x2c3541:gold.includes(i)?0xe3a84b:blue.includes(i)?0x337e8c:[207,208,210,214,215].includes(i)?0x354653:fast.includes(i)?0x677481:[0,96,47,143].includes(i)?0x758997:[49,145].includes(i)?0xa8b4c3:0xc6cdd1}
const reduce=i=>i<=48||(i>=96&&i<=144),gFor=i=>reduce(i)?i<96?RA:DE:[i];
const stepOf=i=>list.findIndex(s=>s.ids.includes(i));
let decView=location.hash==='#dec'?1:0;
const decOffsets=new Map([[172,-34],[145,30],[152,54],[161,78]]);
let mode=4,step=0,test=0,phase=.58,selected=-1,solo=false,hide=false,ghost=false,clip=false,clipAt=.5,span=300,playing=false,start=0,speed=1,raf=0,full=false,bounds=new T.Box3(),size=V(),ctr=V(),saved={},category=0,autoStop=true;
const KEY='redbank-e-stars-v012';
try{saved=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
function save(){try{localStorage.setItem(KEY,JSON.stringify(saved))}catch{}}
async function decode(){
 const raw=Uint8Array.from(atob(data),c=>c.charCodeAt(0));let buf=await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),at=0;
 const dv=new DataView(buf),n=()=>{let v=dv.getUint32(at,true);at+=4;return v};
 while(at<buf.byteLength){
  const id=n(),nv=n(),nf=n(),coords=new Int16Array(buf,at,nv*3);at+=nv*6;
  const verts=Float32Array.from(coords,x=>x*.005),A=nv<65536?Uint16Array:Uint32Array,sz=nf*3*A.BYTES_PER_ELEMENT;
  const ind=new A(buf.slice(at,at+sz));at+=sz;
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(verts,3));g.setIndex(new T.BufferAttribute(ind,1));g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();
  const mat=new T.MeshStandardMaterial({color:color(id),metalness:dark.includes(id)||cover.includes(id)?.18:.52,roughness:.35,envMapIntensity:.96,side:T.DoubleSide});
  let m=new T.Mesh(g,mat);m.userData={id,st:stepOf(id),b:g.boundingBox.clone(),o:g.boundingBox.getCenter(V())};m.castShadow=id!==206;m.receiveShadow=true;scene.add(m);meshes[id]=m
 }
 if(meshes.filter(Boolean).length!==217||meshes.some(m=>m.userData.st<0))throw Error('模型清单不一致');
}
const zUp=[1.12,.86,-.51],raView=[.68,-1,.62],dcView=[.55,-.8,1.12];
function viewDir(){
 if(mode===3&&decView===2&&selected<0&&$('cam').value==='default')return [0.55,1,-.23];
 if(mode===4&&$('cam').value==='default'){const o=opNow();return Math.abs(o.d)===2?[.83,Math.sign(o.d)*.34,.67]:Math.abs(o.d)===3?[.9,-.67,Math.sign(o.d)*.41]:[.39,-1,.45]}
 return ({ra:[0,1,.001],dec:[.001,0,-1],back:raView,top:[.001,.001,1],side:[1,0,0]})[$('cam').value] || (mode===2?tests[test][5]:mode===1?(step===0||step===10?[.65,1,.62]:step<decStart?raView:step<join?(step>=17?[.65,-.4,-1]:dcView):step===24?[.35,.22,-1]:zUp):zUp)
}
function explode(i){
 let s=stepOf(i);
 if(i===209)return [0,0,154];
 if(i===210||i===211)return [0,-114,85];
 if([214,215,219,220].includes(i))return [i===214||i===220?-85:85,0,18];
 if(i>=223)return [0,i===223||i>=229?-55:55,i===223||i>=229?-80:74];
 if(s===23)return [0,150,34];if(s===24)return [0,0,-148];
 if(s===20)return [0,-97,38];
 if(s===19)return [0,94,18];
 if(s===10)return [0,89,27];
 if(s===17||s===18)return [0,0,-89];
 if(s<decStart)return [s===9?30:s>=6&&s<=8?-33:0,s===0?38:s===1?18:s>=6?-24:-5,35];
 return [0,-39,s===11?-33:s===12?-11:12];
}
function pose(i,p){
 const s=stepOf(i),cur=list[step],m=meshes[i];let shift=V(),accent=false,show=true;
 if(mode===0){shift=V(...explode(i)).multiplyScalar(p)}
 if(mode===1){
  show=s<=step&&(full||step>=join||step<decStart||s>=decStart);
  if(step>=6&&step<=7&&!full)show=s>=6&&s<=step;if(step>=6&&step<=7&&full&&s>=6)shift.y-=47;
  if(step>=decStart&&step<join&&s>=decStart&&full)shift.y-=110;
  if(step===join&&s>=decStart&&s<join)shift.y-=110*(1-smooth(p/.67));
  if(step===8&&s>=6&&s<=7)shift.y-=47*(1-smooth(p/.62));
  if(s===step){
   let idx=cur.groups.findIndex(g=>g[0].includes(i)),g=cur.groups[idx];
   let delay=(step===join||step===8)?.57:0;
   let part=(p-delay)/(1-delay),q=smooth((part-.54*idx/cur.groups.length)/(.46+.54/cur.groups.length));
   shift.addScaledVector(V(...g[1]),g[2]*(1-q));accent=true;
  }
 }
 if(mode===2){
  if(test<10){let [a,b,d]=sweeps[test];show=i===a||i===b;accent=i===a;if(accent)shift=V(...d).multiplyScalar(15-Math.round(p*15))}
  else {show=i===208||i===142;accent=i===208}
 }
 let chosen=selected>=0&&gFor(selected).includes(i);
 if(mode===3){
  show=selected>=0?chosen:!decView||DE.includes(i)||i===172||i===145||(decView===2&&decOffsets.has(i));
  if(decView&&selected<0&&decOffsets.has(i)){
   accent=true;
   if(decView===2)shift.z=decOffsets.get(i);
  }
 }
 if(hide&&cover.includes(i))show=false;
 if(solo)show=chosen;
 return {show,shift,chosen,accent}
}
function smooth(x){x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
function arrange(){
 $d.classList.toggle('sample',mode===3&&decView>0&&selected<0);
 if(mode===4)return routeArrange();toolGroup.visible=false;
 let box=new T.Box3();meshes.forEach(m=>{
  const {id:i,b}=m.userData,{show,shift,chosen,accent}=pose(i,phase);m.visible=show;if(!show)return;
  m.position.copy(shift);m.rotation.z=0;
  if(mode===2&&test===10&&i===208){let center=V(0,-43.29495,0);m.rotation.z=T.MathUtils.degToRad(2.5*phase);m.position.copy(center).sub(center.clone().applyAxisAngle(V(0,0,1),m.rotation.z))}
  m.castShadow=!clip&&!ghost&&i!==206;let mat=m.material,dim=ghost&&!(selected>=0?chosen:mode===2||mode===1?accent:!cover.includes(i)&&![171,172,207,208,206].includes(i));
  mat.transparent=dim;mat.opacity=dim?.13:1;mat.depthWrite=!dim;mat.clippingPlanes=clip?cut:none;
  mat.color.set(chosen?0xfa9638:accent?(mode===2?0xe46735:0xe8a13f):mode===2?0x4a879d:color(i));
  m.renderOrder=dim?2:1;
  box.union(b.clone().translate(shift))
 });
 if(!box.isEmpty()){bounds.copy(box);bounds.getSize(size);bounds.getCenter(ctr)}render()
}
function fit(reset=true){
 let box=mode===4?routeBox():bounds.clone();
 if(mode===1&&!solo){
  for(const p of [0,1])meshes.forEach(m=>{let a=pose(m.userData.id,p);if(a.show)box.union(m.userData.b.clone().translate(a.shift))})
 }
 let center=box.getCenter(V()),dir=reset?V(...viewDir()).normalize():cam.position.clone().sub(ctrl.target).normalize();
 if(mode===2&&!solo)center=V(...tests[test][3]);
 
 
 ctrl.target.copy(center);cam.position.copy(center).addScaledVector(dir,950);cam.lookAt(center);cam.updateMatrixWorld();
 let wd=0,ht=0;
 for(let x of [box.min.x,box.max.x])for(let y of [box.min.y,box.max.y])for(let z of [box.min.z,box.max.z]){
  let v=V(x,y,z).applyMatrix4(cam.matrixWorldInverse);wd=Math.max(wd,2*Math.abs(v.x));ht=Math.max(ht,2*Math.abs(v.y))
 }
 let asp=ui.clientWidth/ui.clientHeight;
 span=mode===2&&!solo?tests[test][4]*Math.max(1,1/asp)*1.25:Math.max(wd/asp,ht)*1.15;
 if(ui.clientHeight<625)span*=1.24;
 if(mode===3&&decView>0&&selected<0){
  const room=ui.clientHeight;
  span=Math.max(span,ht*room/Math.max(room*.40,room-2*(Math.max(58,$d.offsetHeight+19))));
 }else if(mode===3&&ui.clientHeight<530)span*=1.22;
 
 cam.zoom=1;resize();ctrl.update()
}
function resize(){if(!ui.clientWidth)return;let w=ui.clientWidth,h=ui.clientHeight,asp=w/h;renderer.setSize(w,h);cam.left=-span*asp/2;cam.right=-cam.left;let room=Math.min(1,h/580),off=Math.max(0,($d.offsetHeight+14-52)/2);
 cam.top=span*(.5-off/h);cam.bottom=cam.top-span;cam.updateProjectionMatrix();render()}
function render(){
 if(!raf)raf=requestAnimationFrame(()=>{raf=0;
 let dir=cam.getWorldDirection(tmp);plane.setFromNormalAndCoplanarPoint(dir,ctrl.target.clone().addScaledVector(dir,(clipAt-.5)*span/cam.zoom));
 renderer.render(scene,cam);annotate();
 let ratio=ui.clientHeight*cam.zoom/span,mm=[.1,.2,.5,1,2,5,10,20,50,100,200].filter(x=>x*ratio<104).pop()||.1;
 $('measure').innerHTML=mm+' mm<div style="width:'+mm*ratio+'px"></div>';
 $('pin').hidden=mode!==2||solo||test===10;
 if(!$('pin').hidden){let v=V(...tests[test][3]).project(cam);$('pin').style.left=(v.x+1)*50+'%';$('pin').style.top=(1-v.y)*50+'%'}
 })
}
ctrl.addEventListener('change',render);

const pad=x=>String(x).padStart(2,'0'),btn=(text,fn,cl='')=>'<button class="'+cl+'" onclick="lab(\''+fn+'\')">'+text+'</button>';
function stat(){return goods.filter((x,j)=>saved[j]?.ok).length}
function series(i){return list.map((s,j)=>((j===0||j===decStart||j===join)?'<div class="section">'+(j===0?'01　赤经轴 RA':j===decStart?'02　赤纬轴 DEC':'03　整机合装')+'</div>':'')+'<button class="'+(j===i?'on':'')+'" onclick="lab(\'s'+j+'\')"><i>'+pad(j+1)+'</i><span>'+s.title+'</span>'+(s.test>=0?'<strong>试装</strong>':'')+'</button>').join('')}
const compareSpecs=[
 ['法兰锁紧孔',['C 组孔径','螺钉外径','孔径 ±','外径 ±'],[3.7,4,0,0],'这里仅比较光孔与光杆。若为螺纹连接，必须另查牙型、螺距和啮合长度。'],
 ['阿卡板螺钉',['头下长度','板底厚度','可用孔深','总预留量'],[12,2.9,3.7,0],'以最小实测可用深度计算。余量为正也要另核有效牙长、螺钉头型及夹紧力。'],
 ['RA 小轴承',['孔径','轴承外径','孔径 ±','外径 ±'],[9.02,9,0,0]],
 ['制动器轴承',['孔径','轴承外径','孔径 ±','外径 ±'],[13.02,13,0,0]],
 ['传动轴承座',['孔径','轴承外径','孔径 ±','外径 ±'],[12,12,0,0]],
 ['油封与法兰',['座孔直径','油封外径','座孔 ±','外径 ±'],[22,30,0,0],'外径 30 来自原 BOM，22 来自 CAD。密封件按厂家指定压配、宽度与轴径核对。'],
 ['铜柱上端螺钉',['头下长度','轴承座厚','铜柱可用深度','端部预留'],[8,6,null,0],'模型只给出上端约 2 mm 名义伸入量。核对牙长及下端结构，不能由此推定连接强度。']
];
let calcIndex=0,calcValues=compareSpecs.map(x=>x[2].slice());
function calcUI(i){
 calcIndex=i;
 const spec=compareSpecs[i];
 $('calculator').innerHTML='<h2>代入商家尺寸 · mm</h2><select class="wide" id="ct" aria-label="计算接口">'+compareSpecs.map((q,k)=>'<option '+(k===i?'selected':'')+' value="'+k+'">'+q[0]+'</option>').join('')+'</select><div class="metric" style="margin-top:8px">'+spec[1].map((q,k)=>'<label>'+q+'<input type="number" min="0" step="any" id="c'+k+'" placeholder="待测" value="'+(calcValues[i][k]??'')+'"></label>').join('')+'</div><div id="out" class="neutral"></div><small>'+(spec[3]||'孔减外径，结果为直径差。正值为间隙，负值为过盈。具体要求由配合设计确定。')+' 输入仅供试算，不会改变模型或写入采购记录。</small><button id="original" style="font-size:12px;margin-top:8px">恢复示例值</button>';
 $('ct').onchange=e=>calcUI(+e.target.value);
 $('original').onclick=()=>{calcValues[i]=spec[2].slice();calcUI(i)};
 function update(){
  let a=[0,1,2,3].map(k=>$('c'+k).valueAsNumber);
  calcValues[i]=a.map(x=>isFinite(x)?x:null);
  const [h,d,x,y]=a,out=$('out');
  if(h>0&&d>0&&x>=0&&y>=0){
   if(i===1||i===6){
    let z=h-d,t=x-y-z;
    out.textContent='伸入 '+z.toFixed(3)+' mm　·　'+(z<=0?'未穿过板底':t<0?'超出可用深度 '+(-t).toFixed(3)+' mm':'剩余 '+t.toFixed(3)+' mm');
   }else{
    let lo=h-d-x-y,hi=h-d+x+y;
    out.textContent='最紧 '+lo.toFixed(3)+' mm · 最松 '+hi.toFixed(3)+' mm。'+(x+y===0?'当前未计公差。':lo<0&&hi>=0?'可能从过盈变成间隙。':hi<0?'全范围过盈。':lo>0?'全范围有间隙。':'边界含零。');
   }
  }else out.textContent=i===6&&h>d&&d>0?'名义伸入 '+(h-d).toFixed(3)+' mm，请补充铜柱可用深度。':'请补齐有效尺寸和非负公差。'
 }
 for(let j=0;j<4;j++)$('c'+j).oninput=update;update();
}


function side(){
 $('tabs').innerHTML=['总览','装配','试装','采购','路径'].map((x,j)=>btn(x,'m'+j,mode===j?'on':'')).join('');
 if(mode===4)return routeSide();
 if(mode===0){
 $p.innerHTML='<div class="eyebrow">E_STARS　/　机械总成</div><h1>谐波赤道仪装配演练</h1><p>从两套减速器开始，分步组装赤经轴与赤纬轴。拖动下方滑杆拆开整机，点选零件查看细节。</p><div class="stats"><span><b>26</b>演练步骤</span><span><b>11</b>配合检查</span><span><b>'+stat()+'/'+goods.length+'</b>自核记录</span></div><div class="warn"><b>采购前先看三处</b><br>输入法兰锁紧孔、阿卡板反向螺钉、油封尺寸。原始资料在这些地方存在冲突。</div><div class="list">'+[0,1,8].map(i=>btn(tests[i][0]+'　↗','t'+i)).join('')+'</div><h2>步骤目录</h2><div class="list">'+series(-1)+'</div>';
 $f.innerHTML=btn('采购核对','m3')+btn('开始演练　→','s0','main')
 }else if(mode===1){
 let s=list[step],seen=new Set(),rows='';
 for(let id of s.ids){let n=labels[id];if(seen.has(n))continue;seen.add(n);
 rows+='<div class="item"><b>'+n+'</b><span>×'+(reduce(id)?1:s.ids.filter(i=>labels[i]===n).length)+'</span>'+btn('查看','p'+id)+'</div>'}
 $p.innerHTML='<div class="eyebrow">'+(step<decStart?'赤经轴 RA':step<join?'赤纬轴 DEC':'整机合装')+'　/　'+pad(step+1)+' · '+list.length+'</div><h1>'+s.title+'</h1><p>'+s.desc+'</p><div class="warn"><b>需要核对</b><br>'+s.warn+'</div>'+(s.test>=0?btn('打开相关配合检查　↗','t'+s.test,'wide'):'')+(rows?'<h2>本步新增零件</h2>'+rows:'')+'<div class="neutral">金色为新增件。分组动画只说明位置，逐件进路和工具请看路径页。</div>'+btn(step===25?'复查完工工具通道':'逐项检查本步进路 ↗',step===25?'finish':'r'+PD.ops.find(x=>x.s===step+1)?.id,'wide')+'<label class="check"><input type="checkbox" id="stopper" '+(autoStop?'checked':'')+'>连续演练遇到试装项时暂停</label><details><summary>全部步骤</summary><div class="list">'+series(step)+'</div></details>';
 $('stopper').onchange=e=>autoStop=e.target.checked;
 $f.innerHTML=btn('← 上一步','prev')+btn(step===list.length-1?'核对采购清单':'下一步　→','next','main');$f.firstChild.disabled=step===0
 }else if(mode===2){
 const t=tests[test];$p.innerHTML='<div class="eyebrow">局部试装　/　'+pad(test+1)+' · 11</div><h1>'+t[0]+'</h1><p>'+t[1]+'</p><div id="result" class="card"></div><div class="warn">'+t[2]+'</div><small>'+(test===10?'根据 CAD 孔圈半径和夹角计算孔心距。':test===1?'同轴圆柱布尔求交不稳定，此处按螺钉轴向投影重叠量计算。':'Open CASCADE · 两个刚体每 1 mm 求交一次，仅末段 15 mm。')+' 只检查所选配合，不能据此判定整机合格。</small><div id="calculator"></div><h2>选择接口</h2><div class="list">'+tests.map((a,j)=>'<button class="'+(j===test?'on':'')+'" onclick="lab(\'t'+j+'\')"><i>'+pad(j+1)+'</i><span>'+a[0]+'</span><strong>'+(j===1?'顶碰':j===0?'查螺纹':j===8?'查规格':[6,7,10].includes(j)?'偏心':j===5?'重合':'核公差')+'</strong></button>').join('')+'</div>';
 $f.innerHTML=btn('查看关联步骤','s'+list.findIndex(x=>x.test===test))+btn('下一处　→','next','main');result();if([0,1,2,3,4,8,9].includes(test))calcUI(({8:5,9:4})[test]??test);
 }else{
 $p.innerHTML='<div class="eyebrow">采购前核对　/　本人记录</div><h1>零件与实测记录</h1><div class="info" id="done"></div><div class="neutral"><b>首件 · DEC 赤纬轴</b><br>确认一套 Ø8 S14，同时印 06 底板、07 法兰对孔，再用 03 板、04 座静态试配。CNC 先分项询价，确认接口后再做金属首件。下方数量为整机合计。<div class="row">'+btn('06 + 07 对孔','d1',decView===1?'on':'')+btn('四件展开','d2',decView===2?'on':'')+btn('整机','d0',!decView?'on':'')+'</div><div class="row">'+btn('DEC 演练','s'+decStart)+btn('查 #181','r63')+'</div><a href="https://github.com/alan0x/redbank-harmonic-mount/blob/main/research/03-dec-first.md" target="_blank" rel="noopener">首件流程与打印文件 ↗</a></div><details id="calcbox" class="card"><summary>配合与螺钉试算</summary><div id="calculator"></div></details><small>标记表示你已核对该项。待核条目不宜直接照单购买。浏览器会尝试本地保存，建议导出备份。</small><div class="row" style="margin:13px 0">'+categories.map((n,j)=>btn(n,'g'+j,j===category?'on':'')).join('')+'</div>'+goods.map(([g,n,count,note,id,t],i)=>g===category?'<div class="card"><div class="check"><input type="checkbox" aria-label="核对'+n+'" data-check="'+i+'" '+(saved[i]?.ok?'checked':'')+'><div><b>'+n+'</b> · '+count+'<small>'+note+'</small></div></div><div class="check"><input type="text" aria-label="'+n+'记录" data-note="'+i+'" placeholder="型号、实测值或商家答复">'+(id!=null?btn('看件','p'+id):'')+(t!=null?btn('试装','t'+t):'')+'</div></div>':'').join('')+'<small>清单以机械接口为主，未包含完整电气采购和标准件分包方案。</small><input type="file" id="imp" accept=".json" hidden>';
 for(let e of $p.querySelectorAll('[data-check]'))e.onchange=()=>{let i=e.dataset.check;(saved[i]??={}).ok=e.checked;save();done()};
 for(let e of $p.querySelectorAll('[data-note]')){let i=e.dataset.note;e.value=saved[i]?.note||'';e.oninput=()=>{(saved[i]??={}).note=e.value;save()}}
 $('imp').onchange=async e=>{try{let f=JSON.parse(await e.target.files[0].text());if(f.v!==KEY||!Array.isArray(f.rows)||f.rows.length!==goods.length)throw Error();if(confirm('用这份备份替换当前核对记录？')){saved={};f.rows.forEach((it,j)=>saved[j]={ok:it.ok===true,note:String(it.note||'')});save();side()}}catch{alert('请选择本程序导出的 JSON 备份。')}};
 calcUI(calcIndex);done();$f.innerHTML=btn('导入','import')+btn('备份','backup')+btn('导出 CSV','csv','main')
 }
 $p.scrollTop=0
}
function done(){$('done').textContent='已自行核对 '+stat()+' / '+goods.length+' 项　·　余 '+(goods.length-stat())+' 项'}
function result(){
 let v,r,n='',u=Math.round(phase*15);
 if(test===10){v=23*Math.sin(1.25*(1-phase)*Math.PI/180);r='孔心偏差';n='已转 '+(phase*2.5).toFixed(2)+'°　·　单边余量 0.15 mm'}
 else if(test===1){v=Math.max(0,5.4-(15-u));r='轴向重叠';n='端面下可用约 3.7 mm，模型伸入 9.1 mm'}
 else {v=sweeps[test][3][u];r='实体重合体积';n=v>0?'需解释重叠原因':'此采样位置未检出体积重合'}
 $('result').innerHTML='<small>'+r+'</small><b class="num '+(v>1e-6?'c2':'c1')+'" style="font-size:24px">'+v.toFixed(3)+' '+(test===1||test===10?'mm':'mm³')+'</b><small>'+n+'</small>'
}
function controls(){
 if(mode===4)return routeControls();
 const t=mode===2;let label=t?(test===10?'原姿态':'离位 15 mm'):mode===0?'合拢':'移入前';
 $d.innerHTML='<div class="controls">'+(mode===3?'<b>名义配合速算</b>':btn(playing?'Ⅱ 暂停':mode===1?'▶ 连播':'▶ 播放','play','main')+btn('重放','replay'))+(mode===1?'<select id="jump" style="max-width:138px;padding:4px;font-size:12px" aria-label="切换步骤">'+list.map((s,i)=>'<option value="'+i+'" '+(i===step?'selected':'')+'>'+pad(i+1)+' '+s.title+'</option>').join('')+'</select>':'')+(mode===1?btn('整机参照','full',full?'on':''):'')+'<span class="grow"></span><span class="legend">'+(t?'<span><i class="dot" style="background:#d96731"></i>移动件</span><span><i class="dot" style="background:#47869a"></i>参照件</span>':mode===0?btn('整机','close')+btn('拆开','open'):mode===1?'<span><i class="dot" style="background:#e8a13f"></i>本步新增</span>':'')+'</span></div>'+(mode===3?'<div class="metric"><label>孔内径 mm<input id="bore" type="number" min="0" step=".001" value="9.02"></label><label>零件外径 mm<input id="od" type="number" min="0" step=".001" value="9"></label></div><div id="fitval"></div>':'<div class="bar"><small>'+label+'</small><input type="range" id="slide" aria-label="装配进度" min="0" max="'+(t&&test!==10?15:100)+'" value="0"><small>'+(mode===0?'分离':t&&test===10?'对孔':'原图位')+'</small><b id="num"></b></div>')+(clip?'<div class="bar"><small>剖切深度</small><input id="plane" type="range" aria-label="剖切深度" value="'+clipAt*100+'"></div>':'');
 if(mode===3&&decView){
  const hint=document.createElement('div');
  hint.className='sampleHint';
  hint.textContent=decView===1?'06 底板 · S14 · 07 输入法兰　｜　金色为试装件':'从下到上　06 底板 · S14 · 07 法兰 · 03 板 · 04 座';
  $d.prepend(hint)
 }
 if($('jump'))$('jump').onchange=e=>lab('s'+e.target.value);
 if($('slide'))$('slide').oninput=e=>{stop();phase=e.target.value/e.target.max;progress()};
 if($('plane'))$('plane').oninput=e=>{clipAt=e.target.value/100;render()};
 if(mode===3){
 function compute(){let a=$('bore').valueAsNumber,b=$('od').valueAsNumber;$('fitval').textContent=a>0&&b>0?'直径差 '+(a-b).toFixed(3)+' mm · '+(a>b?'名义间隙':a===b?'名义相等':'名义过盈')+'，另核公差和用途':'请输入两个正数'}
 $('bore').oninput=$('od').oninput=compute;compute()
 }
 updateBar()
}
function updateBar(){
 if($('slide')){$('slide').value=Math.round(phase*$('slide').max);$('num').textContent=mode===2?(test===10?(phase*2.5).toFixed(2)+'°':(15-Math.round(phase*15))+' mm'):Math.round(100*phase)+'%'}
 $('ghost').textContent='透视';if(mode===2)result();
 for(let [k,v] of [['shell',hide],['ghost',ghost],['clip',clip]])$(k).classList.toggle('on',v);
 $('shell').textContent=hide?'显示外罩':'隐藏外罩';
 $('shell').disabled=mode===2||mode===1&&step<21||mode===3; if(mode===4)routeStatus();
}
function progress(){arrange();if(mode===0&&!solo)fit(false);updateBar()}
function focusLabel(){
 $('focus').hidden=selected<0;
 if(selected>=0)$('focus').innerHTML='<b>'+labels[selected]+'</b>'+btn(solo?'放回':'单看','solo')+btn('第 '+(stepOf(selected)+1)+' 步','s'+stepOf(selected))+btn('×','clear')
}
function select(i){
 stop();selected=i;solo=mode===3;hide=cover.includes(i)?false:hide;focusLabel();arrange();updateBar();if(solo||i<0)fit()
}
function page(){
 selected=-1;solo=false;hide=ghost=clip=false;clipAt=.5;$('cam').value='default';focusLabel();side();controls();arrange();fit();if(innerWidth<=780)window.scrollTo(0,0)
}
function stop(){playing=false;cancelAnimationFrame(ticker);let b=$d.querySelector('.main');if(b&&mode!==3)b.textContent=mode===1?'▶ 连播':'▶ 播放'}
let ticker=0,manual=false;
function play(){
 if(playing){stop();return}
 if(mode===0){if(phase<=.001)phase=1;arrange();fit(false)}else if(phase>.998)phase=0;
 if(solo||selected>=0){solo=false;selected=-1;focusLabel();arrange();fit()}
 playing=true;controls();let duration=mode===0?3600:mode===4?6200:mode===2?4800:2600;
 start=performance.now()-duration*(mode===0?1-phase:phase);
 cancelAnimationFrame(ticker);
 function tick(now){
  if(!playing)return;
  let q=Math.max(0,(now-start)/duration);phase=Math.min(1,q);if(mode===0)phase=1-phase;progress();
  if(q>1){
   if(manual||mode!==1||step===list.length-1||(autoStop&&list[step].test>=0)){stop();return}
   if(q>1.58){step++;phase=0;page();start=performance.now()}
  }
  ticker=requestAnimationFrame(tick)
 }
 ticker=requestAnimationFrame(tick)
}
function download(csv){
 let rows=goods.map(([g,n,count,note],i)=>({name:n,count,check:note,ok:!!saved[i]?.ok,note:saved[i]?.note||''}));
 let str=csv?'\ufeff'+[['零件','数量','核对要求','本人已核对','备注'],...rows.map(x=>[x.name,x.count,x.check,x.ok?'是':'整机 2 套，首轮 1 套。核 100 比、Ø8 孔、3 mm 键槽、附件和全检报价',x.note])].map(r=>r.map(x=>'"'+String(x).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n'):JSON.stringify({v:KEY,rows},null,2);
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([str],{type:csv?'text/csv':'application/json'}));a.download='E_stars-核对记录.'+(csv?'csv':'json');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
window.lab=function(code){
 let k=code[0],j=Number(code.slice(1));
 if(code==='play'){manual=false;return play()}
 stop();
 if(code==='finish')return gotoRoute(47,4);
 if(code==='m4')return gotoRoute(route,profile,pair);
 if(k==='r'&&Number.isInteger(j))return gotoRoute(j);
 if(k==='w')return gotoRoute(route,j);
 if(mode===4){
  if(code==='scale'||code==='context'){if(code==='scale')wideRoute=!wideRoute;else contextRoute=!contextRoute;controls();arrange();fit();return}
  if(code==='bend1'||code==='bend2'){phase=1-(code==='bend1'?10:5)/travel();progress();return}
  if(code==='peak'){if(wideRoute){wideRoute=false;controls();fit()}phase=1-contacts()[pair][4]/travel();progress();return}
  if(code==='next'||code==='prev')return gotoRoute(route+(code==='next'?1:-1));
 }
 if(code==='next'||code==='prev'){
  if(mode===1&&step===list.length-1&&code==='next')return lab('m3');
  if(mode===1)return lab('s'+Math.max(0,step+(code==='next'?1:-1)));
  if(mode===2)return lab('t'+((test+(code==='next'?1:10))%11));return
 }
 if(code==='clear'){solo=false;select(-1);return}
 if(code==='solo'){if(mode===3){lab('clear');return}solo=!solo;focusLabel();arrange();fit();return}
 if(code==='full'){full=!full;controls();arrange();fit();return}
 if(code==='replay'){if(mode===4){wideRoute=true;fit()}manual=true;phase=mode===0?1:0;play();return}
 if(code==='open'||code==='close'){phase=code==='open'?1:0;progress();fit();return}
 if(code==='backup'||code==='csv'){download(code==='csv');return}
 if(code==='import'){$('imp').click();return}
 if(k==='p'){select(j);
  if(mode===3){
   const conf=({49:0,221:1,207:1,95:2,86:3,72:3,76:4,90:4,50:5,74:6})[j];
   if(conf!==undefined){calcUI(conf);$('calcbox').open=true;$p.scrollTop=0;
   if([0,2,3,4,5].includes(conf)){$('bore').value=calcValues[conf][0];$('od').value=calcValues[conf][1];$('od').oninput()}}
  }return}
 if(k==='d'&&mode===3&&[0,1,2].includes(j)){decView=j;page();return}
 if(k==='g'){category=j;side();return}
 if(k==='s'){mode=1;step=j;phase=0}
 if(k==='t'){mode=2;test=j;phase=j===10?0:1}
 if(k==='m'){mode=j;phase=mode===0?.58:mode===2&&test===10?0:1}
 page();
 if(k==='s'){manual=true;play()}
};
window.addEventListener('hashchange',()=>{if(location.hash==='#dec'){decView=1;window.lab('m3')}});
$('help').onclick=()=>$('helpbox').showModal();
$('cam').onchange=()=>fit();
$('ghost').onclick=()=>{ghost=!ghost;progress()};
$('clip').onclick=()=>{clip=!clip;controls();arrange()};
$('shell').onclick=()=>{hide=!hide;if(selected>=0&&cover.includes(selected)){solo=false;selected=-1;focusLabel()}progress();fit(false)};
$('reset').onclick=()=>{stop();$('cam').value='default';selected=-1;solo=hide=ghost=clip=false;clipAt=.5;focusLabel();controls();arrange();fit()};
let down;
el.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);
el.addEventListener('pointerup',e=>{
 if(!down||e.button!==0||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;
 const r=el.getBoundingClientRect(),ray=new T.Raycaster();
 ray.setFromCamera(new T.Vector2((e.clientX-r.left)*2/r.width-1,1-(e.clientY-r.top)*2/r.height),cam);
 let hit=ray.intersectObjects(meshes.filter(m=>m.visible),false).filter(x=>!clip||plane.distanceToPoint(x.point)>=0);
 let x=hit.find(h=>!h.object.material.transparent)||hit[0];if(x)select(x.object.userData.id);else lab('clear')
});
window.addEventListener('keydown',e=>{
 if($('helpbox').open||['SELECT','INPUT','TEXTAREA'].includes(e.target.tagName))return;
 if(e.key==='Escape')lab('clear');
 if(e.key===' '&&mode!==3){e.preventDefault();play()}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();lab(e.key==='ArrowLeft'?'prev':'next')}
});
// INCLUDE_ROUTE
try{await decode();if(decView)window.lab('m3');else gotoRoute(47);new ResizeObserver(()=>fit(false)).observe(ui);$('load').remove()}
catch(e){$('load').textContent='加载失败。请用新版 Chrome 或 Edge 打开，确认启用了 WebGL。'+e.message;console.error(e)}
