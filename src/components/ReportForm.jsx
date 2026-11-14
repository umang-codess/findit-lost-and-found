import { useState } from "react";
import { CATEGORIES } from "../constants.js";
import { getToday } from "../utils/date.js";

function validate(form) {
  const errors = {};

  if (form.name.trim().length < 2) {
    errors.name = "Enter the item name (at least 2 characters).";
  }
  if (form.description.trim().length < 10) {
    errors.description = "Describe it in a few words — colour, brand, marks (at least 10 characters).";
  }
  if (!form.category) {
    errors.category = "Choose a category.";
  }
  if (!form.location.trim()) {
    errors.location = "Add the place, even if it's approximate.";
  }
  if (!form.date) {
    errors.date = "Pick a date.";
  } else if (form.date > getToday()) {
    errors.date = "The date can't be in the future.";
  }

  return errors;
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-lost">{error}</span>}
    </label>
  );
}

export default function ReportForm({ initialType, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    type: initialType,
    name: "",
    description: "",
    category: "",
    location: "",
    date: getToday(),
  });
  const [errors, setErrors] = useState({});

  const isLost = form.type === "lost";

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });

    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validate(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    onSubmit({
      type: form.type,
      name: form.name.trim(),
      description: form.description.trim(),
      category: form.category,
      location: form.location.trim(),
      date: form.date,
    });
  }

  function inputClass(fieldName) {
    return errors[fieldName] ? "input border-lost focus:border-lost" : "input";
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <fieldset>
        <legend className="mb-1.5 text-sm font-medium">This item was</legend>
        <div className="grid grid-cols-2 gap-2">
          {["lost", "found"].map((type) => (
            <label
              key={type}
              className={`cursor-pointer rounded-md border px-3 py-2 text-center text-sm capitalize transition-colors ${
                form.type === type
                  ? "border-ink bg-ink text-surface"
                  : "border-line hover:border-ink/40"
              }`}
            >
              <input
                type="radio"
                name="type"
                value={type}
                checked={form.type === type}
                onChange={handleChange}
                className="sr-only"
              />
              {type}
            </label>
          ))}
        </div>
      </fieldset>

      <Field label="Item name" error={errors.name}>
        <input
          name="name"
          className={inputClass("name")}
          placeholder={isLost ? "e.g. Black leather wallet" : "e.g. Silver house keys"}
          value={form.name}
          onChange={handleChange}
        />
      </Field>

      <Field label="Description" error={errors.description}>
        <textarea
          name="description"
          rows={4}
          className={inputClass("description")}
          placeholder="Colour, brand, stickers, anything that helps identify it"
          value={form.description}
          onChange={handleChange}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Category" error={errors.category}>
          <select
            name="category"
            className={inputClass("category")}
            value={form.category}
            onChange={handleChange}
          >
            <option value="">Select…</option>
            {CATEGORIES.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </Field>

        <Field label={isLost ? "Date lost" : "Date found"} error={errors.date}>
          <input
            type="date"
            name="date"
            max={getToday()}
            className={inputClass("date")}
            value={form.date}
            onChange={handleChange}
          />
        </Field>
      </div>

      <Field label={isLost ? "Where did you lose it?" : "Where did you find it?"} error={errors.location}>
        <input
          name="location"
          className={inputClass("location")}
          placeholder="e.g. Library, 2nd floor"
          value={form.location}
          onChange={handleChange}
        />
      </Field>

      <div className="flex justify-end gap-2 border-t border-line pt-4">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn-primary">
          Submit report
        </button>
      </div>
    </form>
  );
}
