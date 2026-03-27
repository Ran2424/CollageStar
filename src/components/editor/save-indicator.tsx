interface SaveIndicatorProps {
  status: string;
}

export function SaveIndicator({ status }: SaveIndicatorProps) {
  return <span className="save-indicator">{status}</span>;
}
