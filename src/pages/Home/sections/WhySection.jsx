import { Check } from 'lucide-react';
import Container from '../../../components/common/Container';
import SectionHeading from '../../../components/common/SectionHeading';

export default function WhySection({ data }) {
  return (
    <section className="py-section-y-padding bg-bg-layout text-text-main">
      <Container className="grid gap-10 md:grid-cols-2 md:gap-20">
        <SectionHeading
          data={{ eyebrow: data.whyLabel, title: data.whyTitle }}
        />
        <div className="border-t border-primary">
          {data.whyPoints.map((point, index) => (
            <div
              className="grid grid-cols-[36px_1fr_18px] items-center gap-4 border-b border-primary/30 py-5"
              key={point}
            >
              <span className="text-xs text-primary">0{index + 1}</span>
              <p className="m-0 text-sm">{point}</p>
              <Check size={17} className="text-primary" />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
