import Container from '../../../components/common/Container';
import SectionHeading from '../../../components/common/SectionHeading';
import ServiceCard from '../../../components/common/ServiceCard';

export default function ServicesListSection({ data, commonData }) {
  return (
    <section className="py-section-y-padding">
      <Container>
        <SectionHeading data={{ eyebrow: data.eyebrow, title: data.title }} />
        <div className="grid grid-cols-1 border-s border-t border-primary sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((service, index) => (
            <ServiceCard key={service.id} data={service} index={index} />
          ))}
        </div>
        <p className="mt-8 text-xs leading-6 text-text-muted">{commonData.demoNote}</p>
      </Container>
    </section>
  );
}
