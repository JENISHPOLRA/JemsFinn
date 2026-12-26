"use client";

import ThemedSelect from "@/components/themed-select";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/services/client";
import { ArrowLeft, Plus, Pencil, Trash2, X, RefreshCw, Tags } from "lucide-react";

interface Category {
  id: string;
  name: string;
  type: "income" | "expense";
  color: string | null;
  icon: string | null;
}

interface CategoryListProps {
  items: Category[];
  onEdit: (category: Category) => void;
  onDelete: (category: Category) => void;
}

function CategoryList({ items, onEdit, onDelete }: CategoryListProps) {
  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--background)] px-4 py-10 text-center">
        <Tags size={23} className="mx-auto text-[var(--text-muted)]" />
        <p className="mt-3 text-sm font-medium text-[var(--text-secondary)]">
          No categories found
        </p>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          Add a category to organize your transactions.
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-[var(--border-soft)]">
      {items.map((category) => (
        <div
          key={category.id}
          className="flex items-center justify-between gap-3 py-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <span
              className="h-3.5 w-3.5 shrink-0 rounded-full ring-4 ring-[var(--surface-secondary)]"
              style={{ backgroundColor: category.color || "#778D7A" }}
            />
            <span className="truncate text-sm font-medium text-[var(--foreground)]">
              {category.name}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => onEdit(category)}
              className="rounded-lg p-2 text-[var(--text-muted)] transition hover:bg-[var(--surface-secondary)] hover:text-[var(--foreground)]"
              title="Edit category"
              aria-label={`Edit ${category.name}`}
            >
              <Pencil size={16} />
            </button>

            <button
              type="button"
              onClick={() => onDelete(category)}
              className="rounded-lg p-2 text-[var(--text-muted)] transition hover:bg-red-500/10 hover:text-red-500"
              title="Delete category"
              aria-label={`Delete ${category.name}`}
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const [name, setName] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");
  const [color, setColor] = useState("#778D7A");

  async function loadCategories() {
    try {
      setError("");

      const supabase = createClient();

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;
      if (!user) throw new Error("You must be logged in.");

      const { data, error: fetchError } = await supabase
        .from("categories")
        .select("*")
        .eq("user_id", user.id)
        .order("type")
        .order("name");

      if (fetchError) throw fetchError;

      setCategories(data ?? []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load categories."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadCategories();
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  function openAddForm() {
    setEditingCategory(null);
    setName("");
    setType("expense");
    setColor("#778D7A");
    setError("");
    setShowForm(true);
  }

  function openEditForm(category: Category) {
    setEditingCategory(category);
    setName(category.name);
    setType(category.type);
    setColor(category.color || "#778D7A");
    setError("");
    setShowForm(true);
  }

  async function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim()) {
      setError("Please enter a category name.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const supabase = createClient();

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;
      if (!user) throw new Error("You must be logged in.");

      if (editingCategory) {
        const { error: updateError } = await supabase
          .from("categories")
          .update({
            name: name.trim(),
            color,
          })
          .eq("id", editingCategory.id)
          .eq("user_id", user.id);

        if (updateError) throw updateError;
      } else {
        const { error: insertError } = await supabase
          .from("categories")
          .insert({
            user_id: user.id,
            name: name.trim(),
            type,
            color,
            icon: null,
          });

        if (insertError) throw insertError;
      }

      setShowForm(false);
      setEditingCategory(null);
      setName("");

      await loadCategories();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to save category."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(category: Category) {
    const confirmed = window.confirm(
      `Delete "${category.name}"? Existing transactions will remain saved, but will no longer be linked to this category.`
    );

    if (!confirmed) return;

    setError("");

    try {
      const supabase = createClient();

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;
      if (!user) throw new Error("You must be logged in.");

      const { error: deleteError } = await supabase
        .from("categories")
        .delete()
        .eq("id", category.id)
        .eq("user_id", user.id);

      if (deleteError) throw deleteError;

      await loadCategories();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to delete category."
      );
    }
  }

  const expenseCategories = categories.filter(
    (category) => category.type === "expense"
  );

  const incomeCategories = categories.filter(
    (category) => category.type === "income"
  );

  return (
    <main className="min-h-screen bg-[var(--background)] px-4 py-6 text-[var(--foreground)] transition-colors sm:px-6 sm:py-8 lg:px-10">
      <div className="mx-auto max-w-[1200px] space-y-7">

        {/* Header */}
        <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <Link
              href="/"
              className="mb-5 inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] transition hover:text-[var(--foreground)]"
            >
              <ArrowLeft size={16} />
              Back to Overview
            </Link>

            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Organization
            </p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Categories
            </h1>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Manage how your income and expenses are organized.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setLoading(true);
                void loadCategories();
              }}
              disabled={loading}
              className="flex items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-[var(--text-secondary)] transition hover:bg-[var(--surface-hover)] disabled:opacity-50"
              title="Refresh categories"
              aria-label="Refresh categories"
            >
              <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
            </button>

            <button
              type="button"
              onClick={openAddForm}
              className="flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
            >
              <Plus size={17} />
              Add category
            </button>
          </div>
        </header>

        {/* Error */}
        {error && (
          <div className="rounded-xl border border-red-300/50 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
            {error}
          </div>
        )}

        {/* Category lists */}
        {loading ? (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-12 text-center text-sm text-[var(--text-muted)]">
            Loading categories...
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

            {/* Expense categories */}
            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-semibold text-[var(--foreground)]">
                    Expense Categories
                  </h2>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    {expenseCategories.length} categories
                  </p>
                </div>

                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B77965]/10 text-[#B77965]">
                  <Tags size={19} />
                </span>
              </div>

              <CategoryList
                items={expenseCategories}
                onEdit={openEditForm}
                onDelete={handleDelete}
              />
            </section>

            {/* Income categories */}
            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-semibold text-[var(--foreground)]">
                    Income Categories
                  </h2>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    {incomeCategories.length} categories
                  </p>
                </div>

                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
                  <Tags size={19} />
                </span>
              </div>

              <CategoryList
                items={incomeCategories}
                onEdit={openEditForm}
                onDelete={handleDelete}
              />
            </section>
          </div>
        )}
      </div>

      {/* Add / Edit modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/55 p-4 backdrop-blur-[3px]">
          <div className="my-auto w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-2xl sm:p-7">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                  Category settings
                </p>
                <h2 className="mt-1 text-xl font-semibold text-[var(--foreground)]">
                  {editingCategory ? "Edit category" : "Add category"}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-xl p-2 text-[var(--text-muted)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
                aria-label="Close modal"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">
                  Category name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="e.g. Shopping"
                  required
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">
                  Category type
                </label>

                <ThemedSelect
                  value={type}
                  onChange={(event) =>
                    setType(event.target.value as "income" | "expense")
                  }
                  disabled={!!editingCategory}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition focus:border-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </ThemedSelect>

                {editingCategory && (
                  <p className="mt-2 text-xs text-[var(--text-muted)]">
                    Category type cannot be changed after creation.
                  </p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">
                  Category color
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-3">
                  <input
                    type="color"
                    value={color}
                    onChange={(event) => setColor(event.target.value)}
                    className="h-10 w-12 cursor-pointer rounded-lg border-0 bg-transparent p-0"
                  />
                  <span className="text-sm font-medium text-[var(--text-secondary)]">
                    {color.toUpperCase()}
                  </span>
                  <span
                    className="ml-auto h-7 w-7 rounded-full border border-[var(--border)]"
                    style={{ backgroundColor: color }}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-[var(--border)] pt-5">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-[var(--surface-hover)]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingCategory
                      ? "Update category"
                      : "Save category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
