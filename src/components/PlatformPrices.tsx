import { ExternalLink, BadgeCheck } from 'lucide-react';
import type { HotelPlatformPrice } from '@shared/types';
import { formatCurrency } from '@/lib/format';

// 多平台比价展示：单家酒店的 5 个平台价格对比，最低价高亮
export default function PlatformPrices({ platforms }: { platforms: HotelPlatformPrice[] }) {
  if (!platforms.length) return null;
  const minPrice = Math.min(...platforms.map((p) => p.price));

  return (
    <div className="mt-2.5 rounded border border-line/70 bg-[#fbfaf6] p-3">
      <div className="mb-2 text-xs font-bold text-[#344250]">5 平台比价（单晚）</div>
      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
        {platforms.map((p) => {
          const isMin = p.price === minPrice;
          return (
            <a
              key={p.platform}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-between gap-2 rounded border px-2.5 py-1.5 text-xs transition-colors ${
                isMin
                  ? 'border-green bg-green-soft text-ink'
                  : 'border-line bg-white text-muted hover:border-green/50'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <span className={`font-bold ${isMin ? 'text-green' : 'text-ink'}`}>{p.platform}</span>
                {p.badge && (
                  <span
                    className={`inline-flex items-center gap-0.5 rounded px-1 py-0.5 text-[10px] ${
                      isMin ? 'bg-green text-white' : 'bg-paper text-muted'
                    }`}
                  >
                    {isMin && <BadgeCheck className="h-2.5 w-2.5" />}
                    {p.badge}
                  </span>
                )}
              </span>
              <span className="flex items-center gap-1">
                <span className={`tnum font-bold ${isMin ? 'text-green' : 'text-ink'}`}>
                  {formatCurrency(p.price)}
                </span>
                <ExternalLink className="h-3 w-3 text-muted/70" />
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
