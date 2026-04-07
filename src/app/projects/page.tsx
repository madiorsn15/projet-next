import ProjectsSection from '@/components/projects';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Projects - Web Developer Portfolio',
  description: 'A showcase of my recent web development projects.',
};

export default function ProjectsPage() {
  return (
    <div className="flex-grow">
      <ProjectsSection />
    </div>
  );
}
