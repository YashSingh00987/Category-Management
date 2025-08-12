import React, { useEffect, useState } from "react";
import sampleRaw from "../data/sampleData.json";
import { ITagCategory } from "../types/interfaces";
import { TagCategoryCard } from "../components/TagCategoryCard/TagCategoryCard";
import { TagCategoryForm } from "../components/TagCategoryForm/TagCategoryForm";
import { v4 as uuidv4 } from "uuid";
import styles from "./TagCategoryPage.module.scss";

export const TagCategoryPage: React.FC = () => {
  const [categories, setCategories] = useState<ITagCategory[]>([]);
  const [editing, setEditing] = useState<ITagCategory | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const initial: ITagCategory[] = Array.isArray(sampleRaw)
      ? sampleRaw
      : [sampleRaw as ITagCategory];
    setCategories(initial);
  }, []);

  const handleCreate = (data: ITagCategory) => {
    setCategories((prev) => [
      { ...data, id: uuidv4(), createdAt: Date.now() },
      ...prev,
    ]);
    setShowForm(false);
  };

  const handleUpdate = (data: ITagCategory) => {
    setCategories((prev) => prev.map((c) => (c.id === data.id ? data : c)));
    setEditing(null);
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete?")) {
      setCategories((prev) => prev.filter((c) => c.id !== id));
    }
  };

  const handleEdit = (category: ITagCategory) => {
    setEditing(category);
    setShowForm(true);
  };

  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        <h1 className={styles.title}>🎯 Tag Category Management</h1>
        {!showForm && (
          <button className={styles.addBtn} onClick={() => setShowForm(true)}>
            Add Category
          </button>
        )}
      </header>

      {/* Form */}
      {showForm && (
        <div className={styles.formWrapper}>
          <TagCategoryForm
            initialData={editing || undefined}
            onSubmit={editing ? handleUpdate : handleCreate}
            onCancel={() => {
              setShowForm(false);
              setEditing(null);
            }}
          />
        </div>
      )}

      {/* Grid */}
      <div className={styles.grid}>
        {categories.map((cat) => (
          <TagCategoryCard
            key={cat.id}
            category={cat}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
};
