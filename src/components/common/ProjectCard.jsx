import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useSelector } from 'react-redux';

export default function ProjectCard({ data, commonData }) {

  return (
    <article className="min-w-0 bg-bg-surface">
      <div className="relative overflow-hidden bg-bg-layout">
        <img
          className="aspect-[1.24/1] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
          src={data.image}
          alt={data.title}
          loading="lazy"
        />
        <span className="absolute start-3 top-3 bg-primary-inverse/80 px-2 py-1.5 text-[10px] text-text-inverse">
          {commonData.demo}
        </span>
      </div>
      <div className="relative border border-t-0 border-bg-layout p-5">
        <span className="text-[11px] text-primary">{data.type}</span>
        <h3 className="mb-2 mt-1 text-lg font-medium text-text-main">{data.title}</h3>
        <p className="text-xs leading-6 text-text-muted">{data.description}</p>
      </div>
    </article>
  );
}
