import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useSelector } from 'react-redux';
import Container from '../../../components/common/Container';
import SectionHeading from '../../../components/common/SectionHeading';
import ServiceCard from '../../../components/common/ServiceCard';
import Button from '../../../components/ui/Button';

export default function ServicesSection({ data, serviceData, commonData }) {
  const isArabic = useSelector((state) => state.lang.currentLang === 'ar');

  return (
    <div className='relative'>
      
      <section className="bg-bg-layout py-section-y-padding">
        <Container>
          <SectionHeading
            data={{ eyebrow: data.servicesLabel, title: data.servicesTitle }}
          />
          <div className="grid grid-cols-1 border-s border-t border-bg-layout sm:grid-cols-2 lg:grid-cols-3">
            {serviceData.items.slice(0, 3).map((service, index) => (
              <ServiceCard key={service.id} data={service} index={index} />
            ))}
          </div>
          <div className="mt-8">
            <Button to="/services" variant="text" className='bg-bg-secondary px-5 hover:bg-bg-surface'>
              {commonData.seeAll}
              {isArabic ? <ArrowUpLeft size={17} /> : <ArrowUpRight size={17} />}
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
