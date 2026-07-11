import { Compass, ArrowRight } from 'lucide-react';
import { useDestinations } from '@/hooks/useDestinations';
import { useAppStore } from '@/store/appStore';

// 精选灵感目的地（展示名 + value）
const INSPIRATIONS = [
  { value: '中国|云南|大理', tag: '海景 · 慢节奏' },
  { value: '中国|海南|三亚', tag: '海岛 · 度假' },
  { value: '中国|西藏|拉萨', tag: '高原 · 文化' },
  { value: '中国|四川|成都', tag: '美食 · 慢生活' },
  { value: '中国|重庆|重庆', tag: '夜景 · 火锅' },
  { value: '中国|浙江|杭州', tag: '西湖 · 诗意' },
  { value: '中国|福建|厦门', tag: '海滨 · 文艺' },
  { value: '中国|陕西|西安', tag: '古都 · 历史' },
];

export default function DestinationInspiration() {
  const { destinations } = useDestinations();
  const { setQuickDestination } = useAppStore();

  // 用 INSPIRATIONS 的 value 匹配 destinations 的 label
  const cards = INSPIRATIONS.map((ins) => {
    const found = destinations.find((d) => d.value === ins.value);
    return {
      value: ins.value,
      label: found?.label ?? ins.value.split('|').pop() ?? ins.value,
      tag: ins.tag,
    };
  });

  const pick = (value: string) => {
    setQuickDestination(value);
    // 滚动到规划表单
    document.getElementById('planner')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="inspiration" className="bg-paper py-14 md:py-[70px]">
      <div className="mx-auto w-[min(1180px,calc(100%-32px))]">
        <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-6">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-green-soft px-3 py-1.5 text-xs font-bold text-green">
              <Compass className="h-3.5 w-3.5" /> 目的地灵感
            </div>
            <h2 className="m-0 font-display text-[clamp(28px,4vw,42px)] leading-tight text-ink">
              没想好去哪？挑一个开始
            </h2>
          </div>
          <p className="m-0 max-w-[420px] leading-loose text-muted">
            点击任意目的地，自动填入上方规划表单，再调整日期和偏好即可生成攻略。
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {cards.map((c) => (
            <button
              key={c.value}
              type="button"
              onClick={() => pick(c.value)}
              className="group flex flex-col items-start gap-1.5 rounded border border-line bg-white p-4 text-left shadow-chip transition-all hover:-translate-y-0.5 hover:border-green hover:shadow-card"
            >
              <span className="text-base font-bold text-ink">{c.label}</span>
              <span className="text-xs text-muted">{c.tag}</span>
              <span className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-green opacity-0 transition-opacity group-hover:opacity-100">
                填入表单 <ArrowRight className="h-3 w-3" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
