import CallToAction from '../../components/common/CallToAction';
import GallerySection from './sections/GallerySection';
import ProjectsHeader from './sections/ProjectsHeader';

export default function Projects({ data }) {
  return (
    <>
      <ProjectsHeader data={data.projects} />
      <GallerySection data={data.projects} commonData={data.common} />
      <CallToAction data={data.common} />
    </>
  );
}
