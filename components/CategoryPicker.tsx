"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Plus, Check, Pencil, Trash2 } from "lucide-react";
import { ref, onValue, push, update, remove, get } from "firebase/database";
import { db } from "@/lib/firebase";

export type Category = {
  id: string;
  name: string;
  color: string;
  createdAt: number;
};

export const CATEGORY_COLORS = [
  "#6f6fff",
  "#ff9f43",
  "#1dd1a1",
  "#54a0ff",
  "#ff6b6b",
  "#f368e0",
  "#00d2d3",
  "#a55eea",
];

export function categoryColor(categories: Category[], name?: string) {
  return categories.find((c) => c.name === name)?.color || "#9ca3af";
}

function CategoryEditor({
  name,
  color,
  canSave,
  onNameChange,
  onColorChange,
  onCancel,
  onSave,
}: {
  name: string;
  color: string;
  canSave: boolean;
  onNameChange: (name: string) => void;
  onColorChange: (color: string) => void;
  onCancel: () => void;
  onSave: () => void;
}) {
  return (
    <div className="p-2 space-y-3">
      <input
        autoFocus
        placeholder="Name"
        value={name}
        onChange={(e) => onNameChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            if (canSave) onSave();
          }
        }}
        className="w-full h-10 rounded-xl border border-border px-3 bg-background outline-none focus:ring-2 focus:ring-ring transition-shadow duration-200 ease-apple"
      />

      <div className="flex gap-2 flex-wrap">
        {CATEGORY_COLORS.map((c) => (
          <button
            type="button"
            key={c}
            onClick={() => onColorChange(c)}
            className="h-7 w-7 rounded-full flex items-center justify-center transition-transform duration-150 ease-apple hover:scale-110"
            style={{ backgroundColor: c }}
          >
            {color === c && <Check size={14} className="text-white" />}
          </button>
        ))}
      </div>

      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-3 py-1.5 rounded-full border border-border text-sm hover:bg-accent transition-colors duration-150 ease-apple"
        >
          Abbrechen
        </button>
        <button
          type="button"
          onClick={onSave}
          disabled={!canSave}
          className="px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-sm disabled:opacity-50 hover:opacity-90 transition-opacity duration-150 ease-apple"
        >
          Speichern
        </button>
      </div>
    </div>
  );
}

