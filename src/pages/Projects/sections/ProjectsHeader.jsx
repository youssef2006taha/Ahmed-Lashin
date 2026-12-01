import PageHeader from '../../../components/common/PageHeader';

export default function ProjectsHeader({ data }) {
  return <PageHeader data={{ ...data, description: data.intro }} />;
}
