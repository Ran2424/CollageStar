import { LayerActions } from "@/src/components/editor/layer-actions";
import type { CanvasElement, EditorTemplate } from "@/src/lib/editor/demo-editor-data";

interface InspectorPanelProps {
  template: EditorTemplate;
  selectedElement: CanvasElement | undefined;
  onRotateLeft: () => void;
  onRotateRight: () => void;
  onBringForward: () => void;
  onSendBackward: () => void;
  onApplyFrame: (frame: string) => void;
  onApplyCardRatio: (aspectRatio: number) => void;
  onApplyFilter: (filterPreset: string) => void;
  onTextChange: (value: string) => void;
  onTextColorChange: (value: string) => void;
  onFontSizeChange: (value: number) => void;
  onFontFamilyChange: (value: string) => void;
  onBrightnessChange: (value: number) => void;
  onDeleteSelected: () => void;
  onSelectTemplateFrameSet?: () => void;
}

export function InspectorPanel({
  template,
  selectedElement,
  onRotateLeft,
  onRotateRight,
  onBringForward,
  onSendBackward,
  onApplyFrame,
  onApplyCardRatio,
  onApplyFilter,
  onTextChange,
  onTextColorChange,
  onFontSizeChange,
  onFontFamilyChange,
  onBrightnessChange,
  onDeleteSelected
}: InspectorPanelProps) {
  const filterPresets = ["暖调胶片", "冷蓝杂志", "柔和褪色"];
  const framePresets = ["经典白拍立得", "宽白边", "黑色相框"];
  const cardRatioPresets = [
    { label: "1:1", value: 1 },
    { label: "3:4", value: 3 / 4 },
    { label: "4:5", value: 4 / 5 },
    { label: "16:9", value: 16 / 9 }
  ];
  const fontFamilyPresets = [
    "\"Avenir Next\", \"PingFang SC\", sans-serif",
    "\"Georgia\", \"Times New Roman\", serif",
    "\"Futura\", \"PingFang SC\", sans-serif"
  ];

  const currentCardRatioLabel = selectedElement
    ? `${Math.round(selectedElement.aspectRatio * 100) / 100}:1`
    : "未设置";

  return (
    <aside className="editor-panel inspector-panel" role="complementary">
      <div className="panel-header">
        <div>
          <p className="panel-kicker">Inspector</p>
          <h2>属性调节</h2>
        </div>
        <span className="panel-pill">{template.name}</span>
      </div>

      <div className="inspector-block">
        <p className="inspector-label">当前选中元素</p>
        <strong aria-label="当前选中元素">{selectedElement?.name ?? "未选中元素"}</strong>
        <span aria-label="当前旋转角度">
          {selectedElement ? `${selectedElement.rotation}°` : "未设置"}
        </span>
        <span aria-label="当前边框样式">{selectedElement?.frame ?? "未设置"}</span>
        <span aria-label="当前滤镜">{selectedElement?.filterPreset ?? "未设置"}</span>
        <span aria-label="当前亮度">
          {selectedElement?.kind === "image" ? String(selectedElement.brightness) : "未设置"}
        </span>
        <span aria-label="当前坐标">
          {selectedElement ? `${selectedElement.x}, ${selectedElement.y}` : "未设置"}
        </span>
        <span aria-label="当前尺寸">
          {selectedElement ? `${selectedElement.width} × ${selectedElement.height}` : "未设置"}
        </span>
        <span aria-label="当前卡片比例">
          {selectedElement
            ? cardRatioPresets.find((preset) => Math.abs(preset.value - selectedElement.aspectRatio) < 0.01)?.label ??
              currentCardRatioLabel
            : "未设置"}
        </span>
      </div>

      <div className="inspector-block">
        <button type="button" className="ghost-button danger-button" onClick={onDeleteSelected} disabled={!selectedElement}>
          删除当前元素
        </button>
      </div>

      {selectedElement?.kind === "image" ? (
        <div className="inspector-block">
          <p className="inspector-label">滤镜建议</p>
          <div className="preset-stack">
            {filterPresets.map((filterPreset) => {
              const active = selectedElement.filterPreset === filterPreset;

              return (
                <button
                  key={filterPreset}
                  type="button"
                  className={active ? "preset-chip active" : "preset-chip"}
                  onClick={() => onApplyFilter(filterPreset)}
                  aria-label={`应用滤镜 ${filterPreset}`}
                >
                  {filterPreset}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {selectedElement?.kind === "image" ? (
        <div className="inspector-block">
          <label className="inspector-label" htmlFor="brightness-input">
            亮度
          </label>
          <input
            id="brightness-input"
            className="text-input"
            type="number"
            aria-label="亮度"
            value={selectedElement.brightness}
            onChange={(event) => onBrightnessChange(Number(event.target.value))}
          />
        </div>
      ) : null}

      <div className="inspector-block">
        <p className="inspector-label">快速排列</p>
        <LayerActions
          disabled={!selectedElement}
          onRotateLeft={onRotateLeft}
          onRotateRight={onRotateRight}
          onBringForward={onBringForward}
          onSendBackward={onSendBackward}
        />
      </div>

      {selectedElement?.kind === "image" ? (
        <div className="inspector-block">
          <p className="inspector-label">边框样式</p>
          <div className="preset-stack">
            {framePresets.map((framePreset) => {
              const active = selectedElement.frame === framePreset;

              return (
                <button
                  key={framePreset}
                  type="button"
                  className={active ? "preset-chip active" : "preset-chip"}
                  onClick={() => onApplyFrame(framePreset)}
                  aria-label={`应用边框 ${framePreset}`}
                >
                  {framePreset}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {selectedElement?.kind === "image" ? (
        <div className="inspector-block">
          <p className="inspector-label">卡片比例</p>
          <div className="preset-stack">
            {cardRatioPresets.map((preset) => {
              const active = Math.abs(selectedElement.aspectRatio - preset.value) < 0.01;

              return (
                <button
                  key={preset.label}
                  type="button"
                  className={active ? "preset-chip active" : "preset-chip"}
                  onClick={() => onApplyCardRatio(preset.value)}
                  aria-label={`应用卡片比例 ${preset.label}`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {selectedElement?.kind === "text" ? (
        <div className="inspector-block">
          <label className="inspector-label" htmlFor="text-content-input">
            文字内容
          </label>
          <input
            id="text-content-input"
            className="text-input"
            aria-label="文字内容"
            value={selectedElement.content}
            onChange={(event) => onTextChange(event.target.value)}
          />
          <label className="inspector-label" htmlFor="text-color-input">
            文字颜色
          </label>
          <input
            id="text-color-input"
            className="text-input"
            aria-label="文字颜色"
            value={selectedElement.textColor}
            onChange={(event) => onTextColorChange(event.target.value)}
          />
          <label className="inspector-label" htmlFor="font-size-input">
            字号
          </label>
          <input
            id="font-size-input"
            className="text-input"
            type="number"
            aria-label="字号"
            value={selectedElement.fontSize}
            onChange={(event) => onFontSizeChange(Number(event.target.value))}
          />
          <label className="inspector-label" htmlFor="font-family-input">
            字体
          </label>
          <select
            id="font-family-input"
            className="text-input"
            aria-label="字体"
            value={selectedElement.fontFamily}
            onChange={(event) => onFontFamilyChange(event.target.value)}
          >
            {fontFamilyPresets.map((fontFamily) => (
              <option key={fontFamily} value={fontFamily}>
                {fontFamily.includes("Georgia") ? "杂志衬线" : fontFamily.includes("Futura") ? "海报无衬线" : "默认手账体"}
              </option>
            ))}
          </select>
        </div>
      ) : null}
    </aside>
  );
}
