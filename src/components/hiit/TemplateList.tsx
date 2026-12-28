import { useState } from "react";
import { Pencil, Trash2, Plus, Check, X } from "lucide-react";
import type { HiitTemplate } from "@/types";
import type { HiitParams } from "@/lib/hiit-storage";

interface TemplateListProps {
  templates: HiitTemplate[];
  selectedId: string | null;
  onSelect: (template: HiitTemplate) => void;
  onCreate: (params: HiitParams, name?: string) => void;
  onUpdate: (
    id: string,
    params: Partial<HiitParams & { name: string }>,
  ) => void;
  onDelete: (id: string) => void;
  currentParams: HiitParams;
  disabled?: boolean;
}

export function TemplateList({
  templates,
  selectedId,
  onSelect,
  onCreate,
  onUpdate,
  onDelete,
  currentParams,
  disabled,
}: TemplateListProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const startEdit = (template: HiitTemplate) => {
    setEditingId(template.id);
    setEditName(template.name);
  };

  const confirmEdit = () => {
    if (editingId && editName.trim()) {
      onUpdate(editingId, { name: editName.trim() });
    }
    setEditingId(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-[1.25rem] font-black leading-tight">Templates</h2>
        <button
          type="button"
          className="hiit-button"
          onClick={() => onCreate(currentParams)}
          disabled={disabled}
        >
          <Plus className="size-3.5" strokeWidth={3} />
          Save
        </button>
      </div>
      <ul className="flex flex-wrap gap-x-3 gap-y-3">
        {templates.map((template) => (
          <li key={template.id} className="flex items-center gap-0.5">
            {editingId === template.id ? (
              <>
                <input
                  aria-label="テンプレート名"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") confirmEdit();
                    if (e.key === "Escape") cancelEdit();
                  }}
                  className="hiit-input h-8 w-32 text-[0.875rem]"
                  autoFocus
                />
                <button
                  type="button"
                  aria-label="名前を確定"
                  onClick={confirmEdit}
                  className="hiit-icon-button"
                >
                  <Check className="size-4" />
                </button>
                <button
                  type="button"
                  aria-label="編集をやめる"
                  onClick={cancelEdit}
                  className="hiit-icon-button"
                >
                  <X className="size-4" />
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="hiit-chip select-none"
                  aria-pressed={selectedId === template.id}
                  onClick={() => onSelect(template)}
                  disabled={disabled}
                >
                  {template.name}
                  {template.isPreset && (
                    <span className="ml-1 opacity-60">*</span>
                  )}
                </button>
                {!template.isPreset && !disabled && (
                  <>
                    <button
                      type="button"
                      aria-label={`${template.name} の名前を変える`}
                      onClick={() => startEdit(template)}
                      className="hiit-icon-button ml-1"
                    >
                      <Pencil className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label={`${template.name} を削除`}
                      onClick={() => onDelete(template.id)}
                      className="hiit-icon-button"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </>
                )}
              </>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
