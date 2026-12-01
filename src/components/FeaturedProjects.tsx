import React from 'react';
import type { Project } from '../types';
import { ThreeCircularGalleryPrototype } from './ThreeCircularGalleryPrototype';

interface FeaturedProjectsProps {
  onOpenProject: (project: Project) => void;
  projects?: Project[];
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ onOpenProject, projects }) => {
  return (
    <ThreeCircularGalleryPrototype
      onOpenProject={onOpenProject}
      projects={projects}
      title="Circular Museum Rotunda • Selected Works"
      subtitle="Walk our curated architectural gallery promenade inspired by world-class museum pavilions. Real interior commissions displayed along the curving 3D walls."
      sectionNumber="03"
    />
  );
};
