import { SaveIndicator } from "@/src/components/editor/save-indicator";

interface ToolbarProps {
  projectName: string;
  canvasLabel: string;
  saveStatus: string;
  onAddText: () => void;
  onAddDecoration: () => void;
}

export function Toolbar({
  projectName,
  canvasLabel,
  saveStatus,
  onAddText,
  onAddDecoration
}: ToolbarProps) {
  return (
    <header className="editor-toolbar" role="banner">
      <div>
        <p className="editor-kicker">Editor Workspace</p>
        <h1>{projectName}</h1>
        <p className="editor-toolbar-meta">{canvasLabel}</p>
      </div>
      <div className="editor-toolbar-actions">
        <SaveIndicator status={saveStatus} />
        <button type="button" className="ghost-button" onClick={onAddText}>
          添加文字
        </button>
        <button type="button" className="ghost-button" onClick={onAddDecoration}>
          添加胶带装饰
        </button>
        <button type="button" className="ghost-button">
          撤销
        </button>
        <button type="button" className="ghost-button">
          预览
        </button>
        <button type="button" className="primary-pill">
          导出成图
        </button>
      </div>
    </header>
  );
}
