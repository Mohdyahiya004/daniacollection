import { useState, useRef } from "react";
import { T, SIZES, CATS, PRESET_COLORS } from "../lib/constants";
import { Ico } from "./Icons";
import { compress, colorHex } from "../lib/utils";
import FF from "./FormField";

/**
 * Pre-filled edit form for an existing product.
 * @param {{ api, product, onDone, onRefresh, toast }} props
 */
export default function EditProduct({
  api,
  product,
  onDone,
  onRefresh,
  toast,
}) {
  const [form, setForm] = useState({
    name: product.name || "",
    cat: product.category || CATS[1],
    desc: product.description || "",
    price: product.price?.toString() || "",
    origPrice: product.originalPrice?.toString() || "",
    trending: product.trending || false,
    sizes: product.sizes || [],
    colors: product.colors || [],
  });

  const [images, setImages] = useState(product.images || []); // existing base64 / URLs
  const [newFiles, setNewFiles] = useState([]);
  const [newPrevs, setNewPrevs] = useState([]);
  const [colorIn, setColorIn] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef();

  /* ── helpers ─────────────────────────────────────────── */
  const totalImgs = images.length + newFiles.length;

  const addFiles = (e) => {
    const added = Array.from(e.target.files);
    const combined = [...newFiles, ...added].slice(0, 3 - images.length);
    setNewFiles(combined);
    setNewPrevs(combined.map((f) => URL.createObjectURL(f)));
  };

  const rmExisting = (i) => setImages((p) => p.filter((_, j) => j !== i));
  const rmNew = (i) => {
    setNewFiles((p) => p.filter((_, j) => j !== i));
    setNewPrevs((p) => p.filter((_, j) => j !== i));
  };

  const togSize = (s) =>
    setForm((f) => ({
      ...f,
      sizes: f.sizes.includes(s)
        ? f.sizes.filter((x) => x !== s)
        : [...f.sizes, s],
    }));
  const togColor = (c) =>
    setForm((f) => ({
      ...f,
      colors: f.colors.includes(c)
        ? f.colors.filter((x) => x !== c)
        : [...f.colors, c],
    }));

  const addCustomColor = () => {
    const c = colorIn.trim();
    if (c && !form.colors.includes(c))
      setForm((f) => ({ ...f, colors: [...f.colors, c] }));
    setColorIn("");
  };

  /* ── submit ──────────────────────────────────────────── */
  const submit = async () => {
    if (!form.name || !form.price) {
      toast("Name and price are required", "error");
      return;
    }
    setBusy(true);
    try {
      // Compress & convert any new images to base64
      const newBase64s = [];
      for (const f of newFiles) newBase64s.push(await compress(f));

      await api.update("products", product.id, {
        name: form.name,
        category: form.cat,
        description: form.desc,
        price: parseFloat(form.price),
        ...(form.origPrice
          ? { originalPrice: parseFloat(form.origPrice) }
          : {}),
        sizes: form.sizes,
        colors: form.colors,
        images: [...images, ...newBase64s],
        trending: form.trending,
      });

      await onRefresh();
      toast("Product updated! ✅");
      onDone();
    } catch (e) {
      toast("Error: " + e.message, "error");
    }
    setBusy(false);
  };

  /* ── render ──────────────────────────────────────────── */
  return (
    <div
      style={{
        background: T.white,
        borderRadius: 22,
        padding: "28px 30px",
        border: `1px solid ${T.brd}`,
        boxShadow: "0 4px 18px rgba(30,13,20,0.07)",
        animation: "pop 0.3s ease",
      }}
    >
      <h2
        style={{
          fontFamily: "Playfair Display,serif",
          color: T.dark,
          marginBottom: 26,
          fontSize: 22,
        }}
      >
        ✏️ Edit Product
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 28,
        }}
      >
        {/* ── LEFT COLUMN ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {/* Existing images */}
          <div>
            <label
              style={{
                fontWeight: 700,
                color: T.dark,
                fontSize: 13,
                display: "block",
                marginBottom: 8,
              }}
            >
              Images ({totalImgs}/3)
            </label>

            {images.length > 0 && (
              <div
                style={{
                  display: "flex",
                  gap: 9,
                  flexWrap: "wrap",
                  marginBottom: 12,
                }}
              >
                {images.map((src, i) => (
                  <div key={i} style={{ position: "relative" }}>
                    <img
                      src={src}
                      alt=""
                      style={{
                        width: 74,
                        height: 74,
                        objectFit: "cover",
                        borderRadius: 11,
                        border: `2px solid ${T.brd}`,
                      }}
                    />
                    <button
                      onClick={() => rmExisting(i)}
                      style={{
                        position: "absolute",
                        top: -7,
                        right: -7,
                        background: T.err,
                        color: "#fff",
                        border: "none",
                        borderRadius: "50%",
                        width: 21,
                        height: 21,
                        fontSize: 11,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* New image upload (only if under limit) */}
            {totalImgs < 3 && (
              <>
                <div
                  onClick={() => fileRef.current.click()}
                  style={{
                    border: `2px dashed ${T.brd}`,
                    borderRadius: 14,
                    padding: "16px",
                    textAlign: "center",
                    cursor: "pointer",
                    background: T.blush,
                    transition: "border-color 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.borderColor = T.p)
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.borderColor = T.brd)
                  }
                >
                  <Ico.Upload s={24} />
                  <p
                    style={{
                      margin: "6px 0 0",
                      fontSize: 13,
                      color: T.dark,
                      fontWeight: 600,
                    }}
                  >
                    Add more images
                  </p>
                  <p
                    style={{
                      margin: "2px 0 0",
                      fontSize: 11.5,
                      color: T.muted,
                    }}
                  >
                    JPG, PNG, WEBP
                  </p>
                </div>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  multiple
                  style={{ display: "none" }}
                  onChange={addFiles}
                />
              </>
            )}

            {/* New image previews */}
            {newPrevs.length > 0 && (
              <div
                style={{
                  display: "flex",
                  gap: 9,
                  flexWrap: "wrap",
                  marginTop: 10,
                }}
              >
                {newPrevs.map((src, i) => (
                  <div key={i} style={{ position: "relative" }}>
                    <img
                      src={src}
                      alt=""
                      style={{
                        width: 74,
                        height: 74,
                        objectFit: "cover",
                        borderRadius: 11,
                        border: `2px solid ${T.g}`,
                      }}
                    />
                    <button
                      onClick={() => rmNew(i)}
                      style={{
                        position: "absolute",
                        top: -7,
                        right: -7,
                        background: T.err,
                        color: "#fff",
                        border: "none",
                        borderRadius: "50%",
                        width: 21,
                        height: 21,
                        fontSize: 11,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <FF
            label="Product Name *"
            value={form.name}
            onChange={(v) => setForm((f) => ({ ...f, name: v }))}
            placeholder="e.g. Embroidered Lawn Suit"
          />

          {/* Category */}
          <div>
            <label
              style={{
                fontWeight: 700,
                color: T.dark,
                fontSize: 13,
                display: "block",
                marginBottom: 8,
              }}
            >
              Category
            </label>
            <select
              value={form.cat}
              onChange={(e) => setForm((f) => ({ ...f, cat: e.target.value }))}
              style={{
                width: "100%",
                padding: "12px 16px",
                borderRadius: 12,
                border: `2px solid ${T.brd}`,
                fontSize: 14,
                outline: "none",
                fontFamily: "Jost,sans-serif",
                color: T.dark,
                background: T.white,
                boxSizing: "border-box",
              }}
            >
              {CATS.slice(1).map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div>
            <label
              style={{
                fontWeight: 700,
                color: T.dark,
                fontSize: 13,
                display: "block",
                marginBottom: 8,
              }}
            >
              Description
            </label>
            <textarea
              value={form.desc}
              onChange={(e) => setForm((f) => ({ ...f, desc: e.target.value }))}
              rows={4}
              placeholder="Fabric, design, occasion details…"
              style={{
                width: "100%",
                padding: "12px 16px",
                borderRadius: 12,
                border: `2px solid ${T.brd}`,
                fontSize: 14,
                outline: "none",
                resize: "vertical",
                fontFamily: "Jost,sans-serif",
                color: T.dark,
                background: T.white,
                boxSizing: "border-box",
              }}
            />
          </div>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {/* Prices */}
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}
          >
            <FF
              label="Price (INR) *"
              value={form.price}
              onChange={(v) => setForm((f) => ({ ...f, price: v }))}
              placeholder="2500"
              type="number"
            />
            <FF
              label="Original Price (INR)"
              value={form.origPrice}
              onChange={(v) => setForm((f) => ({ ...f, origPrice: v }))}
              placeholder="3500"
              type="number"
              note="For discount display"
            />
          </div>

          {/* Sizes */}
          <div>
            <label
              style={{
                fontWeight: 700,
                color: T.dark,
                fontSize: 13,
                display: "block",
                marginBottom: 10,
              }}
            >
              Sizes
            </label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => togSize(s)}
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 11,
                    border: `2px solid ${form.sizes.includes(s) ? T.p : T.brd}`,
                    background: form.sizes.includes(s) ? T.p : "transparent",
                    color: form.sizes.includes(s) ? "#fff" : T.dark,
                    fontWeight: 700,
                    cursor: "pointer",
                    fontSize: 13,
                    fontFamily: "Jost,sans-serif",
                    transition: "all 0.15s",
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Colours */}
          <div>
            <label
              style={{
                fontWeight: 700,
                color: T.dark,
                fontSize: 13,
                display: "block",
                marginBottom: 10,
              }}
            >
              Suit Colours
            </label>

            {/* Preset colour chips */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 6,
                marginBottom: 11,
              }}
            >
              {PRESET_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => togColor(c)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                    padding: "4px 11px",
                    borderRadius: 50,
                    border: `1.5px solid ${form.colors.includes(c) ? T.p : T.brd}`,
                    background: form.colors.includes(c)
                      ? T.blush
                      : "transparent",
                    cursor: "pointer",
                    fontSize: 12,
                    fontFamily: "Jost,sans-serif",
                    fontWeight: form.colors.includes(c) ? 700 : 400,
                    color: form.colors.includes(c) ? T.p : T.mid,
                    transition: "all 0.12s",
                  }}
                >
                  <div
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: "50%",
                      background: colorHex(c),
                      border: "1px solid rgba(0,0,0,0.1)",
                    }}
                  />
                  {c}
                </button>
              ))}
            </div>

            {/* Custom colour input */}
            <div style={{ display: "flex", gap: 8 }}>
              <input
                value={colorIn}
                onChange={(e) => setColorIn(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addCustomColor()}
                placeholder="Custom colour…"
                style={{
                  flex: 1,
                  padding: "9px 14px",
                  borderRadius: 50,
                  border: `1.5px solid ${T.brd}`,
                  fontSize: 13,
                  outline: "none",
                  fontFamily: "Jost,sans-serif",
                }}
              />
              <button
                type="button"
                onClick={addCustomColor}
                style={{
                  padding: "9px 18px",
                  borderRadius: 50,
                  border: "none",
                  background: T.p,
                  color: "#fff",
                  cursor: "pointer",
                  fontWeight: 700,
                  fontSize: 13,
                  fontFamily: "Jost,sans-serif",
                }}
              >
                + Add
              </button>
            </div>

            {/* Selected colour tags */}
            {form.colors.length > 0 && (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 6,
                  marginTop: 10,
                }}
              >
                {form.colors.map((c) => (
                  <span
                    key={c}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "4px 11px",
                      background: T.blush,
                      borderRadius: 50,
                      fontSize: 12.5,
                      color: T.p,
                      fontWeight: 600,
                    }}
                  >
                    <div
                      style={{
                        width: 9,
                        height: 9,
                        borderRadius: "50%",
                        background: colorHex(c),
                      }}
                    />
                    {c}
                    <button
                      onClick={() =>
                        setForm((f) => ({
                          ...f,
                          colors: f.colors.filter((x) => x !== c),
                        }))
                      }
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: T.muted,
                        padding: 0,
                        fontSize: 14,
                        lineHeight: 1,
                      }}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Trending toggle */}
          <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
            <button
              type="button"
              onClick={() => setForm((f) => ({ ...f, trending: !f.trending }))}
              style={{
                width: 50,
                height: 28,
                borderRadius: 50,
                border: "none",
                background: form.trending ? T.g : T.brd,
                cursor: "pointer",
                position: "relative",
                transition: "background 0.22s",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  background: "#fff",
                  position: "absolute",
                  top: 3,
                  left: form.trending ? 25 : 3,
                  transition: "left 0.22s",
                  boxShadow: "0 1px 5px rgba(0,0,0,0.2)",
                }}
              />
            </button>
            <span style={{ fontWeight: 700, color: T.dark, fontSize: 13.5 }}>
              🔥 Mark as Trending
            </span>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div
        style={{
          display: "flex",
          gap: 12,
          marginTop: 28,
          justifyContent: "flex-end",
        }}
      >
        <button
          type="button"
          onClick={onDone}
          style={{
            padding: "13px 26px",
            borderRadius: 50,
            border: `1.5px solid ${T.brd}`,
            background: "transparent",
            color: T.muted,
            cursor: "pointer",
            fontWeight: 600,
            fontFamily: "Jost,sans-serif",
          }}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={submit}
          disabled={busy}
          className="btn-bounce"
          style={{
            padding: "13px 36px",
            borderRadius: 50,
            border: "none",
            background: busy
              ? T.muted
              : `linear-gradient(135deg,${T.pd},${T.p})`,
            color: "#fff",
            fontWeight: 700,
            cursor: busy ? "not-allowed" : "pointer",
            fontFamily: "Jost,sans-serif",
            fontSize: 15,
            display: "flex",
            alignItems: "center",
            gap: 9,
            boxShadow: busy ? "none" : `0 5px 16px ${T.p}50`,
          }}
        >
          {busy ? (
            <>
              <div
                style={{
                  width: 17,
                  height: 17,
                  border: "3px solid rgba(255,255,255,0.3)",
                  borderTop: "3px solid #fff",
                  borderRadius: "50%",
                  animation: "spin 0.8s linear infinite",
                }}
              />
              Saving…
            </>
          ) : (
            "✓ Save Changes"
          )}
        </button>
      </div>
    </div>
  );
}
