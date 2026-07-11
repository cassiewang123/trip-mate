// AI 攻略生成服务：按同行关系 + 偏好组合生成完整攻略
// 支持预设目的地（有完整城市档案）和自定义目的地（通用框架）

import { getCityByValue } from './destinations.service.js';
import { preferenceAdvice } from '../data/preferenceAdvice.js';
import { companionNotes } from '../data/companions.js';
import { summarizeHotel, generatePlatformPrices, deriveGrade } from './hotels.service.js';
import type { GenerateGuideRequest, GenerateGuideResponse, GuideHotel, GuideDay } from '../../shared/types.js';

function pickHotels(
  hotels: { name: string; area: string; price: string; fit: string[]; basePrice: number; highlights: string[] }[],
  preference: string,
): GuideHotel[] {
  const matched = hotels.filter((h) => h.fit.includes(preference));
  const list = matched.length ? matched : hotels;
  return list.slice(0, 3).map((h) => summarizeHotel(h, preference));
}

function buildDayPlan(
  route: { title: string; morning: string; afternoon: string; evening: string; meals?: string[]; tips?: string[] }[],
  totalDays: number,
  cityFood: string,
): GuideDay[] {
  const count = Math.max(totalDays || 1, 1);
  // 拆出城市特色菜，用于每日餐饮推荐
  const foods = cityFood.split(/[、，,和与]/).map((s) => s.trim()).filter(Boolean);

  return Array.from({ length: count }, (_, index) => {
    const day = route[index % route.length];
    const isFirst = index === 0;
    const isLast = index === count - 1;
    // 每日餐饮：从城市特色菜里挑 2-3 样，搭配场景
    const mealPicks = foods.slice((index * 2) % Math.max(1, foods.length), ((index * 2) % Math.max(1, foods.length)) + 2);
    const meals = day.meals ?? [
      `早餐：${mealPicks[0] ? mealPicks[0] : '当地特色早点'}`,
      `正餐：${mealPicks[1] ? mealPicks[1] : cityFood}`,
    ];
    // 每日提醒：首日/末日/中间日不同
    const tips = day.tips ?? (isFirst
      ? ['抵达日别排太满，留时间适应环境', '确认酒店和次日门票预约']
      : isLast
        ? ['预留机动时间补齐遗漏', '整理伴手礼和返程行李']
        : ['热门景点尽量早到避开人流', '转场不忘带充电宝和雨具']);
    return {
      title: `D${index + 1} ${day.title}`,
      morning: day.morning,
      afternoon: day.afternoon,
      evening: day.evening,
      meals,
      tips,
    };
  });
}

// 自定义目的地的通用每日框架
function buildCustomDayPlan(destinationName: string, totalDays: number): GuideDay[] {
  const count = Math.max(totalDays || 1, 1);
  const templates = [
    {
      title: `抵达${destinationName}，适应节奏`,
      morning: `抵达${destinationName}，入住市中心或交通便利区域的酒店。`,
      afternoon: '在住宿周边慢逛，熟悉环境和交通，调整状态。',
      evening: '选择酒店附近餐厅用餐，早点休息恢复体力。',
    },
    {
      title: `${destinationName}核心体验`,
      morning: '前往当地最具代表性的景点或地标，尽量早到避开人流。',
      afternoon: '安排一处可坐下来休息的体验（咖啡馆、博物馆或特色街区）。',
      evening: '到热门街区晚餐，感受当地夜间氛围。',
    },
    {
      title: `${destinationName}深度探索`,
      morning: '探索一处稍远或小众的区域，搭配当地早餐。',
      afternoon: '按个人兴趣安排体验（市集、自然景观或文化活动）。',
      evening: '安排一顿正式餐厅，尝试当地特色菜。',
    },
    {
      title: `${destinationName}机动与休整`,
      morning: '留出机动时间，补齐前几天没去成的地方。',
      afternoon: '安排购物或伴手礼采购，预留休息时间。',
      evening: '到景观好的位置看日落或夜景。',
    },
  ];
  return Array.from({ length: count }, (_, index) => {
    const day = templates[index % templates.length];
    const isFirst = index === 0;
    const isLast = index === count - 1;
    const tips = isFirst
      ? ['抵达日别排太满，留时间适应环境', '确认酒店和次日门票预约']
      : isLast
        ? ['预留机动时间补齐遗漏', '整理伴手礼和返程行李']
        : ['热门景点尽量早到避开人流', '转场不忘带充电宝和雨具'];
    return {
      title: `D${index + 1} ${day.title}`,
      morning: day.morning,
      afternoon: day.afternoon,
      evening: day.evening,
      meals: ['早餐：当地特色早点', '正餐：尝试当地特色菜'],
      tips,
    };
  });
}

