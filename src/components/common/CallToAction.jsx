import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useSelector } from 'react-redux';
import Button from '../ui/Button';
import Container from './Container';
import ColorfulBgCircles from '../ui/ColorfulBgCircles';

export default function CallToAction({ data }) {
  const isArabic = useSelector((state) => state.lang.currentLang === 'ar');

  return (
    <section className="bg-linear-45 from-bg-layout to-bg-ball-3 py-section-y-padding">
      <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <h2 className="mb-2 text-3xl font-medium sm:text-4xl">{data.ctaTitle}</h2>
          <p className="max-w-xl text-sm leading-7 text-text-muted">
            {data.ctaText}
          </p>
        </div>
        <Button to="/contact" variant="outline-light" className='!border-main-color !text-main-color hover:!bg-main-color hover:!text-inverse-main-color'>
          {data.contactUs}
          {isArabic ? <ArrowUpLeft size={17} /> : <ArrowUpRight size={17} />}
        </Button>
      </Container>
    </section>
  );
}

