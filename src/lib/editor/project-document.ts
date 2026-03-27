import { editorAssets, type CanvasElement, type EditorAsset, type TemplateId } from "@/src/lib/editor/demo-editor-data";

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
      elements: parsed.elements.map((element, index) => ({
        ...element,
        kind: element.kind ?? "image",
        content: element.content ?? element.name ?? `元素 ${index + 1}`,
        x: typeof element.x === "number" ? element.x : 72 + index * 24,
        y: typeof element.y === "number" ? element.y : 72 + index * 24,
        width: typeof element.width === "number" ? element.width : 210,
        height: typeof element.height === "number" ? element.height : 280,
        brightness: typeof element.brightness === "number" ? element.brightness : 0
      })),
      assets: Array.isArray(parsed.assets)
        ? parsed.assets.map((asset) => {
            const demoAsset = editorAssets.find((entry) => entry.id === asset.id);

            return {
              ...demoAsset,
              ...asset,
              previewUrl: asset.previewUrl ?? demoAsset?.previewUrl
            };
          })
        : []
    };
  } catch {
    return null;
  }
}
