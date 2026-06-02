import { useState } from "react";
import { T, SIZES, CATS } from "../lib/constants";
import { INR } from "../lib/utils";
import { Ico } from "./Icons";

const SORTS = [
  { v: "newest", l: "✦ Newest First" },
  { v: "oldest", l: "✦ Oldest First" },
  { v: "price-asc", l: "✦ Price: Low → High" },
  { v: "price-desc", l: "✦ Price: High → Low" },
  { v: "trending", l: "🔥 Trending" },
];

/**
 * Slide-down filter panel.
 * @param {{ filters, maxP, onChange, onClose }} props
 */
export default function FilterPanel({ filters, maxP, onChange, onClose }) {
  const [loc, setLoc] = useState(filters);

  const toggle = (s) =>
    setLoc((f) => ({
      ...f,
      sizes: f.sizes.includes(s)
        ? f.sizes.filter((x) => x !== s)
        : [...f.sizes, s],
    }));

  return (
    <div
      style={{
        background: T.white,
        borderRadius: 20,
        border: `1px solid ${T.brd}`,
        padding: "24px 26px",
        maxWidth: 920,
        margin: "14px auto 0",
        boxShadow: "0 10px 36px rgba(30,13,20,0.13)",
        animation: "fadeDown 0.25s ease",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 22,
        }}
      >
        <h3
          style={{
            fontFamily: "Playfair Display,serif",
            fontSize: 20,
            color: T.dark,
          }}
        >
          Refine Collection
        </h3>
        <button
          onClick={onClose}
          style={{
            background: T.blush,
            border: "none",
            borderRadius: 50,
            width: 34,
            height: 34,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: T.mid,
          }}
        >
          <Ico.X s={16} />
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 28,
        }}
      >
        {/* Sort */}
        <div>
          <div
            style={{
              fontSize: 10.5,
              fontWeight: 700,
              letterSpacing: 2,
              color: T.g,
              marginBottom: 12,
              textTransform: "uppercase",
            }}
          >
            Sort By
          </div>
          {SORTS.map((o) => (
            <button
              key={o.v}
              onClick={() => setLoc((f) => ({ ...f, sort: o.v }))}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                width: "100%",
                padding: "8px 10px",
                borderRadius: 10,
                border: "none",
                background: loc.sort === o.v ? T.blush : "transparent",
                color: loc.sort === o.v ? T.p : T.mid,
                fontWeight: loc.sort === o.v ? 700 : 400,
                cursor: "pointer",
                fontSize: 13.5,
                textAlign: "left",
                fontFamily: "Jost,sans-serif",
                marginBottom: 2,
              }}
            >
              {loc.sort === o.v && <Ico.Check s={13} />} {o.l}
            </button>
          ))}
        </div>

        {/* Size */}
        <div>
          <div
            style={{
              fontSize: 10.5,
              fontWeight: 700,
              letterSpacing: 2,
              color: T.g,
              marginBottom: 12,
              textTransform: "uppercase",
            }}
          >
            Size
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
            {SIZES.map((s) => (
              <button
                key={s}
                onClick={() => toggle(s)}
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 11,
                  border: `2px solid ${loc.sizes.includes(s) ? T.p : T.brd}`,
                  background: loc.sizes.includes(s) ? T.p : "transparent",
                  color: loc.sizes.includes(s) ? "#fff" : T.dark,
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

        {/* Price Range */}
        <div>
          <div
            style={{
              fontSize: 10.5,
              fontWeight: 700,
              letterSpacing: 2,
              color: T.g,
              marginBottom: 12,
              textTransform: "uppercase",
            }}
          >
            Price Range
          </div>
          <div
            style={{
              fontSize: 13,
              color: T.mid,
              marginBottom: 8,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>{INR(loc.pMin)}</span>
            <span>{INR(loc.pMax)}</span>
          </div>
          <input
            type="range"
            min={0}
            max={maxP}
            value={loc.pMin}
            onChange={(e) => setLoc((f) => ({ ...f, pMin: +e.target.value }))}
            style={{ width: "100%", marginBottom: 10 }}
          />
          <input
            type="range"
            min={0}
            max={maxP}
            value={loc.pMax}
            onChange={(e) => setLoc((f) => ({ ...f, pMax: +e.target.value }))}
            style={{ width: "100%" }}
          />
        </div>

        {/* Category */}
        <div>
          <div
            style={{
              fontSize: 10.5,
              fontWeight: 700,
              letterSpacing: 2,
              color: T.g,
              marginBottom: 12,
              textTransform: "uppercase",
            }}
          >
            Category
          </div>
          <div style={{ maxHeight: 190, overflowY: "auto", paddingRight: 4 }}>
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setLoc((f) => ({ ...f, cat: c }))}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  width: "100%",
                  padding: "7px 10px",
                  borderRadius: 9,
                  border: "none",
                  background: loc.cat === c ? T.blush : "transparent",
                  color: loc.cat === c ? T.p : T.mid,
                  fontWeight: loc.cat === c ? 700 : 400,
                  cursor: "pointer",
                  fontSize: 13.5,
                  textAlign: "left",
                  fontFamily: "Jost,sans-serif",
                  marginBottom: 1,
                }}
              >
                {loc.cat === c && <Ico.Check s={12} />}
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Footer buttons */}
      <div
        style={{
          display: "flex",
          gap: 10,
          marginTop: 22,
          justifyContent: "flex-end",
        }}
      >
        <button
          onClick={() =>
            setLoc({
              cat: "All",
              sort: "newest",
              sizes: [],
              pMin: 0,
              pMax: maxP,
            })
          }
          style={{
            padding: "10px 22px",
            borderRadius: 50,
            border: `1.5px solid ${T.brd}`,
            background: "transparent",
            color: T.muted,
            cursor: "pointer",
            fontSize: 14,
            fontFamily: "Jost,sans-serif",
            fontWeight: 500,
          }}
        >
          Reset
        </button>
        <button
          onClick={() => {
            onChange(loc);
            onClose();
          }}
          className="btn-bounce"
          style={{
            padding: "10px 30px",
            borderRadius: 50,
            border: "none",
            background: `linear-gradient(135deg, ${T.pd}, ${T.p})`,
            color: "#fff",
            fontSize: 14,
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "Jost,sans-serif",
            boxShadow: `0 4px 14px ${T.p}50`,
          }}
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
}
