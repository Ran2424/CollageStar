import type { CanvasElement, EditorTemplate } from "@/src/lib/editor/demo-editor-data";

interface CanvasStageProps {
  template: EditorTemplate;
  elements: CanvasElement[];
  selectedElementId: string | null;
  onSelectElement: (elementId: string) => void;
}

export function CanvasStage({
  template,
  elements,
  selectedElementId,
  onSelectElement
}: CanvasStageProps) {
  const orderedElements = [...elements].sort((left, right) => left.zIndex - right.zIndex);

  return (
    <main className="editor-canvas-shell">
      <div className="canvas-toolbar-row">
        <div>
          <p className="panel-kicker">Canvas</p>
          <h2>拼贴画布</h2>
        </div>
        <div className="canvas-meta">
          <span aria-label="当前模板">{template.name}</span>
          <span aria-label="元素计数">{orderedElements.length}</span>
        </div>
      </div>
      <div className="editor-canvas" data-template={template.id}>
        {orderedElements.map((element, index) => {
          const active = element.id === selectedElementId;

          return (
            <button
              key={element.id}
              type="button"
              className={active ? `canvas-item active canvas-item-${element.kind}` : `canvas-item canvas-item-${element.kind}`}
              style={{
                transform: `rotate(${element.rotation}deg) translateY(${index % 2 === 0 ? "0px" : "16px"})`,
                filter: element.kind === "image" ? `brightness(${100 + element.brightness}%)` : undefined
              }}
              onClick={() => onSelectElement(element.id)}
              aria-pressed={active}
              aria-label={`画布元素 ${element.content}`}
            >
              <span className="canvas-item-frame">{element.kind === "text" ? "文字层" : element.frame}</span>
              <strong>{element.content}</strong>
              <span>{element.rotation}°</span>
            </button>
          );
        })}
      </div>
    </main>
  );
}
