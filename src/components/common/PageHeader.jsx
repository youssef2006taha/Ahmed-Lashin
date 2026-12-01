import Container from './Container';

export default function PageHeader({ data }) {
  return (
    <section className="bg-bg-layout pt-25 pb-section-y-padding ">
      <Container>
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
