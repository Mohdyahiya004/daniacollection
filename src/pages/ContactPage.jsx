import { useState } from "react";
import { T } from "../lib/constants";

export default function ContactPage({ api, onBack, toast }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = "Name is required";
    if (!form.phone.trim())   e.phone   = "Phone number is required";
    if (!form.message.trim()) e.message = "Please describe your enquiry";
    return e;
  };

  const submit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setBusy(true);
    try {
      await api.add("enquiries", {
        name:      form.name.trim(),
        phone:     form.phone.trim(),
        email:     form.email.trim(),
        message:   form.message.trim(),
        createdAt: new Date().toISOString(),
        status:    "new",
      });
      setDone(true);
      if (toast) toast("Enquiry sent! We'll reach out soon 💌");
    } catch (err) {
      if (toast) toast("Failed to send: " + err.message, "error");
    }
    setBusy(false);
  };

  const field = (key, label, placeholder, type = "text", required = false) => (
    <div>
      <label style={{ display: "block", fontWeight: 700, fontSize: 13, color: T.dark, marginBottom: 7 }}>
        {label}{required && <span style={{ color: T.err }}> *</span>}
      </label>
      <input
        type={type}
        value={form[key]}
        onChange={e => { setForm(f => ({ ...f, [key]: e.target.value })); setErrors(er => ({ ...er, [key]: "" })); }}
        placeholder={placeholder}
        style={{
          width: "100%", padding: "13px 16px", borderRadius: 12, boxSizing: "border-box",
          border: `2px solid ${errors[key] ? T.err : T.brd}`,
          fontSize: 14, outline: "none", fontFamily: "Jost,sans-serif", color: T.dark,
          background: T.white, transition: "border-color 0.2s",
        }}
        onFocus={e => (e.target.style.borderColor = T.p)}
        onBlur={e => (e.target.style.borderColor = errors[key] ? T.err : T.brd)}
      />
      {errors[key] && <p style={{ color: T.err, fontSize: 12, marginTop: 4 }}>⚠ {errors[key]}</p>}
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: T.cream, paddingTop: 80 }}>
      {/* Hero */}
      <div style={{
        background: `linear-gradient(135deg, ${T.pd} 0%, ${T.p} 60%, ${T.pl} 100%)`,
        padding: "48px 20px 60px", textAlign: "center", position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0, opacity: 0.06,
          backgroundImage: "radial-gradient(circle at 20% 50%, #fff 1px, transparent 1px), radial-gradient(circle at 80% 20%, #fff 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}/>
        <div style={{ fontSize: 48, marginBottom: 12 }}>💌</div>
        <h1 style={{ fontFamily: "Playfair Display,serif", fontSize: 34, color: "#fff", margin: "0 0 10px", fontWeight: 700 }}>
          Contact Us
        </h1>
        <p style={{ color: "rgba(255,255,255,0.78)", fontSize: 15, maxWidth: 420, margin: "0 auto", lineHeight: 1.6 }}>
          Have a question about a product or want to place a custom order? We'd love to hear from you!
        </p>
      </div>

      {/* Gold wave */}
      <div style={{ height: 4, background: `linear-gradient(90deg, transparent, ${T.g}, transparent)` }}/>

      <div style={{ maxWidth: 600, margin: "0 auto", padding: "40px 12px 80px" }}>

        {done ? (
          /* ── Success state ─────────────────────── */
          <div style={{
            background: T.white, borderRadius: 24, padding: "56px 36px",
            textAlign: "center", border: `1px solid ${T.brd}`,
            boxShadow: "0 8px 32px rgba(30,13,20,0.08)", animation: "pop 0.35s ease",
          }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
            <h2 style={{ fontFamily: "Playfair Display,serif", color: T.dark, fontSize: 26, marginBottom: 10 }}>
              Enquiry Received!
            </h2>
            <p style={{ color: T.muted, fontSize: 15, lineHeight: 1.7, marginBottom: 28 }}>
              Thank you, <strong style={{ color: T.p }}>{form.name}</strong>! We've saved your details and will get back to you on{" "}
              <strong style={{ color: T.p }}>{form.phone}</strong> very soon.
            </p>
            <button
              onClick={onBack}
              style={{
                padding: "14px 36px", borderRadius: 50, border: "none",
                background: `linear-gradient(135deg,${T.pd},${T.p})`,
                color: "#fff", fontWeight: 700, fontSize: 15, cursor: "pointer",
                fontFamily: "Jost,sans-serif", boxShadow: `0 5px 18px ${T.p}50`,
              }}
            >
              ← Back to Shop
            </button>
          </div>
        ) : (
          /* ── Contact form ──────────────────────── */
          <div style={{
            background: T.white, borderRadius: 24, padding: "36px 28px",
            border: `1px solid ${T.brd}`, boxShadow: "0 6px 28px rgba(30,13,20,0.08)",
          }}>
            <h2 style={{ fontFamily: "Playfair Display,serif", color: T.dark, fontSize: 22, marginBottom: 6 }}>
              Send us a Message
            </h2>
            <p style={{ color: T.muted, fontSize: 13.5, marginBottom: 26 }}>
              Fill in your details and we'll reach out to you directly.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {field("name",    "Full Name",    "e.g. Ayesha Khan",         "text", true)}
              {field("phone",   "Phone Number", "e.g. 03001234567",         "tel",  true)}
              {field("email",   "Email Address","e.g. ayesha@email.com",    "email")}

              {/* Message textarea */}
              <div>
                <label style={{ display: "block", fontWeight: 700, fontSize: 13, color: T.dark, marginBottom: 7 }}>
                  Your Enquiry <span style={{ color: T.err }}>*</span>
                </label>
                <textarea
                  value={form.message}
                  onChange={e => { setForm(f => ({ ...f, message: e.target.value })); setErrors(er => ({ ...er, message: "" })); }}
                  placeholder="Tell us about the product you're interested in, your size, colour preference, or any questions..."
                  rows={5}
                  style={{
                    width: "100%", padding: "13px 16px", borderRadius: 12, boxSizing: "border-box",
                    border: `2px solid ${errors.message ? T.err : T.brd}`,
                    fontSize: 14, outline: "none", resize: "vertical",
                    fontFamily: "Jost,sans-serif", color: T.dark, background: T.white,
                    transition: "border-color 0.2s",
                  }}
                  onFocus={e => (e.target.style.borderColor = T.p)}
                  onBlur={e => (e.target.style.borderColor = errors.message ? T.err : T.brd)}
                />
                {errors.message && <p style={{ color: T.err, fontSize: 12, marginTop: 4 }}>⚠ {errors.message}</p>}
              </div>
            </div>

            {/* Privacy note */}
            <div style={{
              background: T.blush, borderRadius: 12, padding: "12px 16px",
              margin: "22px 0", display: "flex", gap: 10, alignItems: "flex-start",
            }}>
              <span style={{ fontSize: 16, flexShrink: 0 }}>🔒</span>
              <p style={{ fontSize: 12.5, color: T.mid, margin: 0, lineHeight: 1.6 }}>
                Your details are only shared with the store admin to respond to your enquiry. We never share your information with third parties.
              </p>
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <button
                onClick={onBack}
                style={{
                  padding: "13px 22px", borderRadius: 50,
                  border: `1.5px solid ${T.brd}`, background: "transparent",
                  color: T.muted, cursor: "pointer", fontWeight: 600,
                  fontFamily: "Jost,sans-serif", fontSize: 14,
                }}
              >
                ← Back
              </button>
              <button
                onClick={submit}
                disabled={busy}
                className="btn-bounce"
                style={{
                  flex: 1, padding: "13px", borderRadius: 50, border: "none",
                  background: busy ? T.muted : `linear-gradient(135deg,${T.pd},${T.p})`,
                  color: "#fff", fontWeight: 700, fontSize: 15, cursor: busy ? "not-allowed" : "pointer",
                  fontFamily: "Jost,sans-serif", boxShadow: busy ? "none" : `0 5px 18px ${T.p}50`,
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 9,
                }}
              >
                {busy ? (
                  <>
                    <div style={{ width: 17, height: 17, border: "3px solid rgba(255,255,255,0.3)", borderTop: "3px solid #fff", borderRadius: "50%", animation: "spin 0.8s linear infinite" }}/>
                    Sending…
                  </>
                ) : "💌 Send Enquiry"}
              </button>
            </div>
          </div>
        )}

        {/* Contact info cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 24 }}>
          {[
            { icon: "📱", title: "WhatsApp", sub: "Quick responses on WhatsApp" },
            { icon: "📸", title: "Instagram", sub: "@dania_collection.13" },
          ].map(c => (
            <div key={c.title} style={{
              background: T.white, borderRadius: 16, padding: "18px 16px",
              border: `1px solid ${T.brd}`, textAlign: "center",
              boxShadow: "0 2px 10px rgba(30,13,20,0.05)",
            }}>
              <div style={{ fontSize: 28, marginBottom: 6 }}>{c.icon}</div>
              <div style={{ fontWeight: 700, color: T.dark, fontSize: 14 }}>{c.title}</div>
              <div style={{ color: T.muted, fontSize: 12, marginTop: 3 }}>{c.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
