import { Project, ProjectsData } from './types';
import fs from 'fs';
import path from 'path';

// Projects live in data/projects.json and are read-only at runtime.
// To add or change a project, edit that file and redeploy.
const projectsFilePath = path.join(process.cwd(), 'data', 'projects.json');

// Read all projects
export function getProjects(): Project[] {
  try {
    const fileContents = fs.readFileSync(projectsFilePath, 'utf8');
    const data: ProjectsData = JSON.parse(fileContents);
    return data.projects;
  } catch (error) {
    console.error('Error reading projects:', error);
    return [];
  }
}

// Get a single project by ID
export function getProjectById(id: string): Project | null {
  const projects = getProjects();
  return projects.find(p => p.id === id) || null;
}
