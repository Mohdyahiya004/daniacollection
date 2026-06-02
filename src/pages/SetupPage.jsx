import { useState } from "react";
import { T } from "../lib/constants";
import FormField from "../components/FormField";
import { Ico } from "../components/Icons";

const STEPS = ["Firebase", "Contact", "Brand"];

/**
 * One-time store configuration wizard (shown when no config exists).
 * @param {{ onSave: Function }} props
 */
export default function SetupPage({ onSave }) {
  const [step, setStep] = useState(0);
  const [cfg, setCfg] = useState({
    apiKey: "",
    projectId: "",
    storageBucket: "",
    whatsapp: "",
    adminPin: "",
    brand: "Dania Collection",
  });

  const ok0 = cfg.apiKey && cfg.projectId && cfg.storageBucket;
  const ok1 = cfg.whatsapp && cfg.adminPin;

  const handleSave = () =>
    onSave({
      firebase: {
        apiKey: cfg.apiKey,
        projectId: cfg.projectId,
        storageBucket: cfg.storageBucket,
      },
      whatsapp: cfg.whatsapp,
      adminPin: cfg.adminPin,
      brand: cfg.brand,
    });

  return (
    <div
      style={{
        minHeight: "100vh",
        background: `linear-gradient(135deg, ${T.pd} 0%, ${T.p} 55%, #C0456A 100%)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        fontFamily: "Jost,sans-serif",
      }}
    >
      {/* Decorative rings */}
      {[300, 500, 700].map((d, i) => (
        <div
          key={i}
          style={{
            position: "fixed",
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.06)",
            width: d,
            height: d,
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            pointerEvents: "none",
          }}
        />
      ))}

      <div
        style={{
          background: T.white,
          borderRadius: 28,
          padding: "44px 40px",
          maxWidth: 560,
          width: "100%",
          boxShadow: "0 24px 70px rgba(0,0,0,0.3)",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Title */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 44, marginBottom: 10 }}>🌸</div>
          <h1
            style={{
              fontFamily: "Playfair Display,serif",
              color: T.dark,
              margin: "0 0 5px",
              fontSize: 26,
            }}
          >
            Dania Collection
          </h1>
          <p style={{ color: T.muted, fontSize: 14 }}>
            Store Setup — takes 2 minutes
          </p>
        </div>

        {/* Step indicators */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 10,
            marginBottom: 32,
          }}
        >
          {STEPS.map((s, i) => (
            <div
              key={s}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 5,
              }}
            >
              <div
                onClick={() => i < step && setStep(i)}
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: "50%",
                  background: i < step ? T.ok : i === step ? T.p : T.brd,
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  fontSize: 14,
                  cursor: i < step ? "pointer" : "default",
                  transition: "background 0.2s",
                }}
              >
                {i < step ? "✓" : i + 1}
              </div>
              <span
                style={{
                  fontSize: 11.5,
                  color: i === step ? T.p : T.muted,
                  fontWeight: i === step ? 700 : 400,
                }}
              >
                {s}
              </span>
            </div>
          ))}
        </div>

        {/* ── Step 0 — Firebase ─────────────────────────────── */}
        {step === 0 && (
          <div>
            <div
              style={{
                background: T.blush,
                borderRadius: 14,
                padding: "14px 18px",
                marginBottom: 22,
                fontSize: 13,
                color: T.mid,
                lineHeight: 1.65,
              }}
            >
              <strong style={{ color: T.dark }}>📋 Firebase Setup:</strong>
              <br />
              1. Go to{" "}
              <a
                href="https://console.firebase.google.com"
                target="_blank"
                rel="noreferrer"
                style={{ color: T.p, fontWeight: 600 }}
              >
                console.firebase.google.com
              </a>{" "}
              → Create Project
              <br />
              2. Add Web App → copy config values below
              <br />
              3. Enable <strong>Firestore Database</strong> (test mode)
              <br />
              4. Enable <strong>Storage</strong> → set rules:{" "}
              <code
                style={{
                  background: "rgba(0,0,0,0.06)",
                  padding: "1px 5px",
                  borderRadius: 4,
                }}
              >
                allow read, write: if true
              </code>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <FormField
                label="API Key"
                value={cfg.apiKey}
                onChange={(v) => setCfg((c) => ({ ...c, apiKey: v }))}
                placeholder="AIzaSy..."
              />
              <FormField
                label="Project ID"
                value={cfg.projectId}
                onChange={(v) => setCfg((c) => ({ ...c, projectId: v }))}
                placeholder="dania-collection-xyz"
              />
              <FormField
                label="Storage Bucket"
                value={cfg.storageBucket}
                onChange={(v) => setCfg((c) => ({ ...c, storageBucket: v }))}
                placeholder="dania-collection-xyz.appspot.com"
              />
            </div>
            <button
              onClick={() => setStep(1)}
              disabled={!ok0}
              className="btn-bounce"
              style={{
                width: "100%",
                marginTop: 22,
                padding: "14px",
                borderRadius: 50,
                border: "none",
                background: ok0
                  ? `linear-gradient(135deg,${T.pd},${T.p})`
                  : T.brd,
                color: "#fff",
                fontWeight: 700,
                fontSize: 15,
                cursor: ok0 ? "pointer" : "not-allowed",
                fontFamily: "Jost,sans-serif",
                boxShadow: ok0 ? `0 5px 16px ${T.p}50` : "none",
              }}
            >
              Next →
            </button>
          </div>
        )}

        {/* ── Step 1 — Contact ─────────────────────────────── */}
        {step === 1 && (
          <div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <FormField
                label="WhatsApp Number"
                value={cfg.whatsapp}
                onChange={(v) => setCfg((c) => ({ ...c, whatsapp: v }))}
                placeholder="913001234567"
                note="Include country code, no + or spaces. Orders will be sent here."
              />
              <FormField
                label="Admin PIN"
                value={cfg.adminPin}
                onChange={(v) => setCfg((c) => ({ ...c, adminPin: v }))}
                placeholder="Set a secure PIN"
                type="password"
                note="You'll use this to access the admin panel"
              />
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
              <button
                onClick={() => setStep(0)}
                style={{
                  flex: 1,
                  padding: "13px",
                  borderRadius: 50,
                  border: `1.5px solid ${T.brd}`,
                  background: "transparent",
                  color: T.muted,
                  cursor: "pointer",
                  fontWeight: 600,
                  fontFamily: "Jost,sans-serif",
                }}
              >
                ← Back
              </button>
              <button
                onClick={() => setStep(2)}
                disabled={!ok1}
                className="btn-bounce"
                style={{
                  flex: 2,
                  padding: "13px",
                  borderRadius: 50,
                  border: "none",
                  background: ok1
                    ? `linear-gradient(135deg,${T.pd},${T.p})`
                    : T.brd,
                  color: "#fff",
                  fontWeight: 700,
                  cursor: ok1 ? "pointer" : "not-allowed",
                  fontFamily: "Jost,sans-serif",
                  boxShadow: ok1 ? `0 5px 16px ${T.p}50` : "none",
                }}
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* ── Step 2 — Brand ───────────────────────────────── */}
        {step === 2 && (
          <div>
            <FormField
              label="Brand Name"
              value={cfg.brand}
              onChange={(v) => setCfg((c) => ({ ...c, brand: v }))}
              placeholder="Dania Collection"
            />

            <div
              style={{
                background: T.blush,
                borderRadius: 14,
                padding: "16px 18px",
                margin: "20px 0",
                fontSize: 13,
              }}
            >
              <div style={{ fontWeight: 700, color: T.dark, marginBottom: 10 }}>
                ✅ Setup Summary
              </div>
              {[
                ["Firebase Project", cfg.projectId],
                ["WhatsApp", `+${cfg.whatsapp}`],
                ["Admin PIN", "••••"],
                ["Brand", cfg.brand],
              ].map(([l, v]) => (
                <div
                  key={l}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 5,
                    color: T.mid,
                  }}
                >
                  <span>{l}</span>
                  <span style={{ fontWeight: 700, color: T.dark }}>{v}</span>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button
                onClick={() => setStep(1)}
                style={{
                  flex: 1,
                  padding: "13px",
                  borderRadius: 50,
                  border: `1.5px solid ${T.brd}`,
                  background: "transparent",
                  color: T.muted,
                  cursor: "pointer",
                  fontWeight: 600,
                  fontFamily: "Jost,sans-serif",
                }}
              >
                ← Back
              </button>
              <button
                onClick={handleSave}
                className="btn-bounce"
                style={{
                  flex: 2,
                  padding: "14px",
                  borderRadius: 50,
                  border: "none",
                  background: `linear-gradient(135deg,${T.pd},${T.p})`,
                  color: "#fff",
                  fontWeight: 700,
                  cursor: "pointer",
                  fontFamily: "Jost,sans-serif",
                  fontSize: 15,
                  boxShadow: `0 5px 16px ${T.p}50`,
                }}
              >
                🚀 Launch My Store
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
