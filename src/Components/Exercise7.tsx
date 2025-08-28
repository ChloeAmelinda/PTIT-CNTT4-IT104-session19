import React, { useRef } from "react";

export default function ScrollToSection() {
  const targetRef = useRef<HTMLDivElement | null>(null);

  const handleScroll = () => {
    targetRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div style={styles.page}>
        
      {/* Header + Button */}
      <div style={styles.header}>
        <h2>Demo: Scroll tới section</h2>
        <button onClick={handleScroll} style={styles.button}>
          Đi tới phần nội dung
        </button>
      </div>

      {/* Nội dung giả lập dài để cuộn */}
      <div style={styles.placeholder}>
        <p>
          Nội dung giả lập… Kéo xuống hoặc bấm nút để cuộn mượt tới section mục tiêu.
          Bạn có thể lặp lại đoạn văn hoặc tăng chiều cao box này để trang dài hơn.
        </p>
      </div>

      <div style={styles.placeholder}>
        <p>
          Thêm một block dài nữa… mục tiêu ở ngay bên dưới. Bấm nút ở đầu trang để
          cuộn tới nhanh.
        </p>
      </div>

      {/* Section mục tiêu */}
      <div ref={targetRef} style={styles.target}>
        <h3>🎯 Section mục tiêu</h3>
        <p>Đã cuộn tới đây bằng scrollIntoView (smooth).</p>
      </div>

      {/* Thêm chút nội dung sau section (tùy thích) */}
      <div style={{ height: 400 }} />
    </div>
  );
}

/* ---- styles đơn giản ---- */
const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "200vh",
    background: "#f8fafc",
    color: "#0f172a",
    fontFamily: "sans-serif",
    paddingBottom: 40,
  },
  header: {
    position: "sticky",
    top: 0,
    background: "#fff",
    padding: "16px 20px",
    borderBottom: "1px solid #e2e8f0",
    display: "flex",
    alignItems: "center",
    gap: 12,
    zIndex: 10,
  },
  button: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "8px 12px",
    cursor: "pointer",
  },
  placeholder: {
    maxWidth: 800,
    margin: "24px auto",
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: 12,
    padding: 20,
    height: 400, // giả lập chiều cao nội dung
    boxShadow: "0 10px 30px rgba(0,0,0,.04)",
  },
  target: {
    maxWidth: 800,
    margin: "24px auto",
    background: "#ecfeff",
    border: "1px solid #67e8f9",
    borderRadius: 12,
    padding: 24,
    boxShadow: "0 10px 30px rgba(0,0,0,.04)",
  },
};
