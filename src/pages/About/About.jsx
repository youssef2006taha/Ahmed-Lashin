import CallToAction from '../../components/common/CallToAction';
import AboutHeader from './sections/AboutHeader';
import StorySection from './sections/StorySection';
import ValuesSection from './sections/ValuesSection';

export default function About({ data }) {
  return (
    <>
      <AboutHeader data={data.about} />
      <StorySection data={data.about} commonData={data.common} />
      <ValuesSection data={data.about} />
      <CallToAction data={data.common} />
    </>
  );
}