export default function CategoryPicker({
  userId,
  isGuest,
  value,
  onChange,
  label = "Kategorie",
}: {
  userId?: string;
  isGuest?: boolean;
  value: string;
  onChange: (name: string) => void;
  label?: string;
}) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [open, setOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState("");
  const [newColor, setNewColor] = useState(CATEGORY_COLORS[0]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editColor, setEditColor] = useState(CATEGORY_COLORS[0]);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const path = isGuest ? `guestCategories/${userId}` : `categories/${userId}`;
  const tasksPath = isGuest ? `guestTasks/${userId}` : `tasks/${userId}`;

  useEffect(() => {
    if (!userId) return;

    return onValue(ref(db, path), (snapshot) => {
      if (!snapshot.exists()) {
        setCategories([]);
        return;
      }
      const data = snapshot.val();
      const list: Category[] = Object.keys(data).map((id) => ({
        id,
        ...data[id],
      }));
      list.sort((a, b) => a.name.localeCompare(b.name));
      setCategories(list);
    });
  }, [userId, path]);

  useEffect(() => {
    function handle(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
        setCreating(false);
        setEditingId(null);
        setDeletingId(null);
      }
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  // Tasks reference their category by name, so names have to stay unique.
  function nameTaken(name: string, exceptId?: string) {
    const lower = name.trim().toLowerCase();
    return categories.some(
      (c) => c.id !== exceptId && c.name.toLowerCase() === lower
    );
  }

  async function renameInTasks(from: string, to: string) {
    const snapshot = await get(ref(db, tasksPath));
    if (!snapshot.exists()) return;

    const updates: Record<string, string> = {};
    snapshot.forEach((child) => {
      if (child.val()?.category === from) updates[`${child.key}/category`] = to;
    });
    if (Object.keys(updates).length > 0) {
      await update(ref(db, tasksPath), updates);
    }
  }

  async function createCategory() {
    if (!userId || !newName.trim() || nameTaken(newName)) return;

    await push(ref(db, path), {
      name: newName.trim(),
      color: newColor,
      createdAt: Date.now(),
    });

    onChange(newName.trim());
    setNewName("");
    setNewColor(CATEGORY_COLORS[0]);
    setCreating(false);
    setOpen(false);
  }

  function startEdit(category: Category) {
    setEditingId(category.id);
    setEditName(category.name);
    setEditColor(category.color);
    setDeletingId(null);
    setCreating(false);
  }

  async function saveEdit(category: Category) {
    const name = editName.trim();
    if (!userId || !name || nameTaken(name, category.id)) return;

    await update(ref(db, `${path}/${category.id}`), { name, color: editColor });
    if (name !== category.name) {
      await renameInTasks(category.name, name);
      if (value === category.name) onChange(name);
    }
    setEditingId(null);
  }

  async function deleteCategory(category: Category) {
    if (!userId) return;

    await remove(ref(db, `${path}/${category.id}`));
    await renameInTasks(category.name, "");
    if (value === category.name) onChange("");
    setDeletingId(null);
  }

  const selected = categories.find((c) => c.name === value);

  return (
    <div ref={wrapRef} className="relative">
      <label className="text-sm font-medium text-muted-foreground">
        {label}
      </label>

      <div
        onClick={() => setOpen((v) => !v)}
        className="mt-1.5 w-full h-11 rounded-2xl border border-border px-4 flex items-center justify-between cursor-pointer bg-card shadow-apple-sm"
      >
        <span className="flex items-center gap-2 truncate">
          {value && (
            <span
              className="h-3 w-3 rounded-full shrink-0"
              style={{ backgroundColor: selected?.color || "#9ca3af" }}
            />
          )}
          {value || "Kategorie wählen"}
        </span>
        <ChevronDown className="shrink-0 text-muted-foreground" size={18} />
      </div>

      {open && (
        <div className="absolute mt-2 w-full glass-strong border border-border rounded-2xl shadow-apple-lg z-50 p-2">
          {categories.map((c) =>
            editingId === c.id ? (
              <CategoryEditor
                key={c.id}
                name={editName}
                color={editColor}
                canSave={!!editName.trim() && !nameTaken(editName, c.id)}
                onNameChange={setEditName}
                onColorChange={setEditColor}
                onCancel={() => setEditingId(null)}
                onSave={() => saveEdit(c)}
              />
            ) : deletingId === c.id ? (
              <div
                key={c.id}
                className="px-3 py-2 rounded-xl bg-destructive/10 space-y-2"
              >
                <p className="text-sm">
                  „{c.name}“ löschen? Die Kategorie wird auch aus allen Tasks
                  entfernt.
                </p>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setDeletingId(null)}
                    className="px-3 py-1.5 rounded-full border border-border text-sm hover:bg-accent transition-colors duration-150 ease-apple"
                  >
                    Abbrechen
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteCategory(c)}
                    className="px-3 py-1.5 rounded-full bg-destructive text-white text-sm hover:opacity-90 transition-opacity duration-150 ease-apple"
                  >
                    Löschen
                  </button>
                </div>
              </div>
            ) : (
              <div
                key={c.id}
                className="flex items-center gap-1 rounded-xl hover:bg-accent transition-colors duration-150 ease-apple"
              >
                <button
                  type="button"
                  onClick={() => {
                    onChange(c.name);
                    setOpen(false);
                  }}
                  className="flex-1 min-w-0 flex items-center gap-3 px-3 py-2 text-left"
                >
                  <span
                    className="h-3 w-3 rounded-full shrink-0"
                    style={{ backgroundColor: c.color }}
                  />
                  <span className="flex-1 truncate">{c.name}</span>
                  {value === c.name && <Check size={16} />}
                </button>
                <button
                  type="button"
                  onClick={() => startEdit(c)}
                  aria-label={`Kategorie ${c.name} bearbeiten`}
                  className="p-1.5 text-muted-foreground hover:text-foreground"
                >
                  <Pencil size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDeletingId(c.id);
                    setEditingId(null);
                  }}
                  aria-label={`Kategorie ${c.name} löschen`}
                  className="p-1.5 mr-1 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            )
          )}

          {categories.length === 0 && !creating && (
            <p className="px-3 py-2 text-sm text-muted-foreground">
              Noch keine Kategorien
            </p>
          )}

          {!creating ? (
            <button
              type="button"
              onClick={() => {
                setCreating(true);
                setEditingId(null);
                setDeletingId(null);
              }}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-accent text-left text-primary font-medium transition-colors duration-150 ease-apple"
            >
              <Plus size={16} /> Neue Kategorie
            </button>
          ) : (
            <CategoryEditor
              name={newName}
              color={newColor}
              canSave={!!newName.trim() && !nameTaken(newName)}
              onNameChange={setNewName}
              onColorChange={setNewColor}
              onCancel={() => {
                setCreating(false);
                setNewName("");
              }}
              onSave={createCategory}
            />
          )}
        </div>
      )}
    </div>
  );
}
