import { Compass, Handshake, Heart, Ruler } from 'lucide-react';
import Container from '../../../components/common/Container';
import SectionHeading from '../../../components/common/SectionHeading';

const icons = [Ruler, Compass, Heart, Handshake];

export default function ValuesSection({ data }) {
  return (
    <section className="bg-bg-layout py-section-y-padding">
      <Container>
        <SectionHeading
          data={{ eyebrow: data.valuesTitle, title: data.valuesTitle }}
        />

        <div className="grid grid-cols-2 border-b border-e border-bg-layout lg:grid-cols-4">
          {data.values.map((value, index) => {
            const Icon = icons[index];

            return (
              <article
                className="min-h-52 border-s border-t border-bg-layout bg-bg-main p-4 sm:p-6"
                key={value.title}
              >
                <span className="mb-5 grid size-11 place-items-center border border-bg-layout text-primary">
                  <Icon size={21} />
                </span>
                <span className="float-end text-xs text-text-light">0{index + 1}</span>
                <h3 className="mb-2 text-base font-medium text-text-main">{value.title}</h3>
                <p className="text-xs leading-6 text-text-muted">{value.text}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
