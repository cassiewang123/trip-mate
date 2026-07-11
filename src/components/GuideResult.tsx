import { useEffect, useState } from 'react';
import { Printer, RefreshCw, MapPin, Route, Hotel, Wallet, AlertTriangle, Users, Sparkles, BookMarked, Heart, ExternalLink, Utensils, Lightbulb, Sunrise, Sun, Moon } from 'lucide-react';
import type { GenerateGuideResponse, GuideDay, XhsGuide } from '@shared/types';
import { api } from '@/lib/api';
import { formatNumber } from '@/lib/format';
import PlatformPrices from './PlatformPrices';
import GradeBadge from './GradeBadge';

type Props = {
  guide: GenerateGuideResponse;
  destination: string;
  onReroll: () => void;
};

export default function GuideResult({ guide, destination, onReroll }: Props) {
  const [xhsGuides, setXhsGuides] = useState<XhsGuide[]>([]);
  const [loadingXhs, setLoadingXhs] = useState(false);

  useEffect(() => {
    if (!destination) return;
    setLoadingXhs(true);
    api
      .xhsGuides({ destination, limit: 5, sort: 'likes' })
      .then((data) => setXhsGuides(data.guides))
      .catch(() => setXhsGuides([]))
      .finally(() => setLoadingXhs(false));
  }, [destination]);

  return (
    <div
      className="guide-report mt-7 rounded border border-line bg-paper p-5 shadow-card md:p-[26px]"
      aria-live="polite"
    >
      {/* 头部：标题 + 摘要 */}
      <h3 className="m-0 mb-2 font-display text-2xl font-bold text-ink md:text-[28px]">{guide.title}</h3>
      {guide.isCustom && (
        <div className="mb-3 inline-flex items-center gap-1.5 rounded bg-amber/15 px-2.5 py-1 text-xs font-bold text-amber">
          自定义目的地 · 通用框架建议
        </div>
      )}
      <p className="m-0 mb-5 leading-[1.7] text-muted">{guide.summary}</p>

      {/* 摘要条：交通 + 餐饮 + 预算 + 避坑（压缩为 4 个小卡片） */}
      <div className="mb-5 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        <MiniBlock icon={Route} title="交通" lines={guide.overview.transport} />
        <MiniBlock icon={Utensils} title="餐饮" lines={guide.overview.food} />
        <MiniBlock icon={Wallet} title="预算" lines={guide.budgetAllocation} />
        <MiniBlock icon={AlertTriangle} title="避坑" lines={guide.pitfalls} />
      </div>

      {/* 酒店推荐（折叠摘要，重点在每日行程） */}
      <div className="mb-5 rounded bg-white p-4 shadow-chip">
        <div className="mb-2.5 flex items-center gap-2">
          <Hotel className="h-5 w-5 text-green" />
          <h4 className="m-0 text-base font-bold text-ink md:text-[17px]">住宿推荐 · 5 平台比价</h4>
        </div>
        <ul className="m-0 list-none pl-0">
          {guide.hotels.map((h, i) => (
            <li key={i} className="mb-3 grid gap-1 border-b border-line/60 pb-3 last:border-0 last:pb-0">
              <div className="flex flex-wrap items-baseline gap-2">
                <GradeBadge grade={h.grade} />
                <strong className="text-green">{h.name}</strong>
                <span className="text-xs text-muted">{h.area} · {h.price}</span>
              </div>
              {h.highlights.length > 0 && (
                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                  <Sparkles className="h-3 w-3 text-amber" />
                  {h.highlights.map((hl) => (
                    <span key={hl} className="rounded bg-amber/12 px-1.5 py-0.5 text-[11px] text-amber">
                      {hl}
                    </span>
                  ))}
                </div>
              )}
              <span className="mt-1 text-sm text-muted">推荐理由：{h.reason}</span>
              <PlatformPrices platforms={h.platforms} />
            </li>
          ))}
        </ul>
      </div>

      {/* 核心：每日行程卡片 */}
      <div className="mb-5">
        <div className="mb-3 flex items-center gap-2">
          <Route className="h-5 w-5 text-green" />
          <h4 className="m-0 text-base font-bold text-ink md:text-[17px]">每日行程</h4>
          <span className="text-xs text-muted">共 {guide.days.length} 天</span>
        </div>
        <div className="grid gap-3">
          {guide.days.map((d, i) => (
            <DayCard key={i} day={d} index={i} />
          ))}
        </div>
      </div>

      {/* 同行关系提醒 */}
      <div className="mb-5 flex items-start gap-2.5 rounded border-l-4 border-coral bg-white p-4 shadow-chip">
        <Users className="mt-0.5 h-5 w-5 shrink-0 text-coral" />
        <div>
          <h4 className="m-0 mb-1 text-base font-bold text-ink">同行关系特别提醒</h4>
          <p className="m-0 text-sm leading-relaxed text-muted">{guide.companionNote}</p>
        </div>
      </div>

      {/* 偏好优化 */}
      {guide.preferenceAdvice.length > 0 && (
        <div className="mb-5 flex items-start gap-2.5 rounded border-l-4 border-green bg-white p-4 shadow-chip">
          <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-green" />
          <div>
            <h4 className="m-0 mb-1 text-base font-bold text-ink">偏好优化建议</h4>
            <ul className="m-0 list-disc pl-5 text-sm leading-relaxed text-muted">
              {guide.preferenceAdvice.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* 小红书攻略参考 */}
      <div className="mb-5 rounded bg-white p-4 shadow-chip">
        <div className="mb-2.5 flex items-center gap-2">
          <BookMarked className="h-5 w-5 text-green" />
          <h4 className="m-0 text-base font-bold text-ink md:text-[17px]">小红书热门攻略参考</h4>
          <span className="text-xs text-muted">同目的地 Top 5</span>
        </div>
        {loadingXhs ? (
          <div className="grid gap-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-16 animate-pulse rounded bg-line/40" />
            ))}
          </div>
        ) : xhsGuides.length === 0 ? (
          <p className="m-0 text-sm text-muted">暂无该目的地的攻略数据。</p>
        ) : (
          <div className="grid gap-2.5">
            {xhsGuides.map((g, i) => (
              <article key={i} className="grid gap-1.5 rounded border border-line bg-[#fbfaf6] p-3">
                <div className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-inkdeep text-[11px] font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="tnum inline-flex items-center gap-1">
                    <Heart className="h-3 w-3 fill-coral text-coral" />
                    {formatNumber(g.likes)} 赞
                  </span>
                  <span>@{g.author}</span>
                </div>
                <h5 className="m-0 text-[15px] font-bold text-ink">{g.title}</h5>
                <p className="m-0 text-xs leading-relaxed text-muted">{g.summary}</p>
                <a
                  className="inline-flex w-fit items-center gap-1 text-xs font-bold text-green hover:underline"
                  href={g.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  查看原攻略 <ExternalLink className="h-3 w-3" />
                </a>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* 操作 */}
      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => window.print()}
          className="btn btn-primary inline-flex min-h-[46px] items-center justify-center gap-2 rounded bg-coral px-[18px] py-3 font-bold text-white shadow-[0_12px_26px_rgba(217,102,79,0.32)] transition-transform hover:-translate-y-px"
        >
          <Printer className="h-4 w-4" /> 打印攻略
        </button>
        <button
          type="button"
          onClick={onReroll}
          className="btn btn-outline inline-flex min-h-[46px] items-center justify-center gap-2 rounded border border-line bg-white px-[18px] py-3 font-bold text-ink hover:border-green hover:text-green"
        >
          <RefreshCw className="h-4 w-4" /> 调整重新生成
        </button>
      </div>
    </div>
  );
}

// 每日行程卡片：早中晚 + 餐饮 + 提醒 一目了然
function DayCard({ day, index }: { day: GuideDay; index: number }) {
  return (
    <article className="overflow-hidden rounded border border-line bg-white shadow-chip">
      {/* 头部：第几天 + 标题 */}
      <header className="flex items-center gap-3 border-b border-line bg-[#fbfaf6] px-4 py-2.5">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-green text-sm font-bold text-white">
          D{index + 1}
        </span>
        <h5 className="m-0 text-base font-bold text-ink">{day.title.replace(/^D\d+\s*/, '')}</h5>
      </header>

      {/* 早中晚行程 */}
      <div className="grid gap-0">
        <TimeSlot icon={Sunrise} time="上午" text={day.morning} />
        <TimeSlot icon={Sun} time="下午" text={day.afternoon} />
        <TimeSlot icon={Moon} time="晚上" text={day.evening} />
      </div>

      {/* 当日餐饮 + 提醒（双列） */}
      {(day.meals?.length || day.tips?.length) ? (
        <div className="grid gap-0 border-t border-line sm:grid-cols-2">
          {day.meals && day.meals.length > 0 && (
            <div className="border-r border-line px-4 py-2.5">
              <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-amber">
                <Utensils className="h-3 w-3" /> 当日餐饮
              </div>
              <ul className="m-0 list-none space-y-0.5 pl-0 text-xs leading-relaxed text-muted">
                {day.meals.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </div>
          )}
          {day.tips && day.tips.length > 0 && (
            <div className="px-4 py-2.5">
              <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-coral">
                <Lightbulb className="h-3 w-3" /> 当日提醒
              </div>
              <ul className="m-0 list-disc pl-4 text-xs leading-relaxed text-muted">
                {day.tips.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : null}
    </article>
  );
}

// 时段行：图标 + 时段 + 内容
function TimeSlot({ icon: Icon, time, text }: { icon: typeof Sunrise; time: string; text: string }) {
  return (
    <div className="flex items-start gap-2.5 border-b border-line/50 px-4 py-2.5 last:border-0">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-green" />
      <div className="flex-1">
        <span className="mr-2 text-xs font-bold text-ink">{time}</span>
        <span className="text-sm leading-relaxed text-muted">{text}</span>
      </div>
    </div>
  );
}

// 摘要小卡片：4 列压缩总览
function MiniBlock({ icon: Icon, title, lines }: { icon: typeof MapPin; title: string; lines: string[] }) {
  return (
    <div className="rounded border border-line bg-white p-3">
      <div className="mb-1.5 flex items-center gap-1.5">
        <Icon className="h-3.5 w-3.5 text-green" />
        <span className="text-xs font-bold text-ink">{title}</span>
      </div>
      <ul className="m-0 list-disc pl-4 text-[11px] leading-relaxed text-muted">
        {lines.slice(0, 2).map((l, i) => (
          <li key={i}>{l}</li>
        ))}
      </ul>
    </div>
  );
}
