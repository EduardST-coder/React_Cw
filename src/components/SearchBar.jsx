export default function SearchBar({ value, onChange }) {
  return (
    <div style={{ border: "1px solid #eee", padding: 16, borderRadius: 12 }}>
      <h3 style={{ margin: 0 }}>Search</h3>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by first name, last name or phone"
        className="input"
        style={{ marginTop: 8 }}
      />
    </div>
  );
}
