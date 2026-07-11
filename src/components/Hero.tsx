import { ArrowRight, MapPin, Wand2, Printer } from 'lucide-react';
import NavBar from './NavBar';

// Hero 背景图：使用 trae 文生图接口生成旅行风景
const heroBg =
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=' +
  encodeURIComponent(
    'aerial coastal highway winding along rugged cliffside at turquoise ocean, warm golden hour light, soft sea mist, lone lighthouse in distance, cinematic editorial travel photography, wide panoramic composition, muted teal and amber tones',
  ) +
  '&image_size=landscape_16_9';

const steps = [
  { icon: MapPin, title: '1. 填写出行情境', desc: '目的地、日期、天数、同行人、预算、偏好，一次填齐' },
  { icon: Wand2, title: '2. AI 生成完整方案', desc: '每日路线、酒店比价、预算拆解、避坑提醒一并产出' },
  { icon: Printer, title: '3. 打印带走', desc: '一份可执行的攻略，直接出发' },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="grid min-h-[88vh] grid-rows-[auto_1fr] text-white"
      style={{
        background: `linear-gradient(90deg, rgba(13,28,36,0.86), rgba(13,28,36,0.5) 55%, rgba(13,28,36,0.3)), url("${heroBg}") center / cover`,
      }}
    >
      <NavBar />

      <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] grid-cols-1 items-center gap-10 py-12 md:py-[60px] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
        {/* 左侧文案 + CTA */}
        <div className="max-w-[680px]">
          <div className="mb-[18px] inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-3 py-2 text-[13px] text-white backdrop-blur">
            一份表单 → 一份完整攻略
          </div>
          <h1 className="m-0 font-display text-[clamp(38px,6vw,72px)] font-bold leading-[0.98]">
            把复杂旅行，整理成一份可执行的专属计划
          </h1>
          <p className="mt-5 max-w-[560px] text-lg leading-[1.8] text-white md:mt-[22px] md:mb-[30px]">
            情侣、亲子、亲人、朋友、独行——填一次表单，AI 根据同行人群和偏好，即时生成每日路线、酒店比价、预算分配和避坑提醒。
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              className="btn btn-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded bg-coral px-[20px] py-3 font-bold text-white shadow-[0_12px_26px_rgba(217,102,79,0.32)] transition-transform hover:-translate-y-px"
              href="#planner"
            >
              开始规划 <ArrowRight className="h-4 w-4" />
            </a>
            <a
              className="btn btn-secondary inline-flex min-h-[48px] items-center justify-center gap-2 rounded border border-white/42 bg-white/12 px-[20px] py-3 font-bold text-white"
              href="#inspiration"
            >
              没想好去哪？看看灵感
            </a>
          </div>
        </div>

        {/* 右侧三步流程 */}
        <aside className="rounded border border-white/18 bg-white/8 p-6 backdrop-blur-md">
          <h2 className="m-0 mb-5 font-display text-2xl text-white">三步拿到你的攻略</h2>
          <ol className="m-0 list-none space-y-4 p-0">
            {steps.map((s) => (
              <li key={s.title} className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-coral/90 text-white">
                  <s.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="m-0 text-base font-bold text-white">{s.title}</h3>
                  <p className="m-0 mt-0.5 text-sm leading-relaxed text-white/85">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  );
}
