import type { CanvasElement, TemplateId } from "@/src/lib/editor/demo-editor-data";

export interface EditorProjectDocument {
  activeTemplateId: TemplateId;
  selectedElementId: string | null;
  elements: CanvasElement[];
}

export function getProjectStorageKey(projectId: string) {
  return `collage-project:${projectId}`;
}

export function createEditorProjectDocument(
  activeTemplateId: TemplateId,
  selectedElementId: string | null,
  elements: CanvasElement[]
): EditorProjectDocument {
  return {
    activeTemplateId,
    selectedElementId,
    elements
  };
}

export function parseEditorProjectDocument(rawValue: string | null): EditorProjectDocument | null {
  if (!rawValue) {
    return null;
  }

  try {
    const parsed = JSON.parse(rawValue) as Partial<EditorProjectDocument>;

    if (!parsed.activeTemplateId || !Array.isArray(parsed.elements)) {
      return null;
    }

    return {
      activeTemplateId: parsed.activeTemplateId,
      selectedElementId: parsed.selectedElementId ?? parsed.elements[0]?.id ?? null,
      elements: parsed.elements
    };
  } catch {
    return null;
  }
}
