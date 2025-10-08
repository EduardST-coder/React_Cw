import { useMemo, useState } from "react";
import AddressForm from "./components/AddressForm";
import SearchBar from "./components/SearchBar";
import AddressTable from "./components/AddressTable";

export default function App() {
  const [entries, setEntries] = useState([]); // [{id, firstName, lastName, phone}]
  const [query, setQuery] = useState("");

  const addEntry = (payload) =>
    setEntries((prev) => [...prev, { id: crypto.randomUUID(), ...payload }]);

  const updateEntry = (id, patch) =>
    setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, ...patch } : e)));

  // Оновлена фільтрація (стійка до undefined і шукає по всіх полях)
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;

    const norm = (v) => String(v ?? "").toLowerCase();
    return entries.filter((e) => {
      const haystack = [e.firstName, e.lastName, e.phone].map(norm).join(" ");
      return haystack.includes(q);
    });
  }, [entries, query]);

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", padding: 16, fontFamily: "system-ui, sans-serif" }}>
      <h1>Address Book</h1>

      <section style={{ display: "grid", gap: 16, gridTemplateColumns: "1fr 1fr" }}>
        <AddressForm onAdd={addEntry} />
        <SearchBar value={query} onChange={setQuery} />
      </section>

      <section style={{ marginTop: 24 }}>
        <AddressTable items={filtered} onEdit={updateEntry} />
        {entries.length === 0 && <p style={{ marginTop: 8, color: "#666" }}>No data to display.</p>}
        {entries.length > 0 && filtered.length === 0 && (
          <p style={{ marginTop: 8, color: "#666" }}>No data to display for current search.</p>
        )}
      </section>
    </div>
  );
}
