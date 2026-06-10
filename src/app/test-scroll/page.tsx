export default function TestScroll() {
  return (
    <main>
      <section style={{ minHeight: "100vh", background: "#0D1F15", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <h1 style={{ color: "#fff", fontSize: "3rem" }}>Section 1 — Cuộn xuống ↓</h1>
      </section>
      <section style={{ minHeight: "100vh", background: "#1a4530", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <h2 style={{ color: "#36D07E", fontSize: "3rem" }}>Section 2</h2>
      </section>
      <section style={{ minHeight: "100vh", background: "#2D6E48", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <h2 style={{ color: "#E6FE74", fontSize: "3rem" }}>Section 3</h2>
      </section>
    </main>
  );
}
