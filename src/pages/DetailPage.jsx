import { useState } from "react";
import { T } from "../lib/constants";
import { INR, useMobile } from "../lib/utils";
import { ch } from "../lib/constants";
import { Ico } from "../components/Icons";

/**
 * Full product detail view.
 * @param {{ product, onAdd, onBack, waNum }} props
 */
export default function DetailPage({ product, onAdd, onBack, waNum }) {
  const mobile = useMobile();
  const [selSize, setSelSize] = useState(product.sizes?.[0] || "");
  const [selColor, setSelColor] = useState(product.colors?.[0] || "");
  const [imgIdx, setImgIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [hWA, setHWA] = useState(false);

  const imgs = product.images || [];

  const handleAdd = () => {
    onAdd(product, selSize || "M", selColor || "Default", qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  const enquireWA = () => {
    const msg = `Hello! I'm interested in:\n*${product.name}*\n• Size: ${selSize || "TBD"}\n• Color: ${selColor || "TBD"}\n• Price: ${INR(product.price)}\n\nKindly confirm availability 🌸`;
    window.open(
      `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`,
      "_blank",
    );
  };

  const disc =
    product.originalPrice > product.price
      ? Math.round((1 - product.price / product.originalPrice) * 100)
      : 0;

  return (
    <div
      style={{
        maxWidth: 1020,
        margin: "0 auto",
        padding: mobile ? "86px 14px 60px" : "98px 24px 80px",
      }}
    >
      <button
        onClick={onBack}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 7,
          background: "none",
          border: "none",
          color: T.muted,
          cursor: "pointer",
          fontSize: 13.5,
          marginBottom: 26,
          fontFamily: "Jost,sans-serif",
          fontWeight: 500,
        }}
      >
        <Ico.Arrow s={17} /> Back to Collection
      </button>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: mobile ? "1fr" : "1fr 1fr",
          gap: mobile ? 24 : 44,
        }}
      >
        {/* ── Images ───────────────────────────────────────── */}
        <div>
          <div
            style={{
              borderRadius: 22,
              overflow: "hidden",
              background: `linear-gradient(145deg, ${T.blush}, ${T.rose})`,
              aspectRatio: "3/4",
              marginBottom: 12,
            }}
          >
            {imgs[imgIdx] ? (
              <img
                src={imgs[imgIdx]}
                alt={product.name}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            ) : (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  height: "100%",
                  color: T.muted,
                }}
              >
                <Ico.Pkg s={70} />
              </div>
            )}
          </div>
          {imgs.length > 1 && (
            <div style={{ display: "flex", gap: 9, flexWrap: "wrap" }}>
              {imgs.map((im, i) => (
                <button
                  key={i}
                  onClick={() => setImgIdx(i)}
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 12,
                    overflow: "hidden",
                    border: `2.5px solid ${imgIdx === i ? T.p : T.brd}`,
                    cursor: "pointer",
                    background: T.blush,
                    padding: 0,
                    transition: "border-color 0.18s",
                  }}
                >
                  <img
                    src={im}
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── Info ─────────────────────────────────────────── */}
        <div>
          <div
            style={{
              fontSize: 10.5,
              color: T.g,
              fontWeight: 700,
              letterSpacing: 2.5,
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            {product.category}
          </div>
          <h1
            style={{
              fontFamily: "Playfair Display,serif",
              fontSize: mobile ? 24 : 30,
              color: T.dark,
              marginBottom: 12,
              lineHeight: 1.25,
            }}
          >
            {product.name}
          </h1>

          {/* Stars */}
          <div
            style={{
              display: "flex",
              gap: 3,
              marginBottom: 16,
              alignItems: "center",
            }}
          >
            {[1, 2, 3, 4, 5].map((i) => (
              <Ico.Star key={i} s={14} />
            ))}
            <span style={{ fontSize: 12.5, color: T.muted, marginLeft: 7 }}>
              Premium Quality
            </span>
          </div>

          {/* Price */}
          <div
            style={{
              marginBottom: 22,
              display: "flex",
              alignItems: "baseline",
              gap: 12,
            }}
          >
            <span
              style={{
                fontSize: 34,
                fontWeight: 800,
                color: T.p,
                fontFamily: "Jost,sans-serif",
              }}
            >
              {INR(product.price)}
            </span>
            {disc > 0 && (
              <>
                <span
                  style={{
                    fontSize: 17,
                    color: T.muted,
                    textDecoration: "line-through",
                  }}
                >
                  {INR(product.originalPrice)}
                </span>
                <span
                  style={{
                    fontSize: 13,
                    background: T.blush,
                    color: T.p,
                    padding: "2px 10px",
                    borderRadius: 50,
                    fontWeight: 700,
                  }}
                >
                  Save {disc}%
                </span>
              </>
            )}
          </div>

          {product.description && (
            <p
              style={{
                color: T.muted,
                lineHeight: 1.72,
                marginBottom: 24,
                fontSize: 14.5,
              }}
            >
              {product.description}
            </p>
          )}

          <div style={{ height: 1, background: T.brd, marginBottom: 24 }} />

          {/* Colours */}
          {product.colors?.length > 0 && (
            <div style={{ marginBottom: 22 }}>
              <div
                style={{
                  fontWeight: 700,
                  color: T.dark,
                  marginBottom: 12,
                  fontSize: 13.5,
                }}
              >
                Colour: <span style={{ color: T.p }}>{selColor}</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 9 }}>
                {product.colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelColor(c)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 7,
                      padding: "7px 14px",
                      borderRadius: 50,
                      border: `2px solid ${selColor === c ? T.p : T.brd}`,
                      background: selColor === c ? T.blush : "transparent",
                      cursor: "pointer",
                      fontFamily: "Jost,sans-serif",
                      fontWeight: selColor === c ? 700 : 400,
                      color: selColor === c ? T.p : T.mid,
                      fontSize: 13,
                      transition: "all 0.15s",
                    }}
                  >
                    <div
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        background: ch(c),
                        border: "1.5px solid rgba(0,0,0,0.12)",
                        flexShrink: 0,
                      }}
                    />
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Sizes */}
          {product.sizes?.length > 0 && (
            <div style={{ marginBottom: 22 }}>
              <div
                style={{
                  fontWeight: 700,
                  color: T.dark,
                  marginBottom: 12,
                  fontSize: 13.5,
                }}
              >
                Size: <span style={{ color: T.p }}>{selSize}</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 9 }}>
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelSize(s)}
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 13,
                      border: `2px solid ${selSize === s ? T.p : T.brd}`,
                      background: selSize === s ? T.p : "transparent",
                      color: selSize === s ? "#fff" : T.dark,
                      fontWeight: 700,
                      cursor: "pointer",
                      fontSize: 14,
                      fontFamily: "Jost,sans-serif",
                      transition: "all 0.15s",
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              marginBottom: 22,
            }}
          >
            <span style={{ fontWeight: 700, color: T.dark, fontSize: 13.5 }}>
              Quantity
            </span>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                border: `1.5px solid ${T.brd}`,
                borderRadius: 50,
                overflow: "hidden",
              }}
            >
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                style={{
                  padding: "9px 14px",
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  color: T.dark,
                  display: "flex",
                }}
              >
                <Ico.Minus s={15} />
              </button>
              <span
                style={{
                  padding: "0 16px",
                  fontWeight: 800,
                  fontSize: 16,
                  color: T.dark,
                  minWidth: 36,
                  textAlign: "center",
                }}
              >
                {qty}
              </span>
              <button
                onClick={() => setQty((q) => q + 1)}
                style={{
                  padding: "9px 14px",
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  color: T.dark,
                  display: "flex",
                }}
              >
                <Ico.Plus s={15} />
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAdd}
            className="btn-bounce"
            style={{
              width: "100%",
              padding: "16px",
              borderRadius: 50,
              border: "none",
              background: added
                ? `linear-gradient(135deg, ${T.ok}, #27AE60)`
                : `linear-gradient(135deg, ${T.pd}, ${T.p}, ${T.pl})`,
              color: "#fff",
              fontSize: 15.5,
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              boxShadow: `0 5px 18px ${T.p}55`,
              transition: "background 0.4s",
              fontFamily: "Jost,sans-serif",
              marginBottom: 12,
            }}
          >
            {added ? (
              <>
                <Ico.Check s={19} /> Added to Cart!
              </>
            ) : (
              <>
                <Ico.Cart s={19} /> Add to Cart — {INR(product.price * qty)}
              </>
            )}
          </button>

          {/* WhatsApp enquiry */}
          <button
            onClick={enquireWA}
            onMouseEnter={() => setHWA(true)}
            onMouseLeave={() => setHWA(false)}
            className="btn-bounce"
            style={{
              width: "100%",
              padding: "14px",
              borderRadius: 50,
              border: "2px solid #25D366",
              background: hWA ? "#25D366" : "transparent",
              color: hWA ? "#fff" : "#1A9E4A",
              fontSize: 15,
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              transition: "all 0.22s",
              fontFamily: "Jost,sans-serif",
            }}
          >
            <Ico.WA s={19} /> Enquire on WhatsApp
          </button>

          {/* Feature list */}
          <div
            style={{
              marginTop: 22,
              display: "flex",
              flexDirection: "column",
              gap: 9,
            }}
          >
            {[
              "Premium quality fabric & craftsmanship",
              "Available in custom stitching",
              "Nationwide delivery across India",
            ].map((ft, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  fontSize: 13,
                  color: T.muted,
                }}
              >
                <div
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: "50%",
                    background: T.blush,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Ico.Check s={11} />
                </div>
                {ft}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
