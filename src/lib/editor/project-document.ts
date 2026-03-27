import type { CanvasElement, EditorAsset, TemplateId } from "@/src/lib/editor/demo-editor-data";

export interface EditorProjectDocument {
  activeTemplateId: TemplateId;
  selectedElementId: string | null;
  elements: CanvasElement[];
  assets: EditorAsset[];
}

export function getProjectStorageKey(projectId: string) {
  return `collage-project:${projectId}`;
}

export function createEditorProjectDocument(
  activeTemplateId: TemplateId,
  selectedElementId: string | null,
  elements: CanvasElement[],
  assets: EditorAsset[]
): EditorProjectDocument {
  return {
    activeTemplateId,
    selectedElementId,
    elements,
    assets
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
      elements: parsed.elements,
      assets: Array.isArray(parsed.assets) ? parsed.assets : []
    };
  } catch {
    return null;
  }
}
