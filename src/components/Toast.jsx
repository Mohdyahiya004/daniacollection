import { T } from "../lib/constants";

/**
 * Floating toast notification.
 * @param {{ msg: string, type: "success"|"error"|"info" }} props
 */
export default function Toast({ msg, type }) {
  const bg = type === "error" ? T.err : type === "info" ? "#1A5F8A" : T.ok;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 28,
        left: "50%",
        transform: "translateX(-50%)",
        background: bg,
        color: "#fff",
        padding: "11px 26px",
        borderRadius: 50,
        fontWeight: 600,
        fontSize: 13.5,
        zIndex: 9999,
        boxShadow: "0 4px 20px rgba(0,0,0,0.22)",
        whiteSpace: "nowrap",
        animation: "slideUp 0.3s ease",
        letterSpacing: 0.3,
        fontFamily: "Jost,sans-serif",
      }}
    >
      {msg}
    </div>
  );
}
