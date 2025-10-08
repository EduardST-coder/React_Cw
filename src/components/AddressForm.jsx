import { useCallback, useState } from "react";

const initial = { firstName: "", lastName: "", phone: "" };

function Field({ name, label, value, setValue, touched, setTouched, autoFocus = false, type = "text", inputMode }) {
  // фокусуємося під час монтування елемента
  const focusRef = useCallback((el) => {
    if (el && autoFocus) el.focus();
  }, [autoFocus]);

  return (
    <div style={{ display: "grid", gap: 6 }}>
      <label>
        {label}*
        <input
          ref={focusRef}
          className="input"
          type={type}
          inputMode={inputMode}
          value={value}
          onChange={(e) => setValue(name, e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, [name]: true }))}
          placeholder={label}
        />
      </label>
      {touched[name] && !value.trim() && (
        <span className="error">The {label.toLowerCase()} is required</span>
      )}
    </div>
  );
}

export default function AddressForm({ onAdd }) {
  const [form, setForm] = useState(initial);
  const [touched, setTouched] = useState({});

  const setValue = (k, v) => setForm((s) => ({ ...s, [k]: v }));
  const hasErrors = !form.firstName.trim() || !form.lastName.trim() || !form.phone.trim();

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ firstName: true, lastName: true, phone: true });
    if (hasErrors) return;
    onAdd({
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      phone: form.phone.trim(),
    });
    setForm(initial);
    setTouched({});
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12, border: "1px solid #eee", padding: 16, borderRadius: 12 }}>
      <h3 style={{ margin: 0 }}>Add contact</h3>

      <Field
        name="firstName"
        label="First name"
        value={form.firstName}
        setValue={setValue}
        touched={touched}
        setTouched={setTouched}
        autoFocus
      />
      <Field
        name="lastName"
        label="Last name"
        value={form.lastName}
        setValue={setValue}
        touched={touched}
        setTouched={setTouched}
      />
      <Field
        name="phone"
        label="Phone"
        type="tel"
        inputMode="tel"
        value={form.phone}
        setValue={setValue}
        touched={touched}
        setTouched={setTouched}
      />

      <button type="submit" className="action-btn" disabled={hasErrors && Object.keys(touched).length > 0}>
        Add
      </button>
    </form>
  );
}
