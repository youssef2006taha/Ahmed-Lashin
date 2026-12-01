import CallToAction from '../../components/common/CallToAction';
import HeroSection from './sections/HeroSection';
import IntroSection from './sections/IntroSection';
import ProjectsSection from './sections/ProjectsSection';
import ServicesSection from './sections/ServicesSection';
import WhySection from './sections/WhySection';

export default function Home({ data }) {
  return (
    <>
      <HeroSection data={data.home} commonData={data.common} />
      <IntroSection data={data.home} commonData={data.common} />
      <ServicesSection
        data={data.home}
        serviceData={data.services}
        commonData={data.common}
      />
      <ProjectsSection
        data={data.home}
        projectData={data.projects}
        commonData={data.common}
      />
      <WhySection data={data.home} />
      <CallToAction data={data.common} />
    </>
  );
}
