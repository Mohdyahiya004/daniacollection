import { useState, useRef } from "react";
import { T, SIZES, PRESET_COLORS } from "../lib/constants";
import { compress } from "../lib/utils";
import { ch } from "../lib/constants";
import { Ico } from "./Icons";
import FormField from "./FormField";

/**
 * Add OR Edit product form.
 * Pass `product` prop to enter edit mode — form pre-fills with existing data.
 * @param {{ api, onDone, onRefresh, toast, product? }} props
 */
export default function AddProduct({ api, onDone, onRefresh, toast, product }) {
  const isEdit = Boolean(product);

  // Pre-fill when editing, blank when adding
  const [form, setForm] = useState({
    name: product?.name || "",
    cat: product?.category || "Lawn Suits",
    desc: product?.description || "",
    price: product?.price ? String(product.price) : "",
    origPrice: product?.originalPrice ? String(product.originalPrice) : "",
    trending: product?.trending || false,
    sizes: product?.sizes || [],
    colors: product?.colors || [],
  });

  // Existing images (URLs already in Firebase)
  const [existingImgs, setExistingImgs] = useState(product?.images || []);
  // New local files to upload
  const [newFiles, setNewFiles] = useState([]);
  const [newPrevs, setNewPrevs] = useState([]);

  const [colorIn, setColorIn] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef();

  // ── File helpers ──────────────────────────────────────────
  const addFiles = (e) => {
    const total = existingImgs.length + newFiles.length;
    const slots = Math.max(0, 6 - total);
    const picked = Array.from(e.target.files).slice(0, slots);
    setNewFiles((f) => [...f, ...picked]);
    setNewPrevs((p) => [...p, ...picked.map((f) => URL.createObjectURL(f))]);
    e.target.value = "";
  };

  const rmExisting = (i) =>
    setExistingImgs((imgs) => imgs.filter((_, j) => j !== i));
  const rmNew = (i) => {
    setNewFiles((f) => f.filter((_, j) => j !== i));
    setNewPrevs((p) => p.filter((_, j) => j !== i));
  };

  // ── Toggle helpers ────────────────────────────────────────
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

  // ── Submit (add or update) ────────────────────────────────
  const submit = async () => {
    if (!form.name.trim() || !form.price) {
      toast("Name and price are required", "error");
      return;
    }
    setBusy(true);
    try {
      // Upload any new files
      const uploadedUrls = [];
      for (const f of newFiles) {
        const compressed = await compress(f);
        uploadedUrls.push(await api.upload(compressed));
      }

      const payload = {
        name: form.name.trim(),
        category: form.cat,
        description: form.desc,
        price: parseFloat(form.price),
        ...(form.origPrice && { originalPrice: parseFloat(form.origPrice) }),
        sizes: form.sizes,
        colors: form.colors,
        images: [...existingImgs, ...uploadedUrls],
        trending: form.trending,
      };

      if (isEdit) {
        await api.update("products", product.id, payload);
        toast("Product updated! ✅");
      } else {
        await api.add("products", {
          ...payload,
          createdAt: new Date().toISOString(),
        });
        toast("Product added! 🎉");
      }

      await onRefresh();
      onDone();
    } catch (e) {
      toast("Error: " + e.message, "error");
    }
    setBusy(false);
  };

  const CATS_OPTS = [
    "Lawn Suits",
    "Chiffon",
    "Embroidered",
    "Casual Wear",
    "Formal Wear",
    "Digital Print",
    "Ready to Wear",
    "Unstitched",
  ];
  const totalImgs = existingImgs.length + newFiles.length;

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
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          marginBottom: 26,
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 14,
            background: `linear-gradient(135deg,${T.pd},${T.p})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            flexShrink: 0,
          }}
        >
          {isEdit ? "✏️" : <Ico.Plus s={20} />}
        </div>
        <div>
          <h2
            style={{
              fontFamily: "Playfair Display,serif",
              color: T.dark,
              margin: 0,
              fontSize: 22,
            }}
          >
            {isEdit ? "Edit Product" : "Add New Product"}
          </h2>
          {isEdit && (
            <p style={{ color: T.muted, fontSize: 12.5, margin: "3px 0 0" }}>
              Editing: <strong style={{ color: T.p }}>{product.name}</strong>
            </p>
          )}
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 28,
        }}
      >
        {/* ── LEFT COLUMN ─────────────────────────────────── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {/* Image upload */}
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
              Product Images{" "}
              <span style={{ color: T.muted, fontWeight: 400 }}>
                ({totalImgs}/6)
              </span>
            </label>

            {/* Existing images */}
            {existingImgs.length > 0 && (
              <div style={{ marginBottom: 10 }}>
                <div
                  style={{
                    fontSize: 11.5,
                    color: T.muted,
                    marginBottom: 6,
                    fontWeight: 600,
                  }}
                >
                  Current Images
                </div>
                <div style={{ display: "flex", gap: 9, flexWrap: "wrap" }}>
                  {existingImgs.map((src, i) => (
                    <div key={i} style={{ position: "relative" }}>
                      <img
                        src={src}
                        alt=""
                        style={{
                          width: 74,
                          height: 74,
                          objectFit: "contain",
                          borderRadius: 11,
                          border: `2px solid ${T.g}`,
                          background: T.blush,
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
              </div>
            )}

            {/* New image previews */}
            {newPrevs.length > 0 && (
              <div style={{ marginBottom: 10 }}>
                <div
                  style={{
                    fontSize: 11.5,
                    color: T.muted,
                    marginBottom: 6,
                    fontWeight: 600,
                  }}
                >
                  New Images
                </div>
                <div style={{ display: "flex", gap: 9, flexWrap: "wrap" }}>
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
                          border: `2px solid ${T.brd}`,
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
              </div>
            )}

            {/* Upload zone — hide when at 6 */}
            {totalImgs < 6 && (
              <>
                <div
                  onClick={() => fileRef.current.click()}
                  style={{
                    border: `2px dashed ${T.brd}`,
                    borderRadius: 16,
                    padding: "22px 20px",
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
                  <Ico.Upload s={28} />
                  <p
                    style={{
                      margin: "8px 0 2px",
                      fontWeight: 700,
                      color: T.dark,
                      fontSize: 14,
                    }}
                  >
                    {isEdit ? "Add more images" : "Click to upload"}
                  </p>
                  <p style={{ fontSize: 11.5, color: T.muted }}>
                    JPG, PNG, WEBP · max {6 - totalImgs} more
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
          </div>

          <FormField
            label="Product Name *"
            value={form.name}
            onChange={(v) => setForm((f) => ({ ...f, name: v }))}
            placeholder="e.g. Embroidered Lawn Suit"
          />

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
              {CATS_OPTS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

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
              placeholder="Fabric, design, occasion details…"
              rows={4}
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

        {/* ── RIGHT COLUMN ────────────────────────────────── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}
          >
            <FormField
              label="Price (INR) *"
              value={form.price}
              onChange={(v) => setForm((f) => ({ ...f, price: v }))}
              placeholder="2500"
              type="number"
            />
            <FormField
              label="Original Price (INR)"
              value={form.origPrice}
              onChange={(v) => setForm((f) => ({ ...f, origPrice: v }))}
              placeholder="3500"
              type="number"
              note="For discount badge"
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
              Available Sizes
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

          {/* Preset colours */}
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
                      background: ch(c),
                      border: "1px solid rgba(0,0,0,0.1)",
                    }}
                  />
                  {c}
                </button>
              ))}
            </div>

            {/* Custom colour */}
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
                        background: ch(c),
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
              : isEdit
                ? `linear-gradient(135deg,#1A7A40,#27AE60)`
                : `linear-gradient(135deg,${T.pd},${T.p})`,
            color: "#fff",
            fontWeight: 700,
            cursor: busy ? "not-allowed" : "pointer",
            fontFamily: "Jost,sans-serif",
            fontSize: 15,
            display: "flex",
            alignItems: "center",
            gap: 9,
            boxShadow: busy
              ? "none"
              : isEdit
                ? "0 5px 16px rgba(26,122,64,0.4)"
                : `0 5px 16px ${T.p}50`,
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
          ) : isEdit ? (
            <>✓ Save Changes</>
          ) : (
            <>✓ Add Product</>
          )}
        </button>
      </div>
    </div>
  );
}
