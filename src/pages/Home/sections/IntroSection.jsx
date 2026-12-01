import { ArrowUpLeft, ArrowUpRight, Check } from 'lucide-react';
import { useSelector } from 'react-redux';
import Button from '../../../components/ui/Button';
import Container from '../../../components/common/Container';

export default function IntroSection({ data, commonData }) {
  const isArabic = useSelector((state) => state.lang.currentLang === 'ar');

  return (
    <section className="py-section-y-padding" id="introduction">
      <Container className="container grid items-center gap-12 md:grid-cols-2 lg:gap-24">
        <div className="relative pb-6 ps-6">
          <div className="absolute bottom-0 start-0 h-5/6 w-5/6 border border-primary" />
          <img
            className="relative aspect-[1/0.86] w-full object-cover"
            src="/images/still-house.jpg"
            alt={data.introTitle.replace('\n', ' ')}
            loading="lazy"
          />
        </div>

        <div>
          <span className="text-xs font-semibold text-primary">{data.introLabel}</span>
          <h2 className="my-4 whitespace-pre-line text-4xl font-medium leading-tight text-text-main sm:text-5xl">
            {data.introTitle}
          </h2>
          <p className="leading-8 text-text-muted">{data.introText}</p>

          <ul className="my-6 grid gap-3">
            {data.introPoints.map((point) => (
              <li className="flex items-center gap-3 text-sm text-text-main" key={point}>
                <Check size={17} className="shrink-0 text-primary" />
                {point}
              </li>
            ))}
          </ul>

          <Button to="/about" variant="text" className='bg-bg-secondary px-5 hover:bg-bg-surface'>
            {commonData.learnMore}
            {isArabic ? <ArrowUpLeft size={17} /> : <ArrowUpRight size={17} />}
          </Button>
        </div>
      </Container>
    </section>
  );
}
