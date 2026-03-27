import type { EditorAsset } from "@/src/lib/editor/demo-editor-data";

interface AssetSidebarProps {
  assets: EditorAsset[];
  onAddAsset: (assetId: string) => void;
  onUploadFiles: (files: FileList | null) => void;
}

export function AssetSidebar({ assets, onAddAsset, onUploadFiles }: AssetSidebarProps) {
  return (
    <section className="editor-panel" aria-label="素材面板">
      <div className="panel-header">
        <div>
          <p className="panel-kicker">Assets</p>
          <h2>素材池</h2>
        </div>
        <label className="ghost-button upload-label">
          上传图片
          <input
            type="file"
            accept="image/*"
            multiple
            className="visually-hidden"
            aria-label="上传本地图片"
            onChange={(event) => onUploadFiles(event.currentTarget.files)}
          />
        </label>
      </div>
      <div className="asset-list">
        {assets.map((asset) => (
          <article key={asset.id} className="asset-card">
            <div
              className="asset-preview"
              style={asset.previewUrl ? { backgroundImage: `url(${asset.previewUrl})`, backgroundSize: "cover" } : undefined}
            />
            <div className="asset-copy">
              <strong>{asset.name}</strong>
              <span>{asset.tone}</span>
            </div>
            <span className="asset-badge">{asset.badge}</span>
            <button
              type="button"
              className="secondary-pill"
              onClick={() => onAddAsset(asset.id)}
              aria-label={`把 ${asset.name} 加入画布`}
            >
              加入画布
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
