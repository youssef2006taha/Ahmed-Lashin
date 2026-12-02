import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useSelector } from 'react-redux';
import Container from '../../../components/common/Container';
import SectionHeading from '../../../components/common/SectionHeading';
import Button from '../../../components/ui/Button';
import GalleryCard from '../../../components/common/GalleryCard';
import { projectsImgs } from '../../../utils/projectsImgs';

export default function ProjectsSection({ data, commonData }) {
  const isArabic = useSelector((state) => state.lang.currentLang === 'ar');

  return (
    <section className="py-section-y-padding sm:py-24">
      <Container>
        <div className="flex flex-col items-start justify-between sm:gap-2 sm:flex-row sm:items-center pb-8 sm:pb-0">
          <SectionHeading
            data={{ eyebrow: data.projectsLabel, title: data.projectsTitle }}
          />
          <Button className="bg-bg-secondary px-5 hover:bg-bg-surface whitespace-nowrap" to="/projects" variant="text">
            {commonData.viewProjects}
            {isArabic ? <ArrowUpLeft size={17} /> : <ArrowUpRight size={17} />}
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projectsImgs.slice(0, 3).map((image, index) => (
            <GalleryCard
              key={image}
              image={image}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
