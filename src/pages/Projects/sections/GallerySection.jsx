import Container from '../../../components/common/Container';
import { projectsImgs } from '../../../utils/projectsImgs';
import GalleryCard from '../../../components/common/GalleryCard';

export default function GallerySection() {
  return (
    <section className="py-section-y-padding">
      <Container>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projectsImgs.map((image, index) => (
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

