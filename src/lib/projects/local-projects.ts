import type { TemplateId } from "@/src/lib/editor/demo-editor-data";

export interface LocalProjectSummary {
  id: string;
  name: string;
  canvasPreset: string;
  templateId: TemplateId;
  updatedAt: string;
}

const PROJECTS_STORAGE_KEY = "collage-projects";

export function getProjectsStorageKey() {
  return PROJECTS_STORAGE_KEY;
}

export function createProjectId(name: string) {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/gi, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 32);

  return `${slug || "collage-project"}-${crypto.randomUUID().slice(0, 8)}`;
}

export function parseStoredProjects(rawValue: string | null): LocalProjectSummary[] {
  if (!rawValue) {
    return [];
  }

  try {
    const parsed = JSON.parse(rawValue) as LocalProjectSummary[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function readStoredProjects() {
  return parseStoredProjects(window.localStorage.getItem(getProjectsStorageKey()));
}

export function upsertStoredProject(nextProject: LocalProjectSummary) {
  const currentProjects = readStoredProjects().filter((project) => project.id !== nextProject.id);
  const nextProjects = [nextProject, ...currentProjects];
  window.localStorage.setItem(getProjectsStorageKey(), JSON.stringify(nextProjects));
  return nextProjects;
}

export function findStoredProject(projectId: string) {
  return readStoredProjects().find((project) => project.id === projectId) ?? null;
}
