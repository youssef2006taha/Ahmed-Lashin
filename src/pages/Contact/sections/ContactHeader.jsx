import PageHeader from '../../../components/common/PageHeader';

export default function ContactHeader({ data }) {
  return <PageHeader data={{ ...data, description: data.intro }} />;
}
