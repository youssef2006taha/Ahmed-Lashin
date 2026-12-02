import Container from './Container';
import ColorfulBgCircles from '../ui/ColorfulBgCircles';

const smallLogoSrc = `${import.meta.env.BASE_URL}smallLogo.png`;

export default function PageHeader({ data }) {
  return (
    <section className="relative isolate overflow-hidden bg-bg-layout pt-25 pb-section-y-padding">
      <ColorfulBgCircles
        top="45%"
        right="-8rem"
        width={320}
        height={320}
        color="var(--color-ball-1)"
        blur={100}
        opacity={0.2}
        className="z-0"
      />
      <img
        src={smallLogoSrc}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 z-0 h-[min(85vw,720px)] w-[min(85vw,720px)] -translate-x-1/2 -translate-y-1/2 opacity-[0.07] select-none"
      />

      <Container className="relative z-10">
        <span className="text-xs font-semibold tracking-wider text-primary">
          {data.eyebrow}
        </span>
        <h1 className="mt-4 max-w-4xl whitespace-pre-line text-4xl font-medium leading-tight text-text-main sm:text-5xl lg:text-7xl">
          {data.title}
        </h1>
        {data.description && (
          <p className="mt-4 max-w-2xl leading-8 text-text-muted">{data.description}</p>
        )}
      </Container>
    </section>
  );
}
