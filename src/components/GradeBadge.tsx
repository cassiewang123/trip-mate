import type { HotelGrade } from '@shared/types';

// 酒店等级徽章颜色映射
const GRADE_STYLES: Record<HotelGrade, string> = {
  经济: 'bg-gray-100 text-gray-700 border-gray-300',
  舒适: 'bg-blue-50 text-blue-700 border-blue-300',
  高端: 'bg-amber-50 text-amber-700 border-amber-400',
  奢华: 'bg-purple-50 text-purple-700 border-purple-400',
};

export default function GradeBadge({ grade }: { grade: HotelGrade }) {
  return (
    <span
      className={`inline-flex items-center rounded border px-1.5 py-0.5 text-[11px] font-bold ${GRADE_STYLES[grade]}`}
    >
      {grade}
    </span>
  );
}
