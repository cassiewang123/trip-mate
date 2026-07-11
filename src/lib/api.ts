// API 请求封装

import type {
  DestinationOption,
  Companion,
  BudgetEstimateResponse,
  GenerateGuideRequest,
  GenerateGuideResponse,
  XhsGuidesResponse,
  HotelsComparisonResponse,
} from '@shared/types';

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });
  if (!res.ok) {
    throw new Error(`API ${res.status}: ${url}`);
  }
  return res.json() as Promise<T>;
}

const apiBase = `${import.meta.env.BASE_URL}api`;

export const api = {
  destinations: () => request<DestinationOption[]>(`${apiBase}/destinations`),
  companions: () => request<Companion[]>(`${apiBase}/companions`),
  budgetEstimate: (params: {
    destination: string;
    style: number;
    factor: number;
    days: number;
    customBudget?: number;
  }) => {
    const qs = new URLSearchParams({
      destination: params.destination,
      style: String(params.style),
      factor: String(params.factor),
      days: String(params.days),
    });
    if (params.customBudget && params.customBudget > 0) {
      qs.set('customBudget', String(params.customBudget));
    }
    return request<BudgetEstimateResponse>(`${apiBase}/budget/estimate?${qs.toString()}`);
  },
  generateGuide: (body: GenerateGuideRequest) =>
    request<GenerateGuideResponse>(`${apiBase}/guide/generate`, {
      method: 'POST',
      body: JSON.stringify(body),
    }),
  xhsGuides: (params: { destination: string; limit?: number; sort?: 'likes' | 'default' }) => {
    const qs = new URLSearchParams({
      destination: params.destination,
      limit: String(params.limit ?? 5),
      sort: params.sort ?? 'likes',
    });
    return request<XhsGuidesResponse>(`${apiBase}/xhs-guides?${qs.toString()}`);
  },
  hotels: (destination: string) =>
    request<HotelsComparisonResponse>(`${apiBase}/hotels?destination=${encodeURIComponent(destination)}`),
};
