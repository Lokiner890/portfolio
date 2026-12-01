import { Text } from '@/components/ui';
import { PROJECTS_INFO } from '@/constants/arrayData';
import { ProjectsSection } from './components/ProjectsSection';

export const ProjectSection = () => {
  return (
    <section
      className="flex flex-col items-center justify-center w-full pt-16 max-w-360 gap-10"
      id="projects"
    >
      <Text as="h1" size="xxxl" weight="semibold">
        Projects
      </Text>
      {PROJECTS_INFO.map((project, index) => (
        <ProjectsSection key={index} number={index + 1} {...project} />
      ))}
    </section>
  );
};
