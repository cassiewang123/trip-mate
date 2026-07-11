// 目的地数据：国家 / 省（州）/ 城市三级
// 每个城市包含 title / stay / transport / food / route / hotels
// 同时记录每条目的地对应的快速预算基础单价（basePrice / 天 / 人）

import type { DestinationOption } from '../../shared/types.js';

export type RouteDay = {
  title: string;
  morning: string;
  afternoon: string;
  evening: string;
  meals?: string[]; // 当日餐饮推荐
  tips?: string[]; // 当日特别提醒
};

export type Hotel = {
  name: string;
  area: string;
  price: string;
  fit: string[]; // 适合的偏好标签
  basePrice: number; // 单晚基础价（CNY），用于生成各平台比价
  highlights: string[]; // 酒店亮点
};

export type CityProfile = {
  title: string;
  stay: string;
  transport: string;
  food: string;
  basePrice: number; // 单日单人基础价（CNY）
  route: RouteDay[];
  hotels: Hotel[];
};

export type DestinationData = Record<
  string, // country
  Record<string, // province
    Record<string, CityProfile>> // city
>;

export const destinationData: DestinationData = {
  中国: {
    云南: {
      昆明: {
        title: '昆明城市慢游',
        stay: '建议住南屏街、翠湖或塘子巷附近，步行和地铁衔接都方便。',
        transport: '市内以地铁和网约车为主，滇池和石林建议包车或一日游车。',
        food: '过桥米线、汽锅鸡、菌菇火锅、鲜花饼和本地咖啡。',
        basePrice: 880,
        route: [
          { title: '抵达昆明与南屏街', morning: '抵达后入住南屏街或翠湖附近酒店。', afternoon: '逛南屏街、祥云街，适应海拔和城市节奏。', evening: '晚餐安排过桥米线或汽锅鸡，早点休息。' },
          { title: '翠湖与陆军讲武堂', morning: '翠湖公园散步，顺路参观云南陆军讲武堂。', afternoon: '去云南大学老校区和文化巷，安排咖啡馆休整。', evening: '南强街夜市吃小吃，控制步行强度。' },
          { title: '滇池与西山', morning: '前往海埂大坝看滇池，冬季可观鸥。', afternoon: '乘索道或车上西山，俯瞰滇池全景。', evening: '回市区吃菌菇火锅。' },
          { title: '石林或斗南花市', morning: '体力充足选石林半日游，偏轻松选斗南花市。', afternoon: '回市区整理伴手礼，预留机动时间。', evening: '选择酒店附近餐厅，避免远距离折返。' },
        ],
        hotels: [
          { name: '昆明中心假日酒店', area: '南屏街商圈', price: '¥520-760 / 晚', fit: ['独行安全', '美食探店', '慢节奏'], basePrice: 640, highlights: ['南屏街核心位置', '地铁直达', '含双早'] },
          { name: '翠湖宾馆', area: '翠湖公园', price: '¥980-1,480 / 晚', fit: ['高端酒店', '摄影机位', '慢节奏'], basePrice: 1230, highlights: ['翠湖公园湖景', '历史建筑', '米其林餐厅'] },
          { name: '昆明索菲特大酒店', area: '环城南路', price: '¥780-1,160 / 晚', fit: ['高端酒店', '独行安全'], basePrice: 970, highlights: ['法式奢华', '环城南路地铁', '高空泳池'] },
        ],
      },
      大理: {
        title: '大理洱海度假',
        stay: '想热闹住古城外侧，想看海住才村、龙龛或双廊，独行建议优先选择夜间返回方便的区域。',
        transport: '洱海西线适合骑行和短途打车，东线建议包车，避免连续环湖疲劳。',
        food: '白族砂锅鱼、乳扇、喜洲粑粑、野生菌和海景咖啡。',
        basePrice: 880,
        route: [
          { title: '大理古城与人民路', morning: '抵达后入住古城或洱海西线酒店。', afternoon: '逛人民路、复兴路和床单厂艺术区。', evening: '古城晚餐，选择白族菜或庭院餐厅。' },
          { title: '龙龛码头与洱海骑行', morning: '龙龛码头看日出或晨雾，沿生态廊道骑行。', afternoon: '才村到磻溪 S 弯，安排咖啡馆休息。', evening: '回酒店看洱海夕色，少排夜间转场。' },
          { title: '喜洲古镇与扎染', morning: '喜洲古镇逛严家大院、转角楼。', afternoon: '做扎染体验，吃喜洲粑粑。', evening: '回古城或海边餐厅用餐。' },
          { title: '双廊与小普陀', morning: '包车走洱海东线，停靠双廊和挖色。', afternoon: '小普陀拍照，避开正午强光。', evening: '返回酒店，整理返程或转丽江。' },
        ],
        hotels: [
          { name: '大理实力希尔顿酒店', area: '感通片区', price: '¥760-1,180 / 晚', fit: ['独行安全', '高端酒店'], basePrice: 970, highlights: ['苍山景观', '感通别墅区', '含接驳'] },
          { name: '大理古城英迪格酒店', area: '古城周边', price: '¥900-1,500 / 晚', fit: ['美食探店', '慢节奏', '高端酒店'], basePrice: 1200, highlights: ['白族庭院设计', '古城步行5分钟', '精品度假'] },
          { name: '双廊海景民宿精选', area: '双廊洱海边', price: '¥680-1,280 / 晚', fit: ['摄影机位', '慢节奏'], basePrice: 980, highlights: ['洱海一线海景', '双廊艺术区', '观景露台'] },
        ],
      },
      丽江: {
        title: '丽江雪山古城',
        stay: '喜欢安静住束河，想逛街住大研古城边缘，雪山日建议选择接送方便的酒店。',
        transport: '古城区域步行为主，玉龙雪山建议预约门票和接送，避免临时排队。',
        food: '腊排骨火锅、纳西烤鱼、鸡豆凉粉、鲜花饼和雪山咖啡。',
        basePrice: 880,
        route: [
          { title: '抵达丽江与束河', morning: '抵达后入住束河或古城边缘。', afternoon: '束河古镇慢逛，适应海拔。', evening: '吃腊排骨火锅，早点休息。' },
          { title: '玉龙雪山与蓝月谷', morning: '早起前往玉龙雪山，按预约时段乘索道。', afternoon: '蓝月谷轻松拍照，注意防晒和保暖。', evening: '返回酒店，避免安排夜间高强度活动。' },
          { title: '大研古城与木府', morning: '逛大研古城、木府和四方街。', afternoon: '找屋顶咖啡馆看古城全景。', evening: '古城晚餐后回酒店休整。' },
          { title: '白沙古镇与玉湖村', morning: '去白沙古镇看壁画和雪山街景。', afternoon: '玉湖村轻徒步或骑马体验。', evening: '返回束河用餐，整理返程。' },
        ],
        hotels: [
          { name: '丽江铂尔曼度假酒店', area: '束河古镇', price: '¥880-1,480 / 晚', fit: ['独行安全', '高端酒店', '慢节奏'], basePrice: 1180, highlights: ['束河度假', '雪山景观', '法式服务'] },
          { name: '丽江古城英迪格酒店', area: '大研古城南门', price: '¥1,000-1,680 / 晚', fit: ['美食探店', '高端酒店'], basePrice: 1340, highlights: ['古城南门步行', '纳西庭院', '精品设计'] },
          { name: '白沙设计民宿精选', area: '白沙古镇', price: '¥520-980 / 晚', fit: ['摄影机位', '轻户外', '慢节奏'], basePrice: 750, highlights: ['白沙雪山街景', '设计师民宿', '性价比高'] },
        ],
      },
      香格里拉: {
        title: '香格里拉秘境',
        stay: '建议住独克宗古城附近，方便步行和包车出发，海拔较高需适应。',
        transport: '市内步行为主，普达措和梅里雪山建议包车或跟团。',
        food: '酥油茶、糌粑、牦牛肉火锅、藏式酸奶和青稞酒。',
        basePrice: 950,
        route: [
          { title: '抵达与独克宗古城', morning: '抵达后入住独克宗古城附近。', afternoon: '逛古城、龟山公园转经筒。', evening: '吃牦牛肉火锅，早点休息适应海拔。' },
          { title: '普达措国家公园', morning: '前往普达措，走属都湖栈道。', afternoon: '继续游览碧塔海或返程休整。', evening: '回古城晚餐。' },
          { title: '松赞林寺与纳帕海', morning: '参观松赞林寺，感受藏传佛教文化。', afternoon: '纳帕海环湖或骑马。', evening: '古城藏式餐厅用餐。' },
        ],
        hotels: [
          { name: '香格里拉松赞林卡酒店', area: '松赞林寺旁', price: '¥1,800-3,200 / 晚', fit: ['高端酒店', '摄影机位', '慢节奏'], basePrice: 2500, highlights: ['松赞林寺景观', '藏式精品', '含接送'] },
          { name: '独克宗古城精品客栈', area: '独克宗古城', price: '¥480-880 / 晚', fit: ['美食探店', '独行安全'], basePrice: 680, highlights: ['古城步行', '藏式庭院', '性价比高'] },
          { name: '香格里拉大酒店', area: '市区', price: '¥680-1,180 / 晚', fit: ['独行安全', '慢节奏'], basePrice: 930, highlights: ['市区便利', '供氧房', '商务舒适'] },
        ],
      },
    },
    北京: {
      北京: {
        title: '北京古都文化',
        stay: '建议住前门、王府井或东直门，地铁和餐饮都方便。',
        transport: '市内以地铁为主，长城和颐和园可包车或公交。',
        food: '北京烤鸭、炸酱面、卤煮、豆汁焦圈和涮羊肉。',
        basePrice: 1100,
        route: [
          { title: '天安门与故宫', morning: '早起看升旗，逛天安门广场。', afternoon: '故宫深度游，从午门进神武门出。', evening: '王府井或前门吃烤鸭。' },
          { title: '长城一日', morning: '前往慕田峪或八达岭长城。', afternoon: '继续爬长城或返程。', evening: '回市区吃涮羊肉。' },
          { title: '颐和园与圆明园', morning: '颐和园昆明湖和长廊。', afternoon: '圆明园或清华北大校园。', evening: '五道营胡同或南锣鼓巷。' },
          { title: '天坛与798', morning: '天坛公园和祈年殿。', afternoon: '798艺术区或三里屯。', evening: '整理伴手礼准备返程。' },
        ],
        hotels: [
          { name: '北京王府井希尔顿酒店', area: '王府井', price: '¥1,200-2,200 / 晚', fit: ['独行安全', '高端酒店', '美食探店'], basePrice: 1700, highlights: ['王府井核心', '地铁直达', '商务五星'] },
          { name: '北京前门院子酒店', area: '前门', price: '¥880-1,580 / 晚', fit: ['摄影机位', '慢节奏', '高端酒店'], basePrice: 1230, highlights: ['胡同四合院', '前门步行', '精品设计'] },
          { name: '北京东直门智选假日酒店', area: '东直门', price: '¥580-980 / 晚', fit: ['独行安全', '美食探店'], basePrice: 780, highlights: ['机场快轨直达', '性价比', '交通便利'] },
        ],
      },
    },
    上海: {
      上海: {
        title: '上海都市风情',
        stay: '建议住南京西路、人民广场或外滩附近，购物和地铁都方便。',
        transport: '市内以地铁为主，迪士尼和朱家角可地铁或专车。',
        food: '小笼包、生煎、本帮菜、蟹壳黄和咖啡馆。',
        basePrice: 1200,
        route: [
          { title: '外滩与南京路', morning: '外滩看万国建筑，沿江散步。', afternoon: '南京路步行街购物。', evening: '陆家嘴看夜景或坐游船。' },
          { title: '豫园与城隍庙', morning: '豫园和城隍庙吃小吃。', afternoon: '田子坊或新天地逛文艺街区。', evening: '法租界咖啡馆或酒吧。' },
          { title: '迪士尼或朱家角', morning: '迪士尼全天或朱家角古镇。', afternoon: '继续游玩或返程。', evening: '回市区吃本帮菜。' },
          { title: '武康路与安福路', morning: '武康路安福路 Citywalk。', afternoon: '静安寺和愚园路。', evening: '整理伴手礼返程。' },
        ],
        hotels: [
          { name: '上海外滩华尔道夫酒店', area: '外滩', price: '¥2,500-4,800 / 晚', fit: ['高端酒店', '摄影机位', '慢节奏'], basePrice: 3650, highlights: ['外滩江景', '历史建筑', '顶奢'] },
          { name: '上海静安香格里拉', area: '静安寺', price: '¥1,500-2,800 / 晚', fit: ['高端酒店', '美食探店', '独行安全'], basePrice: 2150, highlights: ['静安核心', '商场连通', '商务五星'] },
          { name: '上海人民广场智选假日', area: '人民广场', price: '¥680-1,180 / 晚', fit: ['独行安全', '美食探店'], basePrice: 930, highlights: ['人民广场地铁', '性价比', '交通便利'] },
        ],
      },
    },
    重庆: {
      重庆: {
        title: '重庆山城火锅',
        stay: '建议住解放碑、洪崖洞或观音桥，夜景和美食集中。',
        transport: '市内以地铁和轻轨为主，李子坝和长江索道为特色线路。',
        food: '重庆火锅、小面、酸辣粉、毛血旺和江湖菜。',
        basePrice: 850,
        route: [
          { title: '解放碑与洪崖洞', morning: '解放碑商圈逛吃。', afternoon: '洪崖洞和千厮门大桥。', evening: '看洪崖洞夜景吃火锅。' },
          { title: '磁器口与李子坝', morning: '磁器口古镇吃小面。', afternoon: '李子坝轻轨穿楼拍照。', evening: '观音桥夜市。' },
          { title: '长江索道与南山', morning: '长江索道过江。', afternoon: '南山一棵树看全景。', evening: '南山火锅或泉水鸡。' },
          { title: '武隆或大足石刻', morning: '武隆天坑或大足石刻一日。', afternoon: '继续游玩或返程。', evening: '回市区整理返程。' },
        ],
        hotels: [
          { name: '重庆解放碑威斯汀', area: '解放碑', price: '¥1,200-2,200 / 晚', fit: ['高端酒店', '摄影机位', '独行安全'], basePrice: 1700, highlights: ['解放碑核心', '高空泳池', '夜景'] },
          { name: '重庆尼依格罗酒店', area: '解放碑 IFS', price: '¥1,800-3,200 / 晚', fit: ['高端酒店', '美食探店'], basePrice: 2500, highlights: ['IFS顶层', '江景', '奢华'] },
          { name: '洪崖洞江景民宿精选', area: '洪崖洞', price: '¥480-880 / 晚', fit: ['摄影机位', '慢节奏'], basePrice: 680, highlights: ['江景房', '洪崖洞步行', '性价比'] },
        ],
      },
    },
    四川: {
      成都: {
        title: '成都慢生活',
        stay: '建议住春熙路、太古里或宽窄巷子附近，美食和地铁集中。',
        transport: '市内以地铁为主，都江堰和熊猫基地可包车或公交。',
        food: '火锅、串串、担担面、龙抄手和盖碗茶。',
        basePrice: 900,
        route: [
          { title: '宽窄巷子与人民公园', morning: '宽窄巷子逛吃。', afternoon: '人民公园喝茶掏耳朵。', evening: '吃火锅看变脸。' },
          { title: '熊猫基地与太古里', morning: '大熊猫繁育基地看熊猫。', afternoon: '太古里和 IFS 逛街。', evening: '春熙路吃串串。' },
          { title: '都江堰与青城山', morning: '都江堰水利工程。', afternoon: '青城山前山轻徒步。', evening: '回市区吃川菜。' },
          { title: '武侯祠与锦里', morning: '武侯祠和锦里古街。', afternoon: '杜甫草堂或九眼桥。', evening: '九眼桥酒吧街。' },
        ],
        hotels: [
          { name: '成都太古里博舍', area: '太古里', price: '¥1,800-3,200 / 晚', fit: ['高端酒店', '美食探店', '摄影机位'], basePrice: 2500, highlights: ['太古里内', '设计型', '奢华精品'] },
          { name: '成都群力君悦酒店', area: '春熙路', price: '¥1,200-2,200 / 晚', fit: ['高端酒店', '独行安全'], basePrice: 1700, highlights: ['春熙路核心', '商务五星', '地铁直达'] },
          { name: '宽窄巷子精品民宿', area: '宽窄巷子', price: '¥480-880 / 晚', fit: ['慢节奏', '摄影机位'], basePrice: 680, highlights: ['川西院落', '宽窄步行', '性价比'] },
        ],
      },
    },
    广东: {
      广州: {
        title: '广州美食之旅',
        stay: '建议住北京路、天河或珠江新城，购物和美食集中。',
        transport: '市内以地铁为主，白云山和长隆可地铁或专车。',
        food: '早茶点心、烧鹅、肠粉、煲仔饭和糖水。',
        basePrice: 950,
        route: [
          { title: '北京路与沙面', morning: '北京路逛吃早茶。', afternoon: '沙面欧式建筑拍照。', evening: '珠江夜游或广州塔。' },
          { title: '陈家祠与上下九', morning: '陈家祠看岭南建筑。', afternoon: '上下九吃老字号。', evening: '天河商圈晚餐。' },
          { title: '白云山或长隆', morning: '白云山登高或长隆乐园。', afternoon: '继续游玩或返程。', evening: '回市区吃烧鹅。' },
          { title: '越秀公园与红专厂', morning: '越秀公园五羊雕塑。', afternoon: '红专厂或 TIT 创意园。', evening: '整理伴手礼返程。' },
        ],
        hotels: [
          { name: '广州四季酒店', area: '珠江新城', price: '¥2,200-3,800 / 晚', fit: ['高端酒店', '摄影机位', '慢节奏'], basePrice: 3000, highlights: ['广州塔江景', '高空泳池', '顶奢'] },
          { name: '广州文华东方酒店', area: '天河', price: '¥1,800-3,200 / 晚', fit: ['高端酒店', '美食探店'], basePrice: 2500, highlights: ['太古汇连通', '米其林餐厅', '奢华'] },
          { name: '北京路精品酒店', area: '北京路', price: '¥580-980 / 晚', fit: ['美食探店', '独行安全'], basePrice: 780, highlights: ['北京路步行', '老城区', '性价比'] },
        ],
      },
      深圳: {
        title: '深圳都市海滨',
        stay: '建议住福田、南山或罗湖，地铁和商圈便利。',
        transport: '市内以地铁为主，东部海滨建议自驾或包车。',
        food: '粤菜、海鲜、潮汕牛肉火锅和港式茶餐厅。',
        basePrice: 980,
        route: [
          { title: '世界之窗与欢乐谷', morning: '世界之窗看微缩景观。', afternoon: '欢乐谷或欢乐海岸。', evening: '欢乐海岸晚餐看演出。' },
          { title: '东部华侨城与大梅沙', morning: '东部华侨城茶溪谷。', afternoon: '大梅沙海滨公园。', evening: '盐田海鲜街。' },
          { title: '深圳湾与蛇口', morning: '深圳湾公园骑行。', afternoon: '蛇口海上世界和文艺街区。', evening: '海上世界晚餐。' },
          { title: '华强北与福田 CBD', morning: '华强北电子市场。', afternoon: '平安金融中心观光。', evening: '购物公园商圈返程。' },
        ],
        hotels: [
          { name: '深圳瑞吉酒店', area: '福田 CBD', price: '¥2,000-3,600 / 晚', fit: ['高端酒店', '摄影机位'], basePrice: 2800, highlights: ['平安金融中心', '高空景观', '顶奢'] },
          { name: '深圳柏悦酒店', area: '福田', price: '¥1,800-3,200 / 晚', fit: ['高端酒店', '美食探店'], basePrice: 2500, highlights: ['CBD核心', '米其林', '设计型'] },
          { name: '南山科技园希尔顿', area: '南山', price: '¥780-1,380 / 晚', fit: ['独行安全', '美食探店'], basePrice: 1080, highlights: ['科技园便利', '商务舒适', '地铁直达'] },
        ],
      },
    },
    浙江: {
      杭州: {
        title: '杭州西湖诗意',
        stay: '建议住西湖周边、湖滨或龙井附近，方便环湖和品茶。',
        transport: '市内以地铁和公交为主，西湖景区建议骑行或步行。',
        food: '西湖醋鱼、东坡肉、龙井虾仁、片儿川和桂花糕。',
        basePrice: 1000,
        route: [
          { title: '西湖环湖', morning: '断桥、白堤、苏堤漫步。', afternoon: '花港观鱼和雷峰塔。', evening: '湖滨看音乐喷泉。' },
          { title: '灵隐寺与龙井', morning: '灵隐寺和飞来峰。', afternoon: '龙井村品茶和九溪。', evening: '河坊街吃小吃。' },
          { title: '西溪湿地或宋城', morning: '西溪湿地摇橹船。', afternoon: '宋城看千古情或继续湿地。', evening: '宋城或回市区。' },
          { title: '千岛湖或乌镇', morning: '千岛湖一日或乌镇水乡。', afternoon: '继续游玩或返程。', evening: '回市区整理返程。' },
        ],
        hotels: [
          { name: '杭州西湖四季酒店', area: '西湖', price: '¥3,500-6,800 / 晚', fit: ['高端酒店', '慢节奏', '摄影机位'], basePrice: 5150, highlights: ['西湖湖景', '江南园林', '顶奢'] },
          { name: '杭州西子湖四季酒店', area: '湖滨', price: '¥1,800-3,200 / 晚', fit: ['高端酒店', '美食探店'], basePrice: 2500, highlights: ['湖滨步行', '商务五星', '江景'] },
          { name: '龙井茶园民宿精选', area: '龙井村', price: '¥680-1,280 / 晚', fit: ['慢节奏', '摄影机位', '美食探店'], basePrice: 980, highlights: ['茶园景观', '龙井品茶', '性价比'] },
        ],
      },
    },
    江苏: {
      南京: {
        title: '南京六朝古都',
        stay: '建议住新街口、夫子庙或玄武湖附近，地铁和美食集中。',
        transport: '市内以地铁为主，中山陵和明孝陵建议公交或包车。',
        food: '盐水鸭、鸭血粉丝汤、小笼包、牛肉锅贴和桂花糖芋苗。',
        basePrice: 880,
        route: [
          { title: '中山陵与明孝陵', morning: '中山陵登台阶。', afternoon: '明孝陵和梅花山。', evening: '夫子庙吃小吃。' },
          { title: '总统府与 1912', morning: '总统府和 1912 街区。', afternoon: '玄武湖环湖。', evening: '狮子桥美食街。' },
          { title: '南京博物院与老门东', morning: '南京博物院。', afternoon: '老门东历史街区。', evening: '秦淮河夜游。' },
          { title: '栖霞山或牛首山', morning: '栖霞山或牛首山一日。', afternoon: '继续游玩或返程。', evening: '回市区整理返程。' },
        ],
        hotels: [
          { name: '南京金奥费尔蒙酒店', area: '河西', price: '¥1,200-2,200 / 晚', fit: ['高端酒店', '独行安全'], basePrice: 1700, highlights: ['河西地标', '高空景观', '商务五星'] },
          { name: '南京夫子庙英迪格', area: '夫子庙', price: '¥980-1,680 / 晚', fit: ['美食探店', '摄影机位'], basePrice: 1330, highlights: ['夫子庙步行', '秦淮河景', '精品设计'] },
          { name: '新街口精品酒店', area: '新街口', price: '¥580-980 / 晚', fit: ['美食探店', '独行安全'], basePrice: 780, highlights: ['新街口核心', '地铁直达', '性价比'] },
        ],
      },
      苏州: {
        title: '苏州园林水乡',
        stay: '建议住观前街、平江路或金鸡湖附近，方便园林和古街游览。',
        transport: '市内以地铁和公交为主，园林集中可步行串联。',
        food: '松鼠桂鱼、响油鳝糊、苏式汤面、生煎和桂花糕。',
        basePrice: 900,
        route: [
          { title: '拙政园与苏州博物馆', morning: '拙政园看园林。', afternoon: '苏州博物馆和忠王府。', evening: '平江路逛吃。' },
          { title: '虎丘与留园', morning: '虎丘塔和剑池。', afternoon: '留园看园林精华。', evening: '观前街吃苏帮菜。' },
          { title: '周庄或同里水乡', morning: '周庄或同里古镇一日。', afternoon: '继续游玩或返程。', evening: '回市区吃苏式汤面。' },
          { title: '金鸡湖与山塘街', morning: '金鸡湖环湖骑行。', afternoon: '山塘街历史街区。', evening: '整理伴手礼返程。' },
        ],
        hotels: [
          { name: '苏州金鸡湖凯宾斯基', area: '金鸡湖', price: '¥1,200-2,200 / 晚', fit: ['高端酒店', '独行安全'], basePrice: 1700, highlights: ['金鸡湖景', '商务五星', '湖景房'] },
          { name: '苏州平江路花间堂', area: '平江路', price: '¥880-1,580 / 晚', fit: ['摄影机位', '慢节奏', '美食探店'], basePrice: 1230, highlights: ['平江路步行', '江南院落', '精品民宿'] },
          { name: '观前街精品酒店', area: '观前街', price: '¥480-880 / 晚', fit: ['美食探店', '独行安全'], basePrice: 680, highlights: ['观前街核心', '性价比', '交通便利'] },
        ],
      },
    },
    福建: {
      厦门: {
        title: '厦门鼓浪屿海滨',
        stay: '建议住中山路、曾厝垵或鼓浪屿，看海和美食都方便。',
        transport: '市内以公交和地铁为主，鼓浪屿需乘船，环岛路适合骑行。',
        food: '沙茶面、海蛎煎、土笋冻、花生汤和海鲜大排档。',
        basePrice: 920,
        route: [
          { title: '鼓浪屿一日', morning: '乘船登鼓浪屿，逛万国建筑。', afternoon: '日光岩和菽庄花园。', evening: '回市区吃海鲜。' },
          { title: '环岛路骑行与曾厝垵', morning: '环岛路骑行看海。', afternoon: '曾厝垵逛文艺小店。', evening: '曾厝垵吃小吃。' },
          { title: '南普陀与厦门大学', morning: '南普陀寺和厦大校园。', afternoon: '胡里山炮台看海。', evening: '中山路步行街。' },
          { title: '集美学村或土楼', morning: '集美学村或南靖土楼一日。', afternoon: '继续游玩或返程。', evening: '回市区整理返程。' },
        ],
        hotels: [
          { name: '厦门康莱德酒店', area: '演武大桥', price: '¥1,800-3,200 / 晚', fit: ['高端酒店', '摄影机位', '慢节奏'], basePrice: 2500, highlights: ['双子塔地标', '海景房', '顶奢'] },
          { name: '鼓浪屿历史别墅民宿', area: '鼓浪屿', price: '¥680-1,280 / 晚', fit: ['摄影机位', '慢节奏'], basePrice: 980, highlights: ['万国建筑', '海岛体验', '精品民宿'] },
          { name: '中山路精品酒店', area: '中山路', price: '¥480-880 / 晚', fit: ['美食探店', '独行安全'], basePrice: 680, highlights: ['中山路步行', '性价比', '交通便利'] },
        ],
      },
    },
    海南: {
      三亚: {
        title: '三亚海岛度假',
        stay: '建议住亚龙湾、海棠湾或三亚湾，看海和度假体验不同。',
        transport: '市内以出租车和网约车为主，景区分散建议包车或自驾。',
        food: '海鲜大餐、椰子鸡、文昌鸡、清补凉和热带水果。',
        basePrice: 1300,
        route: [
          { title: '亚龙湾海滩', morning: '亚龙湾沙滩戏水。', afternoon: '亚龙湾热带天堂公园。', evening: '亚龙湾吃海鲜。' },
          { title: '蜈支洲岛一日', morning: '乘船登蜈支洲岛。', afternoon: '潜水或环岛电瓶车。', evening: '回市区吃椰子鸡。' },
          { title: '南山寺与天涯海角', morning: '南山寺看海上观音。', afternoon: '天涯海角或大小洞天。', evening: '三亚湾看日落。' },
          { title: '海棠湾与免税店', morning: '海棠湾沙滩或免税购物。', afternoon: '继续购物或返程。', evening: '整理伴手礼返程。' },
        ],
        hotels: [
          { name: '三亚亚特兰蒂斯酒店', area: '海棠湾', price: '¥2,800-5,800 / 晚', fit: ['高端酒店', '慢节奏', '美食探店'], basePrice: 4300, highlights: ['水世界水族馆', '海棠湾', '亲子度假'] },
          { name: '三亚亚龙湾丽思卡尔顿', area: '亚龙湾', price: '¥2,200-4,200 / 晚', fit: ['高端酒店', '摄影机位', '慢节奏'], basePrice: 3200, highlights: ['亚龙湾私滩', '奢华度假', '海景房'] },
          { name: '三亚湾海景公寓', area: '三亚湾', price: '¥480-980 / 晚', fit: ['美食探店', '独行安全'], basePrice: 730, highlights: ['三亚湾日落', '公寓式', '性价比'] },
        ],
      },
      海口: {
        title: '海口骑楼椰风',
        stay: '建议住骑楼老街、国贸或西海岸，美食和海景各有特色。',
        transport: '市内以公交和网约车为主，火山口和东寨港可包车。',
        food: '海南粉、抱罗粉、椰子饭、文昌鸡和老爸茶。',
        basePrice: 850,
        route: [
          { title: '骑楼老街与海口湾', morning: '骑楼老街逛吃海南粉。', afternoon: '海口湾和世纪大桥。', evening: '老爸茶馆体验。' },
          { title: '火山口与东寨港', morning: '火山口地质公园。', afternoon: '东寨港红树林。', evening: '回市区吃文昌鸡。' },
          { title: '假日海滩与西海岸', morning: '假日海滩看海。', afternoon: '西海岸带状公园。', evening: '海鲜大排档晚餐。' },
          { title: '海南省博物馆与万绿园', morning: '海南省博物馆。', afternoon: '万绿园散步。', evening: '整理伴手礼返程。' },
        ],
        hotels: [
          { name: '海口香格里拉大酒店', area: '西海岸', price: '¥980-1,880 / 晚', fit: ['高端酒店', '独行安全', '慢节奏'], basePrice: 1430, highlights: ['西海岸海景', '商务五星', '含早'] },
          { name: '海口骑楼老街精品酒店', area: '骑楼老街', price: '¥480-880 / 晚', fit: ['美食探店', '摄影机位'], basePrice: 680, highlights: ['骑楼步行', '南洋风情', '性价比'] },
          { name: '国贸商务酒店', area: '国贸', price: '¥380-680 / 晚', fit: ['独行安全', '美食探店'], basePrice: 530, highlights: ['国贸商圈', '性价比', '交通便利'] },
        ],
      },
    },
    广西: {
      桂林: {
        title: '桂林山水甲天下',
        stay: '建议住市中心、两江四湖或阳朔西街，看山和夜游都方便。',
        transport: '市内以公交和网约车为主，漓江和龙脊建议包车或跟团。',
        food: '桂林米粉、啤酒鱼、田螺酿、荔浦芋扣肉和油茶。',
        basePrice: 880,
        route: [
          { title: '象鼻山与两江四湖', morning: '象鼻山和叠彩山。', afternoon: '靖江王城和独秀峰。', evening: '两江四湖夜游。' },
          { title: '漓江竹筏到阳朔', morning: '漓江竹筏或游船到阳朔。', afternoon: '阳朔西街逛吃。', evening: '印象刘三姐演出。' },
          { title: '阳朔十里画廊', morning: '十里画廊骑行。', afternoon: '遇龙河竹筏漂流。', evening: '西街吃啤酒鱼。' },
          { title: '龙脊梯田一日', morning: '龙脊梯田看金坑。', afternoon: '继续游玩或返程。', evening: '回市区整理返程。' },
        ],
        hotels: [
          { name: '桂林香格里拉大酒店', area: '市中心', price: '¥980-1,880 / 晚', fit: ['高端酒店', '独行安全'], basePrice: 1430, highlights: ['漓江景观', '商务五星', '含早'] },
          { name: '阳朔悦榕庄', area: '阳朔遇龙河', price: '¥2,200-4,200 / 晚', fit: ['高端酒店', '摄影机位', '慢节奏'], basePrice: 3200, highlights: ['遇龙河景', '奢华度假', '私密'] },
          { name: '阳朔西街精品民宿', area: '阳朔西街', price: '¥380-780 / 晚', fit: ['美食探店', '独行安全'], basePrice: 580, highlights: ['西街步行', '性价比', '便利'] },
        ],
      },
    },
    西藏: {
      拉萨: {
        title: '拉萨日光圣城',
        stay: '建议住八廓街、大昭寺或布达拉宫附近，步行和适应海拔方便。',
        transport: '市内以步行为主，纳木错和羊湖建议包车或跟团。',
        food: '酥油茶、甜茶、藏面、糌粑和牦牛肉。',
        basePrice: 1100,
        route: [
          { title: '布达拉宫与大昭寺', morning: '布达拉宫预约参观。', afternoon: '大昭寺和八廓街转经。', evening: '吃藏餐看夜景。' },
          { title: '罗布林卡与色拉寺', morning: '罗布林卡看夏宫。', afternoon: '色拉寺看辩经。', evening: '甜茶馆体验。' },
          { title: '纳木错一日', morning: '前往纳木错看圣湖。', afternoon: '继续游玩或返程。', evening: '回市区休整。' },
          { title: '羊卓雍措或扎基寺', morning: '羊卓雍措一日或扎基寺。', afternoon: '继续游玩或返程。', evening: '整理伴手礼返程。' },
        ],
        hotels: [
          { name: '拉萨瑞吉度假酒店', area: '布达拉宫附近', price: '¥1,800-3,200 / 晚', fit: ['高端酒店', '慢节奏', '摄影机位'], basePrice: 2500, highlights: ['布达拉宫景观', '藏式奢华', '供氧房'] },
          { name: '八廓街藏式精品客栈', area: '八廓街', price: '¥580-980 / 晚', fit: ['美食探店', '摄影机位', '独行安全'], basePrice: 780, highlights: ['八廓街步行', '藏式院落', '性价比'] },
          { name: '拉萨洲际天堂大饭店', area: '江苏路', price: '¥880-1,580 / 晚', fit: ['独行安全', '高端酒店'], basePrice: 1230, highlights: ['供氧房', '商务五星', '交通便利'] },
        ],
      },
    },
    山东: {
      青岛: {
        title: '青岛海滨啤酒',
        stay: '建议住栈桥、五四广场或八大关，看海和啤酒节都方便。',
        transport: '市内以地铁和公交为主，崂山建议包车或公交。',
        food: '海鲜、啤酒、辣炒蛤蜊、鲅鱼水饺和排骨米饭。',
        basePrice: 880,
        route: [
          { title: '栈桥与八大关', morning: '栈桥和海上皇宫。', afternoon: '八大关看万国建筑。', evening: '啤酒街喝啤酒吃海鲜。' },
          { title: '五四广场与奥帆中心', morning: '五四广场和音乐广场。', afternoon: '奥帆中心和情人坝。', evening: '五四广场看灯光秀。' },
          { title: '崂山一日', morning: '崂山太清宫和仰口。', afternoon: '继续游玩或返程。', evening: '回市区吃海鲜。' },
          { title: '啤酒博物馆与信号山', morning: '青岛啤酒博物馆。', afternoon: '信号山看红瓦绿树。', evening: '整理伴手礼返程。' },
        ],
        hotels: [
          { name: '青岛海尔洲际酒店', area: '奥帆中心', price: '¥1,200-2,200 / 晚', fit: ['高端酒店', '摄影机位', '独行安全'], basePrice: 1700, highlights: ['奥帆中心海景', '商务五星', '灯光秀'] },
          { name: '青岛八大关宾馆', area: '八大关', price: '¥880-1,580 / 晚', fit: ['慢节奏', '摄影机位'], basePrice: 1230, highlights: ['八大关历史区', '海景房', '经典'] },
          { name: '栈桥精品酒店', area: '栈桥', price: '¥480-880 / 晚', fit: ['美食探店', '独行安全'], basePrice: 680, highlights: ['栈桥步行', '老城区', '性价比'] },
        ],
      },
    },
    湖南: {
      长沙: {
        title: '长沙美食夜生活',
        stay: '建议住五一广场、坡子街或太平街，美食和地铁集中。',
        transport: '市内以地铁为主，岳麓山和橘子洲可地铁或公交。',
        food: '臭豆腐、茶颜悦色、糖油粑粑、湘菜和口味虾。',
        basePrice: 820,
        route: [
          { title: '橘子洲与五一广场', morning: '橘子洲看主席雕像。', afternoon: '五一广场和 IFS。', evening: '坡子街吃臭豆腐。' },
          { title: '岳麓山与岳麓书院', morning: '岳麓山登高。', afternoon: '岳麓书院和大学城。', evening: '太平街逛吃。' },
          { title: '湖南省博物馆与天心阁', morning: '湖南省博物馆看马王堆。', afternoon: '天心阁和都正街。', evening: '文和友吃小龙虾。' },
          { title: '世界之窗或铜官窑', morning: '世界之窗或铜官窑古镇。', afternoon: '继续游玩或返程。', evening: '整理伴手礼返程。' },
        ],
        hotels: [
          { name: '长沙尼依格罗酒店', area: '五一广场 IFS', price: '¥1,500-2,800 / 晚', fit: ['高端酒店', '美食探店', '摄影机位'], basePrice: 2150, highlights: ['IFS顶层', '江景', '奢华'] },
          { name: '长沙瑞吉酒店', area: '运达中央广场', price: '¥1,800-3,200 / 晚', fit: ['高端酒店', '慢节奏'], basePrice: 2500, highlights: ['商务五星', '奢华服务', '地铁直达'] },
          { name: '五一广场精品酒店', area: '五一广场', price: '¥480-880 / 晚', fit: ['美食探店', '独行安全'], basePrice: 680, highlights: ['五一广场核心', '性价比', '夜生活便利'] },
        ],
      },
    },
    陕西: {
      西安: {
        title: '西安千年古都',
        stay: '建议住钟楼、回民街或大雁塔附近，美食和地铁集中。',
        transport: '市内以地铁为主，兵马俑和华山建议包车或高铁。',
        food: '肉夹馍、羊肉泡馍、凉皮、biangbiang 面和胡辣汤。',
        basePrice: 900,
        route: [
          { title: '钟楼与回民街', morning: '钟楼和鼓楼。', afternoon: '回民街吃小吃。', evening: '城墙骑行。' },
          { title: '兵马俑一日', morning: '秦始皇兵马俑。', afternoon: '华清宫或继续参观。', evening: '回市区吃泡馍。' },
          { title: '大雁塔与大唐不夜城', morning: '大雁塔和大慈恩寺。', afternoon: '陕西历史博物馆。', evening: '大唐不夜城看夜景。' },
          { title: '华山一日', morning: '华山登高（缆车或徒步）。', afternoon: '继续游玩或返程。', evening: '回市区整理返程。' },
        ],
        hotels: [
          { name: '西安索菲特传奇酒店', area: '钟楼', price: '¥1,500-2,800 / 晚', fit: ['高端酒店', '美食探店', '摄影机位'], basePrice: 2150, highlights: ['钟楼核心', '历史建筑', '奢华'] },
          { name: '西安丽思卡尔顿', area: '高新', price: '¥1,800-3,200 / 晚', fit: ['高端酒店', '独行安全'], basePrice: 2500, highlights: ['高新区', '商务五星', '奢华服务'] },
          { name: '大雁塔精品民宿', area: '大雁塔', price: '¥480-880 / 晚', fit: ['美食探店', '摄影机位'], basePrice: 680, highlights: ['大雁塔步行', '性价比', '夜景便利'] },
        ],
      },
    },
    湖北: {
      武汉: {
        title: '武汉江城樱花',
        stay: '建议住江汉路、户部巷或光谷，美食和地铁集中。',
        transport: '市内以地铁为主，黄鹤楼和东湖可公交或地铁。',
        food: '热干面、豆皮、鸭脖、武昌鱼和排骨藕汤。',
        basePrice: 820,
        route: [
          { title: '黄鹤楼与户部巷', morning: '黄鹤楼看江景。', afternoon: '户部巷吃小吃。', evening: '长江大桥看夜景。' },
          { title: '东湖与武汉大学', morning: '东湖骑行或游船。', afternoon: '武汉大学看樱花（季节）。', evening: '江汉路步行街。' },
          { title: '归元寺与汉口江滩', morning: '归元寺祈福。', afternoon: '汉口江滩和租界建筑。', evening: '吉庆街吃夜宵。' },
          { title: '光谷或木兰天池', morning: '光谷步行街或木兰天池。', afternoon: '继续游玩或返程。', evening: '整理伴手礼返程。' },
        ],
        hotels: [
          { name: '武汉万达瑞华酒店', area: '楚河汉街', price: '¥1,500-2,800 / 晚', fit: ['高端酒店', '摄影机位', '美食探店'], basePrice: 2150, highlights: ['汉街核心', '奢华', '江景'] },
          { name: '武汉光谷希尔顿', area: '光谷', price: '¥980-1,880 / 晚', fit: ['高端酒店', '独行安全'], basePrice: 1430, highlights: ['光谷核心', '商务五星', '含早'] },
          { name: '江汉路精品酒店', area: '江汉路', price: '¥480-880 / 晚', fit: ['美食探店', '独行安全'], basePrice: 680, highlights: ['江汉路步行', '性价比', '老城区'] },
        ],
      },
    },
  },
  日本: {
    关西: {
      大阪: {
        title: '大阪美食购物',
        stay: '首次来大阪建议住难波、心斋桥或梅田，购物和交通效率最高。',
        transport: '市内以地铁为主，京都奈良可当天往返，环球影城日建议住近 JR 线。',
        food: '大阪烧、章鱼烧、串炸、拉面、黑门市场海鲜和甜品。',
        basePrice: 1280,
        route: [
          { title: '难波与道顿堀', morning: '抵达后入住难波或梅田酒店。', afternoon: '逛心斋桥、橘子街和法善寺横丁。', evening: '道顿堀安排大阪烧和章鱼烧。' },
          { title: '大阪城与中之岛', morning: '参观大阪城公园和天守阁外观。', afternoon: '中之岛美术馆或咖啡馆休整。', evening: '梅田蓝天大厦看夜景。' },
          { title: '环球影城', morning: '提前入园，优先热门项目。', afternoon: '按排队情况安排园区餐饮和演出。', evening: '返回酒店，避免再排购物行程。' },
          { title: '黑门市场与购物', morning: '黑门市场早餐和海鲜小吃。', afternoon: '高岛屋、阪急或奥特莱斯购物。', evening: '最后一晚安排居酒屋或寿喜烧。' },
        ],
        hotels: [
          { name: '大阪难波东方酒店', area: '难波', price: '¥850-1,250 / 晚', fit: ['美食探店', '独行安全'], basePrice: 1050, highlights: ['难波地铁直达', '心斋桥步行', '商务舒适'] },
          { name: '大阪洲际酒店', area: '梅田', price: '¥2,200-3,600 / 晚', fit: ['高端酒店', '慢节奏'], basePrice: 2900, highlights: ['梅田地标', '高层景观', '五星奢华'] },
          { name: '环球影城港口酒店', area: 'USJ 周边', price: '¥1,100-1,900 / 晚', fit: ['独行安全', '慢节奏'], basePrice: 1500, highlights: ['USJ步行可达', '主题房', '含早'] },
        ],
      },
      京都: {
        title: '京都古都文化',
        stay: '建议住四条河原町、乌丸御池或京都站，兼顾餐饮、公交和铁路。',
        transport: '公交、地铁和步行结合，热门寺社尽量早去，减少人流影响。',
        food: '怀石料理、汤豆腐、抹茶甜品、鳗鱼饭和町屋咖啡。',
        basePrice: 1280,
        route: [
          { title: '清水寺与二年坂', morning: '清水寺开门后进入，避开人流高峰。', afternoon: '三年坂、二年坂、八坂庚申堂慢逛。', evening: '祇园或先斗町晚餐。' },
          { title: '伏见稻荷与锦市场', morning: '伏见稻荷大社拍千本鸟居。', afternoon: '锦市场小吃和新京极商店街。', evening: '鸭川散步，安排町屋餐厅。' },
          { title: '岚山一日', morning: '竹林小径和天龙寺。', afternoon: '渡月桥、嵯峨野小火车或保津川。', evening: '回四条河原町用餐。' },
          { title: '金阁寺与北山', morning: '金阁寺和龙安寺。', afternoon: '北山咖啡馆或京都府立植物园。', evening: '整理伴手礼，准备返程。' },
        ],
        hotels: [
          { name: '京都三井豪华精选酒店', area: '二条城', price: '¥4,800-7,500 / 晚', fit: ['高端酒店', '慢节奏'], basePrice: 6150, highlights: ['二条城旁', '百年建筑', '顶奢'] },
          { name: '京都十字酒店', area: '河原町', price: '¥1,200-2,000 / 晚', fit: ['美食探店', '独行安全'], basePrice: 1600, highlights: ['河原町核心', '设计型', '四条商圈'] },
          { name: '京都町屋旅宿精选', area: '祇园 / 东山', price: '¥1,000-2,200 / 晚', fit: ['摄影机位', '慢节奏'], basePrice: 1600, highlights: ['百年町屋改造', '祇园/东山', '和式体验'] },
        ],
      },
      奈良: {
        title: '奈良古寺小鹿',
        stay: '奈良适合住近铁奈良站或奈良公园周边，步行可达核心景点。',
        transport: '近铁奈良站比 JR 站更接近核心景区，城市内以步行和公交为主。',
        food: '柿叶寿司、釜饭、和菓子、奈良渍和町屋咖啡。',
        basePrice: 1280,
        route: [
          { title: '奈良公园与东大寺', morning: '近铁奈良站出发，步行到奈良公园。', afternoon: '参观东大寺、二月堂和若草山脚。', evening: '回站前商店街用餐。' },
          { title: '春日大社与町屋', morning: '春日大社参拜，沿石灯笼步道慢行。', afternoon: '奈良町逛老宅、杂货和甜品店。', evening: '选择釜饭或柿叶寿司。' },
          { title: '宇治或法隆寺延伸', morning: '偏美食选宇治抹茶，偏文化选法隆寺。', afternoon: '返回奈良取行李。', evening: '转大阪或京都。' },
        ],
        hotels: [
          { name: '奈良 JW 万豪酒店', area: '新大宫', price: '¥1,800-2,800 / 晚', fit: ['高端酒店', '独行安全'], basePrice: 2300, highlights: ['新大宫站旁', '国际五星', '含泳池'] },
          { name: '奈良和鹿彩别邸', area: '奈良公园', price: '¥1,100-1,900 / 晚', fit: ['慢节奏', '摄影机位'], basePrice: 1500, highlights: ['奈良公园步行', '日式别邸', '私汤'] },
          { name: '近铁奈良站前酒店', area: '近铁奈良站', price: '¥520-850 / 晚', fit: ['美食探店', '轻户外'], basePrice: 685, highlights: ['近铁站直达', '性价比', '商务舒适'] },
        ],
      },
    },
  },
  新西兰: {
    南岛: {
      皇后镇: {
        title: '皇后镇湖区自驾',
        stay: '湖景体验选 Frankton Road，便利性选镇中心，独行自驾建议选择有停车位和前台服务的住宿。',
        transport: '建议自驾，镇中心停车紧张，热门活动提前预订接送。',
        food: 'Fergburger、湖区早午餐、羊排、酒庄餐厅和三文鱼。',
        basePrice: 1680,
        route: [
          { title: '抵达与湖边休整', morning: '抵达皇后镇，取车或酒店接驳。', afternoon: '瓦卡蒂普湖边散步，熟悉镇中心。', evening: '预约湖景餐厅或轻松汉堡晚餐。' },
          { title: '格林诺奇公路', morning: '自驾 Glenorchy Road，停靠 Bennetts Bluff。', afternoon: '格林诺奇栈桥和 Paradise Road 轻徒步。', evening: '回皇后镇，避免夜间山路。' },
          { title: '箭镇与酒庄', morning: '箭镇老街和河边步道。', afternoon: '吉布斯敦酒庄午餐或品酒。', evening: '回公寓简餐或镇中心晚餐。' },
          { title: '高空项目或缆车', morning: '按偏好安排跳伞、喷射艇或 Skyline 缆车。', afternoon: '山顶滑板车或咖啡休整。', evening: '湖边拍蓝调夜景。' },
        ],
        hotels: [
          { name: '皇后镇希尔顿度假酒店', area: 'Kelvin Heights', price: '¥1,450-2,400 / 晚', fit: ['独行安全', '高端酒店'], basePrice: 1925, highlights: ['Kelvin Heights湖景', '含接驳船', '度假村'] },
          { name: 'QT Queenstown', area: '镇中心湖边', price: '¥1,650-2,800 / 晚', fit: ['摄影机位', '高端酒店'], basePrice: 2225, highlights: ['镇中心湖边', '设计型', '高空餐厅'] },
          { name: 'Ramada Queenstown Central', area: '镇中心', price: '¥900-1,450 / 晚', fit: ['美食探店', '轻户外'], basePrice: 1175, highlights: ['镇中心步行', '公寓式', '可做饭'] },
        ],
      },
    },
  },
  芬兰: {
    拉普兰: {
      罗瓦涅米: {
        title: '北欧极光雪境',
        stay: '前后住市区交通型酒店，中段安排玻璃屋或森林木屋，提高极光观测体验。',
        transport: '机场到市区接驳方便，极光和雪地活动建议选含接送产品。',
        food: '三文鱼汤、驯鹿肉、肉桂卷、热红酒和酒店半食宿。',
        basePrice: 2200,
        route: [
          { title: '抵达与北极圈', morning: '抵达罗瓦涅米后入住市区酒店。', afternoon: '圣诞老人村和北极圈邮局。', evening: '市区晚餐，观察极光预报。' },
          { title: '雪地活动', morning: '雪地摩托或哈士奇体验。', afternoon: '回酒店热饮休整，准备夜间活动。', evening: '参加极光追猎团。' },
          { title: '玻璃屋入住', morning: '转入极光玻璃屋或森林木屋。', afternoon: '驯鹿农场或雪鞋轻徒步。', evening: '在房间或营地等待极光。' },
          { title: '博物馆与返程', morning: 'Arktikum 博物馆了解极地文化。', afternoon: '购买伴手礼并前往机场。', evening: '返程或转赫尔辛基。' },
        ],
        hotels: [
          { name: 'Arctic TreeHouse Hotel', area: '圣诞老人村附近', price: '¥3,800-6,800 / 晚', fit: ['高端酒店', '摄影机位'], basePrice: 5300, highlights: ['树屋玻璃顶', '极光观测', '圣诞老人村'] },
          { name: 'Santa Claus Holiday Village', area: '北极圈', price: '¥1,600-2,800 / 晚', fit: ['独行安全', '慢节奏'], basePrice: 2200, highlights: ['北极圈木屋', '含早', '亲子友好'] },
          { name: 'Original Sokos Hotel Vaakuna', area: '罗瓦涅米市中心', price: '¥1,200-1,900 / 晚', fit: ['美食探店', '轻户外'], basePrice: 1550, highlights: ['市中心', '拉普兰主题', '顶楼桑拿'] },
        ],
      },
    },
  },
};

// 解析 "中国|云南|昆明" 为 {country, province, city}
export function parseDestination(value: string): { country: string; province: string; city: string } {
  const [country, province, city] = value.split('|');
  return { country, province, city };
}

// 获取城市档案
export function getCityProfile(country: string, province: string, city: string): CityProfile | null {
  return destinationData?.[country]?.[province]?.[city] ?? null;
}

// 扁平化为下拉选项
export function getDestinationOptions(): DestinationOption[] {
  return Object.entries(destinationData).flatMap(([country, provinces]) =>
    Object.entries(provinces).flatMap(([province, cities]) =>
      Object.keys(cities).map((city) => ({
        label: `${country} / ${province} / ${city}`,
        value: `${country}|${province}|${city}`,
      })),
    ),
  );
}
