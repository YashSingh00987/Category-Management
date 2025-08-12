import React from "react";
import styles from "./TagCategoryCard.module.scss";
import { ITagCategory } from "../../types/interfaces";

interface Props {
  category: ITagCategory;
  onEdit: (c: ITagCategory) => void;
  onDelete: (id: string) => void;
}

export const TagCategoryCard: React.FC<Props> = ({
  category,
  onEdit,
  onDelete,
}) => {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <h3>{category.name}</h3>
        <div className={styles.actions}>
          <button
            className={`${styles.button} ${styles.edit}`}
            onClick={() => onEdit(category)}
          >
            Edit
          </button>
          <button
            className={`${styles.button} ${styles.delete}`}
            onClick={() => onDelete(category.id)}
          >
            Delete
          </button>
        </div>
      </div>

      <div className={styles.meta}>
        <div>
          Status: <strong>{category.status}</strong>
        </div>
        <div>
          Precision: <strong>{category.precisionType}</strong>
        </div>
        {category.group && (
          <div>
            Group: <strong>{category.group.label}</strong>
          </div>
        )}
        <div>
          Created:{" "}
          <small>{new Date(category.createdAt).toLocaleString()}</small>
        </div>
      </div>
    </article>
  );
};
