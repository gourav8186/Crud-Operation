export default function Header() {
  return (
    <div
      className="p-2"
      style={{
        backgroundColor: "var(--purple-500)",
        color: "var(--primary-color-text)",
        borderRadius: "var(--border-radius)",
        padding: "3rem",
      }}
    >
      <h2 className="text-2xl font-bold">User Management System</h2>
    </div>
  );
}
