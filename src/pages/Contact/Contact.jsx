import ContactDetailsSection from './sections/ContactDetailsSection';
import ContactHeader from './sections/ContactHeader';

export default function Contact({ data }) {
  return (
    <>
      <ContactHeader data={data.contact} />
      <ContactDetailsSection
        data={data.contact}
        commonData={data.common}
      />
    </>
  );
}
