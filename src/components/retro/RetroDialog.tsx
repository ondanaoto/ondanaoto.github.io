import { useEffect, useRef, useState, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const CLOSE_MS = 160;

interface RetroDialogProps {
  open: boolean;
  titleId: string;
  onClose: () => void;
  children: ReactNode;
}

export default function RetroDialog({
  open,
  titleId,
  onClose,
  children,
}: RetroDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);

  const requestClose = () => {
    if (closing) return;
    if (prefersReducedMotion()) {
      onClose();
      return;
    }
    setClosing(true);
    window.setTimeout(() => {
      setClosing(false);
      onClose();
    }, CLOSE_MS);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className={closing ? "retro-dialog is-closing" : "retro-dialog"}
      onCancel={(e) => {
        e.preventDefault();
        requestClose();
      }}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose();
      }}
    >
      {open && (
        <>
          <div className="retro-titlebar shrink-0 justify-between">
            <span className="flex gap-1.5">
              <button
                type="button"
                className="dot dot-close"
                aria-hidden="true"
                tabIndex={-1}
                onClick={requestClose}
              />
              <span className="dot" aria-hidden="true" />
              <span className="dot" aria-hidden="true" />
            </span>
            <button
              type="button"
              className="retro-dialog-close"
              aria-label="閉じる"
              onClick={requestClose}
            >
              ×
            </button>
          </div>
          <div className="retro-dialog-body">{children}</div>
        </>
      )}
    </dialog>
  );
}
