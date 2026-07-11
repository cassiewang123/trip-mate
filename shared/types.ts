// 前后端共享类型定义

export type DestinationOption = {
  label: string; // "中国 / 云南 / 昆明"
  value: string; // "中国|云南|昆明"
};

export type Companion = {
  key: string; // "couple" | "family" | "relative" | "friend" | "classmate" | "solo"
  label: string; // "情侣出游"
  description: string; // 简短说明
  defaultPreference: string; // 默认偏好
};

export type BudgetBreakdownItem = {
  name: string;
  percent: string;
  amount: number;
};

export type BudgetEstimateResponse = {
  total: number;
  currency: "CNY";
  breakdown: BudgetBreakdownItem[];
  isCustom: boolean; // 是否为自定义预算/自定义目的地
};

export type GenerateGuideRequest = {
  destination: string; // "中国|云南|昆明"
  year: string;
  month: string;
  period: string; // 上旬/中旬/下旬/节假日
  days: number;
  budget: string; // "¥10,000-20,000 / 人"
  companion: string; // companion.key
  preference: string; // 旅行偏好
  notes?: string;
};

export type GuideDay = {
  title: string;
  morning: string;
  afternoon: string;
  evening: string;
  meals?: string[]; // 当日餐饮推荐
  tips?: string[]; // 当日特别提醒
};

export type HotelPlatformPrice = {
  platform: string; // 平台名（携程 / Booking / Agoda / 美团 / 飞猪）
  price: number; // 该平台单晚价格（CNY）
  url: string; // 跳转搜索链接
  badge?: string; // 标签（最低价 / 含早 / 免费取消）
};

export type GuideHotel = {
  name: string;
  area: string;
  price: string;
  reason: string;
  highlights: string[]; // 酒店亮点
  grade: HotelGrade; // 酒店等级
  platforms: HotelPlatformPrice[]; // 多平台比价
};

export type GenerateGuideResponse = {
  destinationName: string;
  title: string;
  summary: string;
  overview: {
    destination: string[];
    transport: string[];
    food: string[];
  };
  days: GuideDay[];
  hotels: GuideHotel[];
  preferenceAdvice: string[];
  budgetAllocation: string[];
  pitfalls: string[];
  companionNote: string;
  isCustom: boolean; // 是否为自定义目的地（非预设城市档案）
};

export type XhsGuide = {
  title: string;
  author: string;
  likes: number;
  url: string;
  summary: string;
};

export type XhsGuidesResponse = {
  source: "api";
  guides: XhsGuide[];
};

export type HotelGrade = '经济' | '舒适' | '高端' | '奢华';

export type HotelSummary = {
  name: string;
  area: string;
  price: string;
  fit: string[];
  highlights: string[];
  grade: HotelGrade;
  basePrice: number; // 单晚基础价（CNY），用于价位筛选
  platforms: HotelPlatformPrice[];
};

export type HotelsComparisonResponse = {
  destination: string;
  isCustom: boolean;
  hotels: HotelSummary[];
};
