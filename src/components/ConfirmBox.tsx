interface ConfirmBoxProps {
  message: string;
  confirmLabel: string;
  busyLabel?: string;
  busy: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

function ConfirmBox({
  message,
  confirmLabel,
  busyLabel = "Please wait...",
  busy,
  onConfirm,
  onCancel,
}: ConfirmBoxProps) {
  return (
    <div
      className="confirm-box"
      role="alertdialog"
      aria-labelledby="confirm-text"
    >
      <p id="confirm-text">{message}</p>
      <div className="actions">
        <button
          type="button"
          className="button danger"
          onClick={onConfirm}
          disabled={busy}
        >
          {busy ? busyLabel : confirmLabel}
        </button>
        <button
          type="button"
          className="button secondary"
          onClick={onCancel}
          disabled={busy}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default ConfirmBox;
