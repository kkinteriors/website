import React from 'react';
import type { Project } from '../types';
import { ProjectAtlas } from './ProjectAtlas';

interface FeaturedProjectsProps {
  onOpenProject: (project: Project) => void;
  projects?: Project[];
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ onOpenProject, projects }) => {
  return (
    <ProjectAtlas
      onOpenProject={onOpenProject}
      projects={projects ?? []}
    />
  );
};
