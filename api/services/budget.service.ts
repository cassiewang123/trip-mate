// 快速预算服务

import { getCityByValue } from './destinations.service.js';
import type { BudgetEstimateResponse } from '../../shared/types.js';

// 预算占比：住宿 / 交通 / 体验 / 餐饮
const BUDGET_RATIOS = [
  { name: '住宿', percent: '35%-45%', ratio: 0.4 },
  { name: '交通', percent: '20%-30%', ratio: 0.25 },
  { name: '体验', percent: '15%-25%', ratio: 0.2 },
  { name: '餐饮预留', percent: '10%-20%', ratio: 0.15 },
];

// 自定义目的地的默认单日单人基础价
const DEFAULT_BASE_PRICE = 1000;

function buildBreakdown(total: number) {
  return BUDGET_RATIOS.map((item) => ({
    name: item.name,
    percent: item.percent,
    amount: Math.round(total * item.ratio),
  }));
}

export function estimateBudget(
  destination: string,
  style: number,
  factor: number,
  days: number,
  customBudget?: number,
): BudgetEstimateResponse {
  const styleMul = Number.isFinite(style) ? style : 1;
  const factorMul = Number.isFinite(factor) ? Math.max(factor, 1) : 1;
  const duration = Math.max(days || 1, 1);

  // 1. 用户直接输入了自定义总预算 → 按它拆解
  if (customBudget && customBudget > 0) {
    const total = Math.round(customBudget);
    return { total, currency: 'CNY', breakdown: buildBreakdown(total), isCustom: true };
  }

  // 2. 预设目的地 → 用城市档案的 basePrice 计算
  const city = getCityByValue(destination);
  if (city) {
    const total = Math.round(city.profile.basePrice * styleMul * factorMul * duration);
    return { total, currency: 'CNY', breakdown: buildBreakdown(total), isCustom: false };
  }

  // 3. 自定义目的地（未匹配预设）→ 用默认基础价估算
  const total = Math.round(DEFAULT_BASE_PRICE * styleMul * factorMul * duration);
  return { total, currency: 'CNY', breakdown: buildBreakdown(total), isCustom: true };
}
