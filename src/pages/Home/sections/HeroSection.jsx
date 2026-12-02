import { ArrowDown, ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useSelector } from 'react-redux';
import Button from '../../../components/ui/Button';
import Container from '../../../components/common/Container';
import ColorfulBgCircles from '../../../components/ui/ColorfulBgCircles';

export default function HeroSection({ data, commonData }) {
  const isArabic = useSelector((state) => state.lang.currentLang === 'ar');
  const { theme } = useSelector((state) => state.ui)
  const gradientDirection = isArabic ? 'bg-gradient-to-l' : 'bg-gradient-to-r';

  return (
    <section className="relative isolate flex items-center overflow-hidden bg-bg-main pt-25 pb-section-y-padding text-text-inverse">
      <img
        className="absolute inset-0 size-full object-cover"
        src="/images/still-house.jpg"
        alt=""
        aria-hidden="true"
      />
      <div
        className={`absolute inset-0 ${gradientDirection} from-bg-main via-bg-main/80 to-bg-main/20`}
      />
      <ColorfulBgCircles
        top="20%"
        right="-2rem"
        width={380}
        height={380}
        color="var(--color-ball-1)"
        blur={theme == "dark" ? 150 : 65}
        opacity={0.38}
        className="z-[1]"
      />

      <Container className="relative z-10">
        <span className="inline-flex items-center gap-3 text-xs font-semibold text-primary">
          <span className="h-px w-6 bg-primary" />
          {data.eyebrow}
        </span>
        <h1 className="my-5 max-w-5xl whitespace-pre-line text-4xl xs:text-5xl font-medium leading-[1.12] text-text-main sm:text-6xl lg:text-8xl">
          {data.title}
        </h1>
        <p className="mb-8 max-w-xl text-sm leading-7 text-text-muted sm:text-base">
          {data.description}
        </p>

        <div className="flex flex-wrap gap-3">
          <Button to="/services">
            {commonData.explore}
            {isArabic ? <ArrowUpLeft size={17} /> : <ArrowUpRight size={17} />}
          </Button>
          <Button to="/contact" variant="outline-light" className='!border-main-color !text-main-color hover:!bg-main-color hover:!text-inverse-main-color'>
            {commonData.contactUs}
          </Button>
        </div>

        <div className="mt-15 flex items-center gap-6 border-t border-text-muted pt-4 text-[10px] text-text-muted">
          <a className="inline-flex text-text-muted items-center gap-2 text-text-inverse" href="#introduction">
            <ArrowDown size={16} />
            {commonData.learnMore}
          </a>
          <span className="ms-auto text-text-main rounded-full -bg-linear-45 from-primary-hover/20 to-primary-hover px-2 py-[2px]">{commonData.demo}</span>
        </div>
      </Container>
    </section>
  );
}
