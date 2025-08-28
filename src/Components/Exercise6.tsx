import React, { useEffect, useState } from "react";

export default function KeyTracker() {
  const [keyLabel, setKeyLabel] = useState<string>("");

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Chuẩn hoá hiển thị một số phím đặc biệt
      const label =
        e.key === " " ? "Space" :
        e.key === "Escape" ? "Esc" :
        e.key;
      setKeyLabel(label);
    };

    window.addEventListener("keydown", handler);
    return () => {
      window.removeEventListener("keydown", handler);
    };
  }, []);

  return (
    <div style={styles.page}>
        <h2>Bai 6</h2>
      <div style={styles.card}>
        <div style={styles.caption}>Nhấn một phím bất kỳ…</div>
        <div style={styles.key}>{keyLabel || "—"}</div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "22vh",
    display: "grid",
    placeItems: "center",
    background: "#0f172a", // slate-900
    color: "#e2e8f0",       // slate-200
    padding: 16,
  },
  card: {
    textAlign: "center",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: 16,
    padding: "32px 40px",
    boxShadow: "0 20px 60px rgba(0,0,0,.35)",
    backdropFilter: "blur(6px)",
  },
  caption: {
    fontSize: 16,
    opacity: 0.8,
    marginBottom: 8,
  },
  key: {
    fontSize: 72,
    fontWeight: 800,
    letterSpacing: 1,
  },
};
