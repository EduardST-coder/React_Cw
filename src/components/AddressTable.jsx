import { useState } from "react";

export default function AddressTable({ items, onEdit }) {
  const [editId, setEditId] = useState(null);
  const [draft, setDraft] = useState({ firstName: "", lastName: "", phone: "" });
  const [touched, setTouched] = useState({});

  const startEdit = (row) => {
    setEditId(row.id);
    setDraft({ firstName: row.firstName, lastName: row.lastName, phone: row.phone });
    setTouched({});
  };

  const cancel = () => {
    setEditId(null);
    setDraft({ firstName: "", lastName: "", phone: "" });
    setTouched({});
  };

  const errors = {
    firstName: !draft.firstName?.trim() ? "The first name is required" : "",
    lastName: !draft.lastName?.trim() ? "The last name is required" : "",
    phone: !draft.phone?.trim() ? "The phone is required" : "",
  };
  const hasErrors = Object.values(errors).some(Boolean);

  const save = () => {
    if (hasErrors) {
      setTouched({ firstName: true, lastName: true, phone: true });
      return;
    }
    onEdit(editId, {
      firstName: draft.firstName.trim(),
      lastName: draft.lastName.trim(),
      phone: draft.phone.trim(),
    });
    cancel();
  };

  return (
    <div style={{ overflowX: "auto" }}>
      <table>
        <thead>
          <tr>
            <th style={{ width: 240 }}>id</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Phone</th>
            <th style={{ width: 160 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((row) => {
            const isEditing = row.id === editId;
            return (
              <tr key={row.id}>
                <td style={{ fontFamily: "monospace" }}>{row.id}</td>
                <td>
                  {isEditing ? (
                    <>
                      <input
                        className="input"
                        value={draft.firstName}
                        onChange={(e) => setDraft((d) => ({ ...d, firstName: e.target.value }))}
                        onBlur={() => setTouched((t) => ({ ...t, firstName: true }))}
                        placeholder="First name"
                      />
                      {touched.firstName && errors.firstName && <div className="error">{errors.firstName}</div>}
                    </>
                  ) : (
                    row.firstName
                  )}
                </td>
                <td>
                  {isEditing ? (
                    <>
                      <input
                        className="input"
                        value={draft.lastName}
                        onChange={(e) => setDraft((d) => ({ ...d, lastName: e.target.value }))}
                        onBlur={() => setTouched((t) => ({ ...t, lastName: true }))}
                        placeholder="Last name"
                      />
                      {touched.lastName && errors.lastName && <div className="error">{errors.lastName}</div>}
                    </>
                  ) : (
                    row.lastName
                  )}
                </td>
                <td>
                  {isEditing ? (
                    <>
                      <input
                        className="input"
                        value={draft.phone}
                        onChange={(e) => setDraft((d) => ({ ...d, phone: e.target.value }))}
                        onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                        placeholder="Phone"
                      />
                      {touched.phone && errors.phone && <div className="error">{errors.phone}</div>}
                    </>
                  ) : (
                    row.phone
                  )}
                </td>
                <td>
                  {isEditing ? (
                    <div className="action-row">
                      <button className="action-btn" onClick={save}>Save</button>
                      <button className="action-btn" onClick={cancel}>Cancel</button>
                    </div>
                  ) : (
                    <button className="action-btn" onClick={() => startEdit(row)}>Edit</button>
                  )}
                </td>
              </tr>
            );
          })}
          {items.length === 0 && (
            <tr>
              <td colSpan="5" style={{ padding: 16, color: "#666" }}>No data to display.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
