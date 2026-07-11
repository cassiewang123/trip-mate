// 同行人群数据：6 种关系 + 各自的默认偏好与节奏建议

import type { Companion } from '../../shared/types.js';

export const companions: Companion[] = [
  {
    key: 'couple',
    label: '情侣出游',
    description: '注重氛围感与仪式感，留出二人独处和浪漫场景的时间。',
    defaultPreference: '慢节奏',
  },
  {
    key: 'family',
    label: '亲子家庭',
    description: '节奏轻松、安全优先，避免连续高强度项目和夜间长途转场。',
    defaultPreference: '独行安全',
  },
  {
    key: 'relative',
    label: '亲人结伴',
    description: '舒适度优先，住宿和交通升级，节奏放缓，方便长辈休息。',
    defaultPreference: '慢节奏',
  },
  {
    key: 'friend',
    label: '朋友约行',
    description: '平衡多人兴趣，安排特色体验和聚餐，保留分头行动的弹性。',
    defaultPreference: '美食探店',
  },
  {
    key: 'classmate',
    label: '同学毕业游',
    description: '预算友好、打卡感强，结合轻户外和夜生活，留出合影机位。',
    defaultPreference: '轻户外',
  },
  {
    key: 'solo',
    label: '独行自由',
    description: '安全与灵活并重，选择交通便利的住宿，夜间活动安排在热门街区。',
    defaultPreference: '独行安全',
  },
];

// 同行关系的额外提醒（生成攻略时附加）
export const companionNotes: Record<string, string> = {
  couple: '情侣出行建议把每天一处仪式感场景放在傍晚或日落时段，预留两人独处时间，重要日期安排景观房或特色晚餐。',
  family: '亲子家庭请控制每日 2 个核心体验，避开过于偏远的转场，午休和早睡优先，热门项目提前预约并准备备用方案。',
  relative: '亲人结伴建议住宿升级一档，包车或专车为主，减少步行强度，每日安排一处可坐下来休息的景观餐厅。',
  friend: '朋友约行可按兴趣分头行动 2-3 小时再汇合，晚餐统一安排聚餐，预留一晚自由活动满足不同偏好。',
  classmate: '同学毕业游建议选择性价比高的住宿，把预算更多留给体验和合影机位，夜生活安排在安全的热门街区。',
  solo: '独行建议选择前台服务稳定的住宿，夜间活动放在热门街区，跨区移动使用正规网约车，保留临时调整空间。',
};
