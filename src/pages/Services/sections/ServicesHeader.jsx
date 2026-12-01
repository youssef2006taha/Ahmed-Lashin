import PageHeader from '../../../components/common/PageHeader';

export default function ServicesHeader({ data }) {
  return <PageHeader data={{ ...data, description: data.intro }} />;
}
