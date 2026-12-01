import Container from '../../../components/common/Container';

export default function StorySection({ data, commonData }) {
  return (
    <section className="py-section-y-padding">
      <Container className="grid items-center gap-10 md:grid-cols-2 lg:gap-20">
        <div className="relative">
          <img
            className="aspect-[1/1.04] w-full object-cover"
            src="/images/atelier-corner.jpg"
            alt={data.strengthsTitle}
            loading="lazy"
          />
          <span className="absolute start-3 top-3 bg-primary-inverse/80 px-2 py-1.5 text-[10px] text-text-inverse">
            {commonData.demo}
          </span>
        </div>

        <div>
          <span className="text-xs font-semibold text-primary">
            {data.strengthsTitle}
          </span>
          <p className="mt-4 leading-8 text-text-muted">{data.strengthsText}</p>

          <div className="mt-8 grid gap-6 border-t border-primary pt-6 sm:grid-cols-2">
            <article>
              <span className="text-xs font-semibold text-primary">01</span>
              <h2 className="mb-2 mt-2 text-xl font-medium text-text-main">
                {data.visionTitle}
              </h2>
              <p className="text-sm leading-7 text-text-muted">{data.visionText}</p>
            </article>
            <article>
              <span className="text-xs font-semibold text-primary">02</span>
              <h2 className="mb-2 mt-2 text-xl font-medium text-text-main">
                {data.missionTitle}
              </h2>
              <p className="text-sm leading-7 text-text-muted">{data.missionText}</p>
            </article>
          </div>
        </div>
      </Container>
    </section>
  );
}
