import { useState, useRef, useEffect } from 'react';
import { Wand2, Loader2, ChevronDown, Users, Calendar, MapPin } from 'lucide-react';
import { useDestinations } from '@/hooks/useDestinations';
import { useCompanions } from '@/hooks/useDestinations';
import { useAppStore } from '@/store/appStore';
import { api } from '@/lib/api';
import GuideResult from './GuideResult';
import type { GenerateGuideRequest, GenerateGuideResponse } from '@shared/types';

const months = ['1 月', '2 月', '3 月', '4 月', '5 月', '6 月', '7 月', '8 月', '9 月', '10 月', '11 月', '12 月'];
const periods = ['上旬', '中旬', '下旬', '节假日'];
const budgetPresets = [
  '¥5,000-10,000 / 人',
  '¥10,000-20,000 / 人',
  '¥20,000-40,000 / 人',
  '¥40,000+ / 人',
];
const preferences = ['独行安全', '美食探店', '摄影机位', '慢节奏', '高端酒店', '轻户外'];

export default function GuideGenerator() {
  const { destinations } = useDestinations();
  const { companions } = useCompanions();
  const { companionKey, preference, quickDestination, setQuickDestination } = useAppStore();

  // 核心 3 项
  const [destination, setDestination] = useState(quickDestination);
  const [days, setDays] = useState(6);
  const [companion, setCompanion] = useState(companionKey);
  // 可选细化（默认折叠）
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [year, setYear] = useState('2026');
  const [month, setMonth] = useState('10 月');
  const [period, setPeriod] = useState('中旬');
  const [budget, setBudget] = useState('¥10,000-20,000 / 人');
  const [pref, setPref] = useState(preference);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    setDestination(quickDestination);
  }, [quickDestination]);

  const [loading, setLoading] = useState(false);
  const [guide, setGuide] = useState<GenerateGuideResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) {
      setError('请输入或选择目的地');
      return;
    }
    setLoading(true);
    setError(null);
    const body: GenerateGuideRequest = {
      destination: destination.trim(),
      year,
      month,
      period,
      days,
      budget,
      companion,
      preference: pref,
      notes: notes.trim() || undefined,
    };
    api
      .generateGuide(body)
      .then((data) => {
        setGuide(data);
        setTimeout(() => {
          resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 50);
      })
      .catch(() => {
        setError('生成失败，请检查后端服务是否启动后重试。');
      })
      .finally(() => setLoading(false));
  };

  return (
    <section id="planner" className="bg-white py-14 md:py-16">
      <div className="mx-auto w-[min(880px,calc(100%-32px))]">
        {/* 标题 */}
        <div className="mb-6 text-center">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-coral/10 px-3 py-1.5 text-xs font-bold text-coral">
            <Wand2 className="h-3.5 w-3.5" /> AI 生成完整攻略
          </div>
          <h2 className="m-0 mb-2 font-display text-[clamp(28px,4vw,42px)] leading-tight text-ink">
            填写出行信息，拿到一份可执行的攻略
          </h2>
          <p className="m-0 leading-[1.8] text-muted">
            核心三项填好就能生成，细化项可选。目的地和预算都可自由输入。
          </p>
        </div>

        {/* 表单卡片 */}
        <form onSubmit={onSubmit} className="rounded border border-line bg-paper p-5 shadow-card md:p-6">
          {/* 第一步：核心 3 项 */}
          <div className="mb-4">
            <div className="mb-3 flex items-center gap-2 text-sm font-bold text-ink">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-green text-xs text-white">1</span>
              核心信息
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {/* 目的地（占两列） */}
              <label className="grid gap-[7px] text-[13px] font-bold text-[#344250] sm:col-span-2">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-green" /> 目的地（可输入或选择）
                </span>
                <input
                  className={inputCls}
                  list="gen-dest-options"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="如：昆明、大理、东京，或直接输入任意目的地"
                />
                <datalist id="gen-dest-options">
                  {destinations.map((d) => (
                    <option key={d.value} value={d.value}>
                      {d.label}
                    </option>
                  ))}
                </datalist>
              </label>

              {/* 天数 */}
              <label className="grid gap-[7px] text-[13px] font-bold text-[#344250]">
                旅行天数
                <input
                  type="number"
                  min={1}
                  value={days}
                  onChange={(e) => setDays(Math.max(1, Number(e.target.value) || 1))}
                  className={`${inputCls} tnum`}
                />
              </label>

              {/* 同行关系 */}
              <label className="grid gap-[7px] text-[13px] font-bold text-[#344250]">
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3.5 w-3.5 text-green" /> 同行人
                </span>
                <select value={companion} onChange={(e) => setCompanion(e.target.value)} className={inputCls}>
                  {companions.map((c) => (
                    <option key={c.key} value={c.key}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {/* 第二步：可选细化（折叠） */}
          <div className="border-t border-line pt-3">
            <button
              type="button"
              onClick={() => setShowAdvanced((v) => !v)}
              className="flex w-full items-center justify-between rounded px-1 py-1.5 text-sm font-bold text-ink hover:text-green"
              aria-expanded={showAdvanced}
            >
              <span className="inline-flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-line/60 text-xs text-ink">2</span>
                细化偏好（可选）
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${showAdvanced ? 'rotate-180' : ''}`}
              />
            </button>

            {showAdvanced && (
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="grid gap-[7px] text-[13px] font-bold text-[#344250]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-green" /> 出发年份
                  </span>
                  <select value={year} onChange={(e) => setYear(e.target.value)} className={inputCls}>
                    <option>2026</option>
                    <option>2027</option>
                    <option>2028</option>
                  </select>
                </label>

                <label className="grid gap-[7px] text-[13px] font-bold text-[#344250]">
                  出发月份
                  <select value={month} onChange={(e) => setMonth(e.target.value)} className={inputCls}>
                    {months.map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </label>

                <label className="grid gap-[7px] text-[13px] font-bold text-[#344250]">
                  出发时段
                  <select value={period} onChange={(e) => setPeriod(e.target.value)} className={inputCls}>
                    {periods.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </label>

                <label className="grid gap-[7px] text-[13px] font-bold text-[#344250]">
                  预算范围（可输入或选择）
                  <input
                    className={inputCls}
                    list="budget-options"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder="如：¥15,000 / 人"
                  />
                  <datalist id="budget-options">
                    {budgetPresets.map((b) => (
                      <option key={b} value={b} />
                    ))}
                  </datalist>
                </label>

                <label className="grid gap-[7px] text-[13px] font-bold text-[#344250]">
                  旅行偏好
                  <select value={pref} onChange={(e) => setPref(e.target.value)} className={inputCls}>
                    {preferences.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </label>

                <label className="grid gap-[7px] text-[13px] font-bold text-[#344250] sm:col-span-2">
                  特别要求
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="例如：不想早起、想住景区附近、需要安排生日晚餐"
                    className={`${inputCls} min-h-[80px] resize-vertical`}
                  />
                </label>
              </div>
            )}
          </div>

          {/* 提交按钮 */}
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded bg-coral px-[18px] py-3 font-bold text-white shadow-[0_12px_26px_rgba(217,102,79,0.32)] transition-transform hover:-translate-y-px disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> 生成中…
              </>
            ) : (
              <>
                <Wand2 className="h-4 w-4" /> 生成攻略
              </>
            )}
          </button>
          {error && <p className="mt-2 text-sm text-coral">{error}</p>}
        </form>
      </div>

      <div ref={resultRef} className="mx-auto mt-7 w-[min(1180px,calc(100%-32px))]">
        {guide && <GuideResult guide={guide} destination={destination} onReroll={() => setGuide(null)} />}
      </div>
    </section>
  );
}

const inputCls =
  'min-h-[44px] w-full rounded border border-line bg-white px-3 py-[11px] text-ink outline-none focus:border-green focus:shadow-[0_0_0_3px_rgba(23,107,93,0.12)]';
