import { useState } from 'react';
import Container from '../../../components/common/Container';
import ProjectCard from '../../../components/common/ProjectCard';

export default function GallerySection({ data, commonData }) {
  const [filter, setFilter] = useState('all');
  const filters = [
    { id: 'all', label: data.filters.all },
    { id: 'residential', label: data.filters.residential },
    { id: 'commercial', label: data.filters.commercial },
  ];
  const filteredProjects = data.items.filter(
    (project) => filter === 'all' || project.category === filter,
  );

  return (
    <section className="py-section-y-padding">
      <Container>
        <div
          className="w-fit mb-8 flex flex-wrap"
          role="group"
          aria-label={data.eyebrow}
        >
          {filters.map((item) => (
            <button
              key={item.id}
              className={`border-b px-4 py-3 text-xs transition-colors ${
                filter === item.id
                  ? 'border-primary text-text-main'
                  : 'border-bg-layout text-text-muted hover:border-primary'
              }`}
              onClick={() => setFilter(item.id)}
              type="button"
              aria-pressed={filter === item.id}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              data={project}
              commonData={commonData}
            />
          ))}
        </div>

        <p className="mt-8 text-xs leading-6 text-text-muted">{commonData.demoNote}</p>
      </Container>
    </section>
  );
}
