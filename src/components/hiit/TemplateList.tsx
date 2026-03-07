import { useState } from "react";
import { Pencil, Trash2, Plus, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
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
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">Templates</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onCreate(currentParams)}
          disabled={disabled}
          className="h-7 text-xs"
        >
          <Plus className="size-3" />
          Save
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {templates.map((template) => (
          <div key={template.id} className="flex items-center gap-1">
            {editingId === template.id ? (
              <div className="flex items-center gap-1">
                <Input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") confirmEdit();
                    if (e.key === "Escape") cancelEdit();
                  }}
                  className="h-7 w-24 text-xs"
                  autoFocus
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={confirmEdit}
                  className="size-6"
                >
                  <Check className="size-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={cancelEdit}
                  className="size-6"
                >
                  <X className="size-3" />
                </Button>
              </div>
            ) : (
              <>
                <Badge
                  variant={selectedId === template.id ? "default" : "secondary"}
                  className="cursor-pointer select-none"
                  onClick={() => !disabled && onSelect(template)}
                >
                  {template.name}
                  {template.isPreset && (
                    <span className="ml-1 opacity-60">*</span>
                  )}
                </Badge>
                {!template.isPreset && !disabled && (
                  <>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => startEdit(template)}
                      className="size-5"
                    >
                      <Pencil className="size-2.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDelete(template.id)}
                      className="size-5"
                    >
                      <Trash2 className="size-2.5" />
                    </Button>
                  </>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
