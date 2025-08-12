import React, { useEffect, useState } from "react";
import styles from "./TagCategoryForm.module.scss";
import {
  ITagCategory,
  IMetadataConfig,
  ISubCategory,
} from "../../types/interfaces";
import { EPrecisionType, ETagCategoryStatus } from "../../types/interfaces";

interface Props {
  initialData?: ITagCategory;
  onCancel: () => void;
  onSubmit: (data: ITagCategory) => void;
}

export const TagCategoryForm: React.FC<Props> = ({
  initialData,
  onCancel,
  onSubmit,
}) => {
  const [form, setForm] = useState<ITagCategory>(
    initialData || {
      id: "",
      gameId: "",
      name: "",
      group: { label: "", value: "" },
      isParentTag: false,
      isReplay: false,
      metadataConfig: [],
      nameStructure: [],
      precisionType: EPrecisionType.LONG,
      status: ETagCategoryStatus.ACTIVE,
      subCategories: {},
      createdAt: Date.now(),
      lastUpdatedAt: Date.now(),
      deleted: false,
    }
  );

  const [metaValues, setMetaValues] = useState<Record<string, any>>({});
  const [subValues, setSubValues] = useState<
    Record<string, Record<string, any>>
  >({});

  useEffect(() => {
    if (initialData) {
      setForm(initialData);

      // Populate initial meta field values
      const mv: Record<string, any> = {};
      initialData.metadataConfig.forEach((m) => {
        mv[m.key] = m.value ?? "";
      });
      setMetaValues(mv);

      // Populate initial subcategory field values
      const sv: Record<string, Record<string, any>> = {};
      Object.entries(initialData.subCategories).forEach(([subKey, sub]) => {
        sv[subKey] = {};
        sub.config.forEach((cfg) => {
          sv[subKey][cfg.key] = cfg.value ?? "";
        });
      });
      setSubValues(sv);
    }
  }, [initialData]);

  const handleChange = (key: keyof ITagCategory, value: any) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleMetaChange = (key: string, value: any) => {
    setMetaValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubChange = (subKey: string, fieldKey: string, value: any) => {
    setSubValues((prev) => ({
      ...prev,
      [subKey]: { ...(prev[subKey] || {}), [fieldKey]: value },
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Merge metaValues into metadataConfig
    const updatedMetadataConfig = form.metadataConfig.map((cfg) => ({
      ...cfg,
      value: metaValues[cfg.key] ?? cfg.value,
    }));

    // Merge subValues into subCategories
    const updatedSubCategories: typeof form.subCategories = {};
    Object.entries(form.subCategories).forEach(([subKey, sub]) => {
      updatedSubCategories[subKey] = {
        ...sub,
        config: sub.config.map((cfg) => ({
          ...cfg,
          value: subValues[subKey]?.[cfg.key] ?? cfg.value,
        })),
      };
    });

    onSubmit({
      ...form,
      metadataConfig: updatedMetadataConfig,
      subCategories: updatedSubCategories,
      lastUpdatedAt: Date.now(),
    });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.row}>
        <div className={styles.field}>
          <label>Name</label>
          <input
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            required
          />
        </div>
        <div className={styles.field}>
          <label>Group Label</label>
          <input
            value={form.group?.label || ""}
            onChange={(e) =>
              handleChange("group", {
                label: e.target.value,
                value: e.target.value,
              })
            }
          />
        </div>
      </div>

      <h4>Metadata Config</h4>
      {form.metadataConfig.map((m) => (
        <div key={m.key} className={styles.field}>
          <label>{m.label}</label>
          {m.component === "input" ? (
            <input
              type={m.type || "text"}
              value={metaValues[m.key] ?? ""}
              readOnly={m.readOnly}
              onChange={(e) => handleMetaChange(m.key, e.target.value)}
            />
          ) : (
            <select
              value={metaValues[m.key] ?? ""}
              onChange={(e) => handleMetaChange(m.key, e.target.value)}
              multiple={m.multiple}
            >
              {m.options?.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          )}
        </div>
      ))}

      <h4>Sub Categories</h4>
      {Object.entries(form.subCategories).map(([key, sub]) => (
        <fieldset key={key}>
          <legend>{sub.label}</legend>
          {sub.config.map((cfg) => (
            <div key={cfg.key} className={styles.field}>
              <label>{cfg.label}</label>
              {cfg.component === "input" ? (
                <input
                  type={cfg.type || "text"}
                  value={subValues[key]?.[cfg.key] ?? ""}
                  onChange={(e) =>
                    handleSubChange(key, cfg.key, e.target.value)
                  }
                />
              ) : (
                <select
                  value={subValues[key]?.[cfg.key] ?? ""}
                  onChange={(e) =>
                    handleSubChange(key, cfg.key, e.target.value)
                  }
                >
                  {cfg.options?.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              )}
            </div>
          ))}
        </fieldset>
      ))}

      <div className={styles.actions}>
        <button type="submit" className={`${styles.btn} ${styles.primary}`}>
          {form.id ? "Update" : "Create"}
        </button>
        <button
          type="button"
          className={`${styles.btn} ${styles.ghost}`}
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
};
