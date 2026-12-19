import { useParams } from 'react-router-dom';
import DataNotice from '@/components/DataNotice/DataNotice.jsx';
import { projects } from '@/content/projects.js';
import NextProject from '@/features/project/NextProject.jsx';
import ProjectPlayer from '@/features/project/ProjectPlayer.jsx';
import ProjectStory from '@/features/project/ProjectStory.jsx';
import { useDocumentTitle } from '@/hooks/useDocumentTitle.js';

export default function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  useDocumentTitle(project?.title);

  if (!project) {
    return (
      <DataNotice
        title="This project isn’t here. It may have been renamed."
        action={{ label: 'See all work', to: '/#work' }}
      />
    );
  }

  const siblings = projects.filter(({ format }) => format === project.format);
  const next = siblings[(siblings.indexOf(project) + 1) % siblings.length];

  return (
    <article>
      <ProjectPlayer project={project} />
      <ProjectStory {...project} />
      {next !== project && <NextProject project={next} />}
    </article>
  );
}
