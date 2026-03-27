interface LayerActionsProps {
  disabled?: boolean;
  onRotateLeft: () => void;
  onRotateRight: () => void;
  onBringForward: () => void;
  onSendBackward: () => void;
}

export function LayerActions({
  disabled,
  onRotateLeft,
  onRotateRight,
  onBringForward,
  onSendBackward
}: LayerActionsProps) {
  return (
    <div className="layer-actions">
      <button type="button" className="ghost-button" onClick={onRotateLeft} disabled={disabled}>
        -5°
      </button>
      <button type="button" className="ghost-button" onClick={onRotateRight} disabled={disabled}>
        +5°
      </button>
      <button type="button" className="ghost-button" onClick={onBringForward} disabled={disabled}>
        上移一层
      </button>
      <button type="button" className="ghost-button" onClick={onSendBackward} disabled={disabled}>
        下移一层
      </button>
    </div>
  );
}
