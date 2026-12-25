import { useState } from "react";

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export default function App() {
  const [pending, setPending] = useState(0);
  const [completed, setCompleted] = useState(0);

  async function handleClick() {
    setPending((prev) => prev + 1);
    await delay(3000);
    setPending((prev) => prev - 1);
    setCompleted((prev) => prev + 1);
  }

  function handleReset() {
    setPending(0);
    setCompleted(0);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#111111",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "24px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "460px",
          backgroundColor: "#ffffff",
          color: "#111111",
          borderRadius: "16px",
          border: "3px solid #ff4d8d",
          padding: "24px",
          boxShadow: "0 12px 30px rgba(0, 0, 0, 0.35)",
        }}
      >
        <h1 style={{ margin: "0 0 6px 0", fontSize: "22px" }}>
          Challenge 38: Queueing State Updates
        </h1>
        <p style={{ margin: "0 0 20px 0", color: "#555555", fontSize: "14px" }}>
          كل طلب يبقى في الانتظار 3 ثوانٍ ثم ينتقل تلقائياً إلى المكتملة.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "12px",
            marginBottom: "18px",
          }}
        >
          <div
            style={{
              backgroundColor: "#fff0f6",
              border: "1.5px solid #ff4d8d",
              borderRadius: "12px",
              padding: "14px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "13px", color: "#666666" }}>Pending</div>
            <div style={{ fontSize: "28px", fontWeight: 800, color: "#111111" }}>
              {pending}
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#111111",
              border: "1.5px solid #ff4d8d",
              borderRadius: "12px",
              padding: "14px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "13px", color: "#ffd1e2" }}>Completed</div>
            <div style={{ fontSize: "28px", fontWeight: 800, color: "#ff4d8d" }}>
              {completed}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <button
            type="button"
            onClick={handleClick}
            style={{
              flex: 1,
              padding: "12px 16px",
              borderRadius: "10px",
              border: "2px solid #111111",
              backgroundColor: "#ff4d8d",
              color: "#ffffff",
              fontWeight: 700,
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            Buy
          </button>

          <button
            type="button"
            onClick={handleReset}
            style={{
              padding: "12px 16px",
              borderRadius: "10px",
              border: "2px solid #111111",
              backgroundColor: "#ffffff",
              color: "#111111",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
