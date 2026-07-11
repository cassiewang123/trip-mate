// 酒店服务：生成多平台比价 + 按目的地返回酒店列表

import { getCityByValue } from './destinations.service.js';
import type { Hotel } from '../data/destinations.js';
import type {
  HotelPlatformPrice,
  HotelSummary,
  HotelGrade,
  HotelsComparisonResponse,
} from '../../shared/types.js';

// 按基础价（单晚 CNY）推导酒店等级
// ≤600 经济 | 600-1000 舒适 | 1000-2000 高端 | >2000 奢华
export function deriveGrade(basePrice: number): HotelGrade {
  if (basePrice <= 600) return '经济';
  if (basePrice <= 1000) return '舒适';
  if (basePrice <= 2000) return '高端';
  return '奢华';
}

// 5 个比价平台配置：系数（相对 basePrice 的倍率）+ 搜索链接模板
type PlatformConfig = {
  name: string;
  ratio: number;
  searchUrl: (hotelName: string) => string;
  badge?: string; // 固定标签
};

const PLATFORMS: PlatformConfig[] = [
  {
    name: '携程',
    ratio: 1.0,
    searchUrl: (n) => `https://hotels.ctrip.com/hotels/list?keyword=${encodeURIComponent(n)}`,
    badge: '含双早',
  },
  {
    name: 'Booking',
    ratio: 0.96,
    searchUrl: (n) => `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(n)}`,
    badge: '免费取消',
  },
  {
    name: 'Agoda',
    ratio: 0.94,
    searchUrl: (n) => `https://www.agoda.com/search?q=${encodeURIComponent(n)}`,
  },
  {
    name: '美团',
    ratio: 0.99,
    searchUrl: (n) => `https://hotel.meituan.com/search/?keyword=${encodeURIComponent(n)}`,
    badge: '即时确认',
  },
  {
    name: '飞猪',
    ratio: 0.97,
    searchUrl: (n) => `https://www.fliggy.com/search?q=${encodeURIComponent(n)}`,
  },
];

// 根据酒店基础价生成 5 个平台的具体价格，最低价打"最低价"标签
export function generatePlatformPrices(basePrice: number, hotelName: string): HotelPlatformPrice[] {
  const withPrices = PLATFORMS.map((p) => {
    const price = Math.round((basePrice * p.ratio) / 10) * 10; // 取整到 10
    return { platform: p.name, price, url: p.searchUrl(hotelName), badge: p.badge };
  });

  const minPrice = Math.min(...withPrices.map((p) => p.price));
  return withPrices.map((p) => ({
    ...p,
    badge: p.price === minPrice ? '最低价' : p.badge,
  }));
}

function toSummary(h: Hotel): HotelSummary {
  return {
    name: h.name,
    area: h.area,
    price: h.price,
    fit: h.fit,
    highlights: h.highlights,
    grade: deriveGrade(h.basePrice),
    basePrice: h.basePrice,
    platforms: generatePlatformPrices(h.basePrice, h.name),
  };
}

// 按目的地返回所有酒店的多平台比价
export function listHotelsByDestination(destination: string): HotelsComparisonResponse {
  const city = getCityByValue(destination);
  if (!city) {
    // 自定义目的地：返回空列表 + isCustom 标记
    return { destination, isCustom: true, hotels: [] };
  }
  const { country, province, city: cityName, profile } = city;
  return {
    destination: `${country} · ${province} · ${cityName}`,
    isCustom: false,
    hotels: profile.hotels.map(toSummary),
  };
}

// 按 basePrice 提取单家酒店的比价（供 guide.service 使用）
export function summarizeHotel(h: Hotel, preference: string): {
  name: string;
  area: string;
  price: string;
  reason: string;
  highlights: string[];
  grade: HotelGrade;
  platforms: HotelPlatformPrice[];
} {
  return {
    name: h.name,
    area: h.area,
    price: h.price,
    reason: `匹配${preference}路线，适合${h.fit.join('、')}。`,
    highlights: h.highlights,
    grade: deriveGrade(h.basePrice),
    platforms: generatePlatformPrices(h.basePrice, h.name),
  };
}
