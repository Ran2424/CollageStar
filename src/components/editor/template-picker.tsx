import type { EditorTemplate, TemplateId } from "@/src/lib/editor/demo-editor-data";

interface TemplatePickerProps {
  templates: EditorTemplate[];
  activeTemplateId: TemplateId;
  onSelect: (templateId: TemplateId) => void;
}

export function TemplatePicker({
  templates,
  activeTemplateId,
  onSelect
}: TemplatePickerProps) {
  return (
    <section className="editor-panel" aria-label="模板面板">
      <div className="panel-header">
        <div>
          <p className="panel-kicker">Auto Layout</p>
          <h2>模板库</h2>
        </div>
        <span className="panel-pill">4 个模板</span>
      </div>
      <div className="template-grid">
        {templates.map((template) => {
          const active = template.id === activeTemplateId;

          return (
            <button
              key={template.id}
              type="button"
              className={active ? "template-card active" : "template-card"}
              onClick={() => onSelect(template.id)}
              aria-pressed={active}
              aria-label={`切换到模板 ${template.name}`}
            >
              <span className="template-swatch" style={{ backgroundColor: template.accent }} />
              <span className="template-mood">{template.mood}</span>
              <strong>{template.name}</strong>
              <span>{template.description}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
