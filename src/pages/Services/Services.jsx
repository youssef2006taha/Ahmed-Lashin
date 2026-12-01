import CallToAction from '../../components/common/CallToAction';
import ServicesHeader from './sections/ServicesHeader';
import ServicesListSection from './sections/ServicesListSection';

export default function Services({ data }) {
  return (
    <>
      <ServicesHeader data={data.services} />
      <ServicesListSection
        data={data.services}
        commonData={data.common}
      />
      <CallToAction data={data.common} />
    </>
  );
}
