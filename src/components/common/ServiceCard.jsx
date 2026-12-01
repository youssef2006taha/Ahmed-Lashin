import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useSelector } from 'react-redux';

export default function ServiceCard({ data, index = 0 }) {
  const isArabic = useSelector((state) => state.lang.currentLang === 'ar');
  const Icon = data.icon;

  return (
    <article className="group relative min-h-56 border-t border-r border-bg-layout bg-bg-main p-6 transition-colors hover:bg-bg-surface">
      <div className="mb-6 flex items-center justify-between">
        <span className="grid size-11 place-items-center border border-bg-layout text-primary">
          <Icon size={22} strokeWidth={1.5} />
        </span>
        <span className="font-text text-xs text-text-light">0{index + 1}</span>
      </div>
      <h3 className="mb-2 text-base font-medium text-text-main">{data.title}</h3>
      <p className="text-xs leading-6 text-text-muted">{data.text}</p>
    </article>
  );
}
