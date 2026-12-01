export default function SectionHeading({
  data,
  align = 'start',
  tone = 'default',
}) {
  const alignment = align === 'center' ? 'mx-auto text-center' : '';
  const titleColor = tone === 'inverse' ? 'text-text-inverse' : 'text-text-main';

  return (
    <div className={`mb-10 max-w-2xl ${alignment}`}>
      {data.eyebrow && (
        <span className="text-xs font-semibold tracking-wider text-primary">
          {data.eyebrow}
        </span>
      )}
      <h2 className={`mt-3 whitespace-pre-line text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl ${titleColor}`}>
        {data.title}
      </h2>
      {data.description && (
        <p className="mt-4 max-w-xl leading-8 text-text-muted">{data.description}</p>
      )}
    </div>
  );
}
