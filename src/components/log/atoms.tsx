import { useEffect, useRef, useState } from "react";
import { Check, ChevronRight, Link2 } from "lucide-react";
import type { Goal, GoalRevision } from "@/types/log";
import { cn } from "@/lib/utils";

interface FieldBlockProps {
  label: string;
  children: React.ReactNode;
  className?: string;
}

export function FieldBlock({ label, children, className }: FieldBlockProps) {
  return (
    <div className={cn("min-w-0", className)}>
      <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1">
        {label}
      </div>
      <div className="text-sm leading-relaxed">{children}</div>
    </div>
  );
}

export function BulletList({ items }: { items: string[] }) {
  if (items.length === 0)
    return <span className="text-muted-foreground italic">(なし)</span>;
  return (
    <ul className="space-y-0.5">
      {items.map((it, i) => (
        <li key={i} className="flex gap-1.5">
          <span className="text-muted-foreground select-none">・</span>
          <span className="break-words min-w-0">{it}</span>
        </li>
      ))}
    </ul>
  );
}

export function ReviewBlock({
  label,
  items,
}: {
  label: string;
  items?: string[];
}) {
  if (!items || items.length === 0) return null;

  return (
    <FieldBlock label={label}>
      <div className="pl-2">
        <BulletList items={items} />
      </div>
    </FieldBlock>
  );
}

export function hasAnyReview(entry: {
  wins?: string[];
  reflection?: string[];
  improvement?: string[];
}): boolean {
  return (
    (entry.wins?.length ?? 0) > 0 ||
    (entry.reflection?.length ?? 0) > 0 ||
    (entry.improvement?.length ?? 0) > 0
  );
}

function ScoreBar({ score }: { score: number }) {
  const pct = Math.max(0, Math.min(100, score));
  return (
    <div className="flex items-center gap-2 mt-1">
      <div
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        className="relative h-1.5 w-28 rounded-full bg-secondary overflow-hidden"
      >
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-foreground/70"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-xs font-mono tabular-nums text-muted-foreground">
        {pct}
      </span>
    </div>
  );
}

function normalizeGoal(g: Goal): {
  text: string;
  score?: number;
  note?: string;
  history?: GoalRevision[];
} {
  return typeof g === "string" ? { text: g } : g;
}

function GoalHistory({ history }: { history: GoalRevision[] }) {
  const [open, setOpen] = useState(false);
  if (history.length === 0) return null;
  return (
    <div className="mt-1">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground cursor-pointer select-none"
      >
        <ChevronRight
          className={cn(
            "size-3 shrink-0 transition-transform",
            open && "rotate-90",
          )}
        />
        修正履歴 ({history.length})
      </button>
      {open && (
        <ol className="mt-1 ml-1 pl-3 space-y-1.5 border-l border-border">
          {history.map((h, i) => (
            <li key={i} className="text-xs">
              <div className="text-muted-foreground line-through decoration-muted-foreground/60 break-words">
                {h.text}
              </div>
              {h.note && (
                <div className="flex gap-1 mt-0.5 text-muted-foreground/80">
                  <span className="select-none">↳</span>
                  <span className="break-words min-w-0">{h.note}</span>
                </div>
              )}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export function GoalList({ items }: { items: Goal[] }) {
  if (items.length === 0)
    return <span className="text-muted-foreground italic">(なし)</span>;
  return (
    <ul className="space-y-1.5">
      {items.map((g, i) => {
        const { text, score, note, history } = normalizeGoal(g);
        return (
          <li key={i} className="flex gap-1.5">
            <span className="text-muted-foreground select-none">・</span>
            <div className="min-w-0 flex-1">
              <div className="break-words">{text}</div>
              {score !== undefined && <ScoreBar score={score} />}
              {note && (
                <div className="flex gap-1 mt-0.5 text-xs text-muted-foreground">
                  <span className="select-none">↳</span>
                  <span className="break-words min-w-0">{note}</span>
                </div>
              )}
              {history && history.length > 0 && (
                <GoalHistory history={history} />
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

interface DisclosureProps {
  label: React.ReactNode;
  children: React.ReactNode;
  alwaysVisible?: React.ReactNode;
  className?: string;
  summaryClassName?: string;
  hashId?: string;
  hideToggle?: boolean;
}

export function Disclosure({
  label,
  children,
  alwaysVisible,
  className,
  summaryClassName,
  hashId,
  hideToggle,
}: DisclosureProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hideToggle) return;
    const sync = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (!hash) return;
      if (hashId === hash) {
        setOpen(true);
        return;
      }
      const target = document.getElementById(hash);
      if (target && ref.current?.contains(target)) {
        setOpen(true);
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [hashId, hideToggle]);

  return (
    <div ref={ref} className={cn("space-y-3", className)}>
      <div className="group/disc flex items-center gap-1">
        {hideToggle ? (
          <div
            className={cn(
              "flex-1 min-w-0 text-left flex items-center flex-wrap gap-2",
              summaryClassName,
            )}
          >
            {label}
          </div>
        ) : (
          <button
            type="button"
            aria-expanded={open}
            onClick={() => {
              setOpen((prev) => !prev);
              if (hashId) history.replaceState(null, "", `#${hashId}`);
            }}
            className={cn(
              "flex-1 min-w-0 text-left cursor-pointer flex items-center flex-wrap gap-2 select-none",
              summaryClassName,
            )}
          >
            <ChevronRight
              className={cn(
                "size-4 shrink-0 text-muted-foreground transition-transform",
                open && "rotate-90",
              )}
            />
            {label}
          </button>
        )}
        {hashId && <CopyLinkButton hashId={hashId} />}
      </div>
      {alwaysVisible}
      {!hideToggle && (
        <div hidden={!open} className="space-y-4">
          {children}
        </div>
      )}
    </div>
  );
}

function CopyLinkButton({ hashId }: { hashId: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const url = `${window.location.origin}${window.location.pathname}${window.location.search}#${hashId}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // clipboard unavailable (e.g., insecure context); fall back silently
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "コピーしました" : "このブロックのリンクをコピー"}
      title={copied ? "コピーしました" : "リンクをコピー"}
      className={cn(
        "shrink-0 p-1 rounded text-muted-foreground hover:text-foreground hover:bg-accent transition-opacity focus-visible:opacity-100",
        copied
          ? "opacity-100 text-foreground"
          : "opacity-0 group-hover/disc:opacity-100",
      )}
    >
      {copied ? <Check className="size-3.5" /> : <Link2 className="size-3.5" />}
    </button>
  );
}
