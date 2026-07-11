// 全局状态：同行人群 / 偏好 / 目的地（用于灵感区与规划表单联动）

import { create } from 'zustand';

type AppState = {
  // 同行关系（规划表单初始值）
  companionKey: string;
  setCompanionKey: (key: string) => void;
  // 偏好（规划表单初始值）
  preference: string;
  setPreference: (pref: string) => void;
  // 目的地（灵感区点击 → 填入规划表单）
  quickDestination: string;
  setQuickDestination: (value: string) => void;
};

export const useAppStore = create<AppState>((set) => ({
  companionKey: 'couple',
  setCompanionKey: (key) => set({ companionKey: key }),
  preference: '慢节奏',
  setPreference: (pref) => set({ preference: pref }),
  quickDestination: '中国|云南|大理',
  setQuickDestination: (value) => set({ quickDestination: value }),
}));