// 自定义目的地的通用酒店建议
function buildCustomHotels(preference: string): GuideHotel[] {
  return [
    {
      name: '市中心商务酒店',
      area: '核心商圈 / 交通枢纽附近',
      price: '¥600-1,200 / 晚',
      reason: `匹配${preference}需求，交通便利、夜间返回安全，适合作为大本营。`,
      highlights: ['地铁直达', '前台服务稳定', '夜间返回安全'],
      grade: deriveGrade(900),
      platforms: generatePlatformPrices(900, '市中心商务酒店'),
    },
    {
      name: '景区附近精品民宿',
      area: '主要景点周边',
      price: '¥500-1,000 / 晚',
      reason: '减少通勤时间，适合慢节奏和摄影偏好。',
      highlights: ['步行可达景点', '特色设计', '性价比高'],
      grade: deriveGrade(750),
      platforms: generatePlatformPrices(750, '景区附近精品民宿'),
    },
    {
      name: '设计型/品牌酒店',
      area: '热门区域',
      price: '¥1,200-2,500 / 晚',
      reason: '适合高端酒店偏好，仪式感和体验感更强。',
      highlights: ['品牌服务', '仪式感场景', '景观房'],
      grade: deriveGrade(1850),
      platforms: generatePlatformPrices(1850, '设计型品牌酒店'),
    },
  ];
}

// 生成自定义目的地的通用攻略
function generateCustomGuide(req: GenerateGuideRequest): GenerateGuideResponse {
  const destinationName = req.destination.trim() || '自定义目的地';
  const preference = req.preference || '独行安全';
  const advice = preferenceAdvice[preference] ?? preferenceAdvice['独行安全'];
  const days = buildCustomDayPlan(destinationName, req.days);
  const hotels = buildCustomHotels(preference);
  const companionNote = companionNotes[req.companion] ?? companionNotes.solo;

  const summary = `${req.companion === 'solo' ? '个人旅行' : '同行出游'}，预计 ${req.year} 年 ${req.month} ${req.period} 出发，预算 ${req.budget}，旅行偏好为${preference}。${req.notes ? `特别要求：${req.notes}` : '暂无额外限制。'}该目的地为自定义输入，路线与酒店为通用建议框架。`;

  return {
    destinationName,
    title: `${destinationName} ${req.days} 天 AI 攻略（通用框架）`,
    summary,
    overview: {
      destination: [
        `${destinationName}自由行通用建议`,
        '优先选择市中心或交通便利区域的住宿，便于往返和夜间活动。',
      ],
      transport: [
        '市内以公共交通和网约车结合为主，跨区域或偏远景点考虑包车。',
        '转场日不安排高强度项目，预留 20%-30% 时间缓冲。',
      ],
      food: [
        '尝试当地特色菜、市集小吃和一顿正式餐厅。',
        '热门餐厅建议提前预约，保留一餐机动应对天气和体力。',
      ],
    },
    days,
    hotels,
    preferenceAdvice: advice,
    budgetAllocation: [
      '住宿 35%-45%，交通 20%-30%，体验 15%-25%，餐饮 10%-20%。',
      '如需压缩预算，优先调整住宿等级和包车频率。',
    ],
    pitfalls: [
      '自定义目的地请提前确认签证、交通和当地安全信息。',
      '不要把跨城交通和热门景点排在同一天。',
      '节假日出行要把酒店价格上浮 20%-60% 作为预算缓冲。',
    ],
    companionNote,
    isCustom: true,
  };
}

export function generateGuide(req: GenerateGuideRequest): GenerateGuideResponse {
  const city = getCityByValue(req.destination);

  // 自定义目的地（未匹配预设城市档案）→ 生成通用框架
  if (!city) {
    return generateCustomGuide(req);
  }

  const { country, province, city: cityName, profile } = city;
  const destinationName = `${country} · ${province} · ${cityName}`;

  const preference = req.preference || '独行安全';
  const advice = preferenceAdvice[preference] ?? preferenceAdvice['独行安全'];
  const hotels = pickHotels(profile.hotels, preference);
  const days = buildDayPlan(profile.route, req.days, profile.food);
  const companionNote = companionNotes[req.companion] ?? companionNotes.solo;

  const summary = `${req.companion === 'solo' ? '个人旅行' : '同行出游'}，预计 ${req.year} 年 ${req.month} ${req.period} 出发，预算 ${req.budget}，旅行偏好为${preference}。${req.notes ? `特别要求：${req.notes}` : '暂无额外限制。'}`;

  return {
    destinationName,
    title: `${destinationName} ${req.days} 天 AI 攻略`,
    summary,
    overview: {
      destination: [profile.title, profile.stay],
      transport: [profile.transport, '转场日不安排高强度项目，预留 20%-30% 时间缓冲。'],
      food: [profile.food, '热门餐厅建议提前预约，保留一餐机动应对天气和体力。'],
    },
    days,
    hotels,
    preferenceAdvice: advice,
    budgetAllocation: [
      '住宿 35%-45%，交通 20%-30%，体验 15%-25%，餐饮 10%-20%。',
      '如需压缩预算，优先调整住宿等级和包车频率。',
    ],
    pitfalls: [
      '不要把跨城交通和热门景点排在同一天。',
      '门票、酒店和餐厅统一记录取消期限。',
      '节假日出行要把酒店价格上浮 20%-60% 作为预算缓冲。',
    ],
    companionNote,
    isCustom: false,
  };
}
