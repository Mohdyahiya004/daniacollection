import { useState } from "react";
import { T } from "../lib/constants";

/**
 * Labelled text/number/password input with focus-ring styling.
 * @param {{ label, value, onChange, placeholder, type, note }} props
 */
export default function FormField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  note,
}) {
  const [focus, setFocus] = useState(false);

  return (
    <div>
      <label
        style={{
          fontWeight: 700,
          color: T.dark,
          fontSize: 13,
          display: "block",
          marginBottom: 8,
          letterSpacing: 0.3,
        }}
      >
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={{
          width: "100%",
          padding: "12px 16px",
          borderRadius: 12,
          border: `2px solid ${focus ? T.p : T.brd}`,
          fontSize: 14,
          outline: "none",
          fontFamily: "Jost,sans-serif",
          color: T.dark,
          background: T.white,
          transition: "border-color 0.18s",
          boxSizing: "border-box",
        }}
      />
      {note && (
        <p style={{ fontSize: 11.5, color: T.muted, marginTop: 4 }}>{note}</p>
      )}
    </div>
  );
}
