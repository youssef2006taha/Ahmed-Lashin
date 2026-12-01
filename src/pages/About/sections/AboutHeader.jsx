import PageHeader from '../../../components/common/PageHeader';

export default function AboutHeader({ data }) {
  return (
    <PageHeader data={{ ...data, description: data.intro }} />
  );
}
