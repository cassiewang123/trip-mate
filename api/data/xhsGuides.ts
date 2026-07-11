// 小红书热门攻略示例数据（按城市）

import type { XhsGuide } from '../../shared/types.js';

export const xhsGuides: Record<string, XhsGuide[]> = {
  昆明: [
    { title: '昆明 3 天独行路线：翠湖、滇池、斗南花市', author: '城市慢游笔记', likes: 18420, url: '#', summary: '适合第一次到昆明的人，路线轻松，住宿建议放在南屏街或翠湖。' },
    { title: '一个人去昆明怎么住最方便', author: '独行地图', likes: 15280, url: '#', summary: '对比南屏街、翠湖、塘子巷三个区域，重点看夜间返回和地铁便利度。' },
    { title: '昆明不赶路攻略：咖啡馆和老街清单', author: '阿北旅行中', likes: 13960, url: '#', summary: '把文化巷、云南大学、南强街串成一天，适合慢节奏。' },
    { title: '昆明滇池西山一日怎么排', author: '小程路线库', likes: 11840, url: '#', summary: '上午滇池，下午西山，晚上回市区吃菌菇火锅。' },
    { title: '昆明旅行避坑：交通和住宿位置', author: '自由行研究所', likes: 10690, url: '#', summary: '提醒机场转场、石林一日游和旺季酒店价格。' },
  ],
  大理: [
    { title: '大理一个人看洱海：西线 2 天路线', author: '海边散步', likes: 22410, url: '#', summary: '龙龛、才村、磻溪 S 弯和喜洲串联，适合不自驾。' },
    { title: '大理独行住宿区域怎么选', author: '住哪儿攻略', likes: 19880, url: '#', summary: '古城、才村、双廊优缺点对比，附夜间返回建议。' },
    { title: '喜洲古镇半日慢游攻略', author: '云南慢生活', likes: 17350, url: '#', summary: '扎染、转角楼、喜洲粑粑和咖啡馆安排。' },
    { title: '大理不环湖也好玩的路线', author: '旅行减法', likes: 15120, url: '#', summary: '降低转场，把洱海西线和古城安排得更舒服。' },
    { title: '大理拍照机位和避开人流时间', author: '胶片旅行', likes: 14060, url: '#', summary: '龙龛日出、S 弯和海东线下午光线建议。' },
  ],
  丽江: [
    { title: '丽江独行 4 天：雪山、古城、白沙', author: '一个人出发', likes: 20980, url: '#', summary: '把玉龙雪山放在第 2 天，先适应海拔再上山。' },
    { title: '丽江住束河还是大研', author: '酒店位置控', likes: 17630, url: '#', summary: '从安静度、餐饮、打车和夜间返回四个维度比较。' },
    { title: '白沙古镇半日攻略', author: '雪山下的路', likes: 16240, url: '#', summary: '白沙壁画、雪山街景和咖啡馆路线。' },
    { title: '玉龙雪山一天怎么玩不累', author: '高原旅行笔记', likes: 14590, url: '#', summary: '索道预约、蓝月谷停留和保暖提醒。' },
    { title: '丽江古城避坑清单', author: '真实旅行账本', likes: 12170, url: '#', summary: '住宿入口、行李拖拽、餐厅选择和打车点说明。' },
  ],
  香格里拉: [
    { title: '香格里拉 3 天：普达措、松赞林寺、纳帕海', author: '高原慢游', likes: 12880, url: '#', summary: '海拔适应路线，建议第一天慢节奏。' },
    { title: '独克宗古城住宿和美食', author: '藏区旅行笔记', likes: 9650, url: '#', summary: '古城客栈选择和牦牛火锅推荐。' },
    { title: '松赞林寺拍照机位和参观顺序', author: '胶片旅行', likes: 8420, url: '#', summary: '晨光和逆光时段建议。' },
  ],
  北京: [
    { title: '北京 4 天深度游：故宫、长城、颐和园', author: '京城漫游记', likes: 32450, url: '#', summary: '故宫放第1天，长城放第2天，避开周末高峰。' },
    { title: '北京住宿区域怎么选最方便', author: '帝都住宿指南', likes: 28120, url: '#', summary: '前门、王府井、东直门三个区域对比。' },
    { title: '故宫一日游完整路线', author: '历史控旅行', likes: 25980, url: '#', summary: '从午门进神武门出，不走回头路。' },
    { title: '慕田峪长城一日游攻略', author: '长城研究员', likes: 22340, url: '#', summary: '比八达岭人少，缆车和滑道选择建议。' },
    { title: '北京美食清单：烤鸭、涮羊肉、卤煮', author: '京城吃货', likes: 20110, url: '#', summary: '老字号和性价比餐厅推荐。' },
  ],
  上海: [
    { title: '上海 3 天 Citywalk：外滩、武康路、安福路', author: '魔都散步', likes: 30980, url: '#', summary: '把网红路线串成不赶路的一天。' },
    { title: '上海住哪里最方便逛街看夜景', author: '酒店位置控', likes: 27450, url: '#', summary: '南京西路、人民广场、外滩三个区域对比。' },
    { title: '迪士尼一日游攻略不排队', author: '魔法研究员', likes: 25120, url: '#', summary: '入园顺序、单人通道和 Fastpass 使用。' },
    { title: '上海本帮菜和老字号清单', author: '魔都吃货', likes: 21890, url: '#', summary: '小笼、生煎、本帮菜推荐。' },
    { title: '外滩和陆家嘴夜景机位', author: '胶片旅行', likes: 19560, url: '#', summary: '最佳拍摄时间和地点。' },
  ],
  重庆: [
    { title: '重庆 3 天：洪崖洞、李子坝、南山', author: '山城漫游记', likes: 26780, url: '#', summary: '把网红机位串成不累的路线。' },
    { title: '重庆住宿区域怎么选', author: '重庆住宿指南', likes: 21340, url: '#', summary: '解放碑、观音桥、洪崖洞对比。' },
    { title: '重庆火锅本地人推荐清单', author: '火锅研究所', likes: 24560, url: '#', summary: '避开游客店，找正宗老火锅。' },
    { title: '李子坝和长江索道一日路线', author: '山城交通控', likes: 17890, url: '#', summary: '轻轨穿楼和索道拍照攻略。' },
    { title: '重庆夜景机位合集', author: '胶片旅行', likes: 16230, url: '#', summary: '南山一棵树、洪崖洞、千厮门大桥。' },
  ],
  成都: [
    { title: '成都 4 天慢生活：熊猫、火锅、茶馆', author: '蓉城慢游', likes: 28450, url: '#', summary: '把熊猫基地放早上，下午喝茶逛街。' },
    { title: '成都住宿区域怎么选', author: '成都住宿指南', likes: 23120, url: '#', summary: '春熙路、太古里、宽窄巷子对比。' },
    { title: '大熊猫繁育基地攻略', author: '熊猫研究员', likes: 26780, url: '#', summary: '最佳观看时间和路线。' },
    { title: '成都火锅和串串本地人清单', author: '成都吃货', likes: 24560, url: '#', summary: '避开游客店，找正宗老火锅。' },
    { title: '宽窄巷子和人民公园半日游', author: '蓉城散步', likes: 19340, url: '#', summary: '喝茶掏耳朵逛文艺街区。' },
  ],
  广州: [
    { title: '广州 3 天美食之旅：早茶、烧鹅、糖水', author: '羊城吃货', likes: 25430, url: '#', summary: '把早茶、午餐、下午茶、夜宵安排满。' },
    { title: '广州住宿区域怎么选', author: '广州住宿指南', likes: 20890, url: '#', summary: '北京路、天河、珠江新城对比。' },
    { title: '广州早茶老字号清单', author: '早茶研究员', likes: 23120, url: '#', summary: '避开游客店，找正宗茶楼。' },
    { title: '沙面和上下九一日 Citywalk', author: '羊城散步', likes: 17890, url: '#', summary: '欧式建筑和老字号串联。' },
    { title: '广州塔和珠江夜游攻略', author: '羊城夜景', likes: 16230, url: '#', summary: '最佳观看时间和登塔建议。' },
  ],
  深圳: [
    { title: '深圳 3 天：世界之窗、东部华侨城、蛇口', author: '鹏城漫游记', likes: 19870, url: '#', summary: '把主题乐园和海滨串成路线。' },
    { title: '深圳住宿区域怎么选', author: '深圳住宿指南', likes: 16540, url: '#', summary: '福田、南山、罗湖对比。' },
    { title: '东部华侨城和大梅沙一日', author: '海滨研究员', likes: 14320, url: '#', summary: '茶溪谷和海滨公园安排。' },
    { title: '深圳湾和蛇口海上世界 Citywalk', author: '鹏城散步', likes: 12890, url: '#', summary: '骑行和文艺街区路线。' },
    { title: '深圳海鲜和潮汕牛肉火锅清单', author: '鹏城吃货', likes: 15670, url: '#', summary: '本地人推荐餐厅。' },
  ],
  杭州: [
    { title: '杭州 3 天：西湖、灵隐、龙井', author: '杭城慢游', likes: 27340, url: '#', summary: '把西湖环湖和龙井品茶串成路线。' },
    { title: '杭州住宿区域怎么选', author: '杭州住宿指南', likes: 22890, url: '#', summary: '西湖、湖滨、龙井对比。' },
    { title: '西湖环湖一日完整路线', author: '西湖研究员', likes: 25120, url: '#', summary: '断桥、白堤、苏堤、雷峰塔串联。' },
    { title: '灵隐寺和龙井村一日游', author: '杭城散步', likes: 19340, url: '#', summary: '寺庙和茶园安排。' },
    { title: '杭州本帮菜和龙井虾仁清单', author: '杭城吃货', likes: 17890, url: '#', summary: '老字号和湖景餐厅推荐。' },
  ],
  南京: [
    { title: '南京 3 天：中山陵、夫子庙、玄武湖', author: '金陵漫游记', likes: 21340, url: '#', summary: '把历史景点和美食串成路线。' },
    { title: '南京住宿区域怎么选', author: '南京住宿指南', likes: 17890, url: '#', summary: '新街口、夫子庙、玄武湖对比。' },
    { title: '中山陵和明孝陵一日游', author: '金陵研究员', likes: 16230, url: '#', summary: '预约和路线建议。' },
    { title: '夫子庙和老门东夜游', author: '金陵散步', likes: 14560, url: '#', summary: '秦淮河夜景和小吃。' },
    { title: '南京美食清单：盐水鸭、鸭血粉丝', author: '金陵吃货', likes: 13450, url: '#', summary: '老字号和性价比餐厅。' },
  ],
  苏州: [
    { title: '苏州 3 天：拙政园、平江路、周庄', author: '姑苏慢游', likes: 19870, url: '#', summary: '把园林和水乡串成路线。' },
    { title: '苏州住宿区域怎么选', author: '苏州住宿指南', likes: 16540, url: '#', summary: '观前街、平江路、金鸡湖对比。' },
    { title: '拙政园和苏州博物馆一日', author: '园林研究员', likes: 14320, url: '#', summary: '预约和参观顺序。' },
    { title: '周庄和同里水乡一日游', author: '水乡散步', likes: 12890, url: '#', summary: '古镇选择和交通建议。' },
    { title: '苏州美食清单：松鼠桂鱼、苏式汤面', author: '姑苏吃货', likes: 11670, url: '#', summary: '老字号和性价比餐厅。' },
  ],
  厦门: [
    { title: '厦门 3 天：鼓浪屿、环岛路、曾厝垵', author: '鹭岛慢游', likes: 22340, url: '#', summary: '把海岛和海滨串成路线。' },
    { title: '厦门住宿区域怎么选', author: '鹭岛住宿指南', likes: 18890, url: '#', summary: '中山路、曾厝垵、鼓浪屿对比。' },
    { title: '鼓浪屿一日游完整攻略', author: '海岛研究员', likes: 16120, url: '#', summary: '船票预约和景点路线。' },
    { title: '环岛路骑行和曾厝垵一日', author: '鹭岛散步', likes: 14560, url: '#', summary: '骑行路线和文艺小店。' },
    { title: '厦门美食清单：沙茶面、海蛎煎', author: '鹭岛吃货', likes: 13450, url: '#', summary: '海鲜和小吃推荐。' },
  ],
  三亚: [
    { title: '三亚 4 天度假：亚龙湾、蜈支洲岛、南山', author: '鹿城度假', likes: 24340, url: '#', summary: '把海滩和景点串成路线。' },
    { title: '三亚住宿区域怎么选', author: '三亚住宿指南', likes: 20890, url: '#', summary: '亚龙湾、海棠湾、三亚湾对比。' },
    { title: '蜈支洲岛一日游攻略', author: '海岛研究员', likes: 18120, url: '#', summary: '船票和潜水建议。' },
    { title: '南山寺和天涯海角一日', author: '鹿城散步', likes: 15340, url: '#', summary: '景点串联和交通。' },
    { title: '三亚海鲜和椰子鸡清单', author: '鹿城吃货', likes: 16780, url: '#', summary: '避开游客店，找正宗海鲜。' },
  ],
  海口: [
    { title: '海口 3 天：骑楼老街、火山口、假日海滩', author: '椰城慢游', likes: 16890, url: '#', summary: '把历史和海滨串成路线。' },
    { title: '海口住宿区域怎么选', author: '椰城住宿指南', likes: 13450, url: '#', summary: '骑楼老街、国贸、西海岸对比。' },
    { title: '骑楼老街和海口湾 Citywalk', author: '椰城散步', likes: 12340, url: '#', summary: '南洋建筑和老爸茶体验。' },
    { title: '火山口和东寨港一日游', author: '地质研究员', likes: 10230, url: '#', summary: '火山地貌和红树林。' },
    { title: '海口美食清单：海南粉、文昌鸡', author: '椰城吃货', likes: 11670, url: '#', summary: '老字号和性价比餐厅。' },
  ],
  桂林: [
    { title: '桂林 4 天：漓江、阳朔、龙脊', author: '山水慢游', likes: 21340, url: '#', summary: '把山水和古镇串成路线。' },
    { title: '桂林住宿区域怎么选', author: '桂林住宿指南', likes: 17890, url: '#', summary: '市中心、阳朔西街、两江四湖对比。' },
    { title: '漓江竹筏到阳朔一日游', author: '漓江研究员', likes: 16120, url: '#', summary: '竹筏和游船选择建议。' },
    { title: '阳朔十里画廊骑行攻略', author: '阳朔散步', likes: 14560, url: '#', summary: '骑行路线和遇龙河漂流。' },
    { title: '龙脊梯田一日游攻略', author: '梯田研究员', likes: 12890, url: '#', summary: '金坑和大寨选择建议。' },
  ],
  拉萨: [
    { title: '拉萨 4 天：布达拉宫、大昭寺、纳木错', author: '圣城慢游', likes: 19870, url: '#', summary: '把寺庙和圣湖串成路线，注意海拔适应。' },
    { title: '拉萨住宿区域怎么选', author: '圣城住宿指南', likes: 16540, url: '#', summary: '八廓街、大昭寺、布达拉宫对比。' },
    { title: '布达拉宫参观预约攻略', author: '布宫研究员', likes: 18120, url: '#', summary: '预约方式和参观路线。' },
    { title: '纳木错一日游攻略', author: '圣湖研究员', likes: 14320, url: '#', summary: '包车和海拔注意事项。' },
    { title: '拉萨美食清单：酥油茶、藏餐', author: '圣城吃货', likes: 11670, url: '#', summary: '甜茶馆和藏餐厅推荐。' },
  ],
  青岛: [
    { title: '青岛 3 天：栈桥、八大关、崂山', author: '海滨慢游', likes: 18340, url: '#', summary: '把海滨和山脉串成路线。' },
    { title: '青岛住宿区域怎么选', author: '青岛住宿指南', likes: 14890, url: '#', summary: '栈桥、五四广场、八大关对比。' },
    { title: '八大关和栈桥一日 Citywalk', author: '青岛散步', likes: 13230, url: '#', summary: '万国建筑和海滨路线。' },
    { title: '崂山一日游攻略', author: '崂山研究员', likes: 12120, url: '#', summary: '太清宫和仰口路线。' },
    { title: '青岛啤酒和海鲜清单', author: '青岛吃货', likes: 14560, url: '#', summary: '啤酒街和海鲜大排档推荐。' },
  ],
  长沙: [
    { title: '长沙 3 天：橘子洲、岳麓山、太平街', author: '星城慢游', likes: 22340, url: '#', summary: '把景点和美食串成路线。' },
    { title: '长沙住宿区域怎么选', author: '星城住宿指南', likes: 18890, url: '#', summary: '五一广场、坡子街、太平街对比。' },
    { title: '橘子洲和五一广场一日', author: '星城散步', likes: 16120, url: '#', summary: '主席雕像和商圈路线。' },
    { title: '岳麓山和岳麓书院一日', author: '岳麓研究员', likes: 14560, url: '#', summary: '登高和书院参观。' },
    { title: '长沙美食清单：臭豆腐、茶颜悦色', author: '星城吃货', likes: 25890, url: '#', summary: '网红小吃和老字号推荐。' },
  ],
  西安: [
    { title: '西安 4 天：兵马俑、城墙、华山', author: '古都慢游', likes: 24340, url: '#', summary: '把历史景点和山脉串成路线。' },
    { title: '西安住宿区域怎么选', author: '古都住宿指南', likes: 20890, url: '#', summary: '钟楼、回民街、大雁塔对比。' },
    { title: '兵马俑和华清宫一日游', author: '兵马俑研究员', likes: 22120, url: '#', summary: '预约和参观路线。' },
    { title: '城墙骑行和大唐不夜城', author: '古都散步', likes: 18340, url: '#', summary: '骑行和夜景路线。' },
    { title: '西安美食清单：肉夹馍、羊肉泡馍', author: '古都吃货', likes: 19560, url: '#', summary: '回民街和老字号推荐。' },
  ],
  武汉: [
    { title: '武汉 3 天：黄鹤楼、东湖、户部巷', author: '江城慢游', likes: 19340, url: '#', summary: '把景点和美食串成路线。' },
    { title: '武汉住宿区域怎么选', author: '江城住宿指南', likes: 15890, url: '#', summary: '江汉路、户部巷、光谷对比。' },
    { title: '黄鹤楼和长江大桥一日', author: '江城散步', likes: 14120, url: '#', summary: '江景和夜景路线。' },
    { title: '东湖和武汉大学一日', author: '东湖研究员', likes: 12560, url: '#', summary: '骑行和樱花季建议。' },
    { title: '武汉美食清单：热干面、豆皮', author: '江城吃货', likes: 21890, url: '#', summary: '过早和夜宵推荐。' },
  ],
  大阪: [
    { title: '大阪一个人吃逛 4 天路线', author: '关西自由行', likes: 26310, url: '#', summary: '难波、梅田、黑门市场和环球影城的低折返安排。' },
    { title: '大阪住难波还是梅田', author: '日本酒店地图', likes: 23100, url: '#', summary: '按购物、机场、京都往返和夜间安全做选择。' },
    { title: '大阪环球影城独行攻略', author: 'USJ 研究员', likes: 21840, url: '#', summary: '入园顺序、单人通道和餐饮时间建议。' },
    { title: '黑门市场到心斋桥半日吃逛', author: '吃饭优先', likes: 17420, url: '#', summary: '早餐市场，中午商圈，晚上道顿堀。' },
    { title: '大阪到京都奈良当天往返攻略', author: '近铁 JR 笔记', likes: 15860, url: '#', summary: '适合住大阪的人，列出铁路和时间成本。' },
  ],
  京都: [
    { title: '京都独行 5 天不赶路路线', author: '京都散步中', likes: 28760, url: '#', summary: '清水寺、伏见稻荷、岚山、金阁寺分散安排。' },
    { title: '京都住河原町还是京都站', author: '住得明白', likes: 24680, url: '#', summary: '餐饮便利、公交效率、行李转场和夜间散步对比。' },
    { title: '清水寺一带怎么避开人流', author: '早起旅行', likes: 21130, url: '#', summary: '开门时间进入，下午安排锦市场和鸭川。' },
    { title: '京都町屋咖啡和甜品路线', author: '抹茶地图', likes: 19810, url: '#', summary: '适合慢节奏和美食探店偏好。' },
    { title: '京都拍照机位与时间', author: '日系摄影笔记', likes: 17590, url: '#', summary: '东山、鸭川、岚山和伏见稻荷的光线建议。' },
  ],
  奈良: [
    { title: '奈良一个人半日到一日路线', author: '关西短途', likes: 16880, url: '#', summary: '东大寺、春日大社、奈良町按步行顺序串联。' },
    { title: '奈良住一晚值得吗', author: '慢游派', likes: 14370, url: '#', summary: '适合想避开大阪京都日归人流的人。' },
    { title: '奈良公园拍照和喂鹿注意事项', author: '小鹿观察', likes: 13920, url: '#', summary: '上午光线、鹿饼购买和安全距离提醒。' },
    { title: '奈良町咖啡和杂货店路线', author: '町屋时间', likes: 12140, url: '#', summary: '下午安排奈良町，晚上回站前用餐。' },
    { title: '奈良到宇治顺路玩法', author: '抹茶专线', likes: 10870, url: '#', summary: '适合美食探店，一天覆盖小鹿和抹茶。' },
  ],
  皇后镇: [
    { title: '皇后镇独行自驾 5 天路线', author: '南岛车窗', likes: 19240, url: '#', summary: '格林诺奇、箭镇、酒庄和湖边休整。' },
    { title: '皇后镇住哪里方便停车', author: '自驾住宿图', likes: 17460, url: '#', summary: '镇中心和湖边区域的价格、停车和步行便利对比。' },
    { title: '格林诺奇公路一天怎么停', author: '新西兰风景线', likes: 16120, url: '#', summary: 'Bennetts Bluff、栈桥和 Paradise Road 时间安排。' },
    { title: '皇后镇高空项目选择指南', author: '胆量预算表', likes: 14980, url: '#', summary: '跳伞、喷射艇、缆车和滑板车的预算对比。' },
    { title: '皇后镇一个人吃什么', author: '湖区餐桌', likes: 12640, url: '#', summary: 'Fergburger、早午餐、酒庄和简餐选择。' },
  ],
  罗瓦涅米: [
    { title: '罗瓦涅米追极光 4 天攻略', author: '极地日记', likes: 21870, url: '#', summary: '市区、圣诞老人村、玻璃屋和极光团安排。' },
    { title: '玻璃屋酒店怎么选', author: '北欧住宿研究', likes: 20310, url: '#', summary: '价格、位置、接送和观测条件对比。' },
    { title: '一个人去拉普兰安全吗', author: '独行北欧', likes: 18450, url: '#', summary: '交通、活动接送、夜间观测和保暖建议。' },
    { title: '雪地摩托和哈士奇怎么选', author: '冬季活动表', likes: 15990, url: '#', summary: '活动强度、价格、拍照和装备注意事项。' },
    { title: '罗瓦涅米预算清单', author: '旅行账本', likes: 14120, url: '#', summary: '住宿、活动、餐饮和极光团费用拆解。' },
  ],
};

export function getXhsGuides(city: string, limit = 5, sort: 'likes' | 'default' = 'likes'): XhsGuide[] {
  const list = xhsGuides[city] ?? [];
  const sorted = sort === 'likes' ? [...list].sort((a, b) => b.likes - a.likes) : list;
  return sorted.slice(0, limit);
}
