import { Compass } from 'lucide-react';

const links = [
  { href: '#planner', label: '开始规划' },
  { href: '#inspiration', label: '目的地灵感' },
];

export default function NavBar() {
  return (
    <nav
      aria-label="主导航"
      className="mx-auto flex w-[min(1180px,calc(100%-32px))] flex-col gap-3 py-5 md:flex-row md:items-center md:justify-between md:gap-5"
    >
      <a href="#top" className="flex items-center gap-2.5 font-extrabold text-white" aria-label="出逃计划 Trip Mate 首页">
        <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-white/85">
          <Compass className="h-4 w-4" />
        </span>
        <span className="flex items-baseline gap-1.5">
          <span className="font-display text-lg tracking-wide">出逃计划</span>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">Trip Mate</span>
        </span>
      </a>
      <div className="flex w-full items-center gap-5 overflow-x-auto pb-1 text-sm text-white md:w-auto md:overflow-visible">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="whitespace-nowrap transition-colors hover:text-white"
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
