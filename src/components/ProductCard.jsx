import { useState, memo } from "react";
import { T, IMG_HEIGHTS, SIZE_CYCLE } from "../lib/constants";
import { ch } from "../lib/constants";
import { INR } from "../lib/utils";
import { useLazyImage } from "../lib/useLazyImage";
import { Ico } from "./Icons";

/**
 * Masonry product card — memoized + lazy image loading.
 */
function ProductCard({ product, onClick, onAdd, idx }) {
  const [liked, setLiked] = useState(false);

  const size = SIZE_CYCLE[idx % SIZE_CYCLE.length];
  const imgH = IMG_HEIGHTS[size];
  const disc =
    product.originalPrice > product.price
      ? Math.round((1 - product.price / product.originalPrice) * 100)
      : 0;

  const { ref, src, loaded, onLoad } = useLazyImage(product.images?.[0] || "");

  return (
    <div
      className="card-hover"
      onClick={() => onClick(product)}
      style={{
        background: T.card,
        borderRadius: 18,
        overflow: "hidden",
        boxShadow: "0 3px 14px rgba(30,13,20,0.09)",
        cursor: "pointer",
        breakInside: "avoid",
        marginBottom: 18,
        position: "relative",
      }}
    >
      {/* Image */}
      <div
        ref={ref}
        style={{
          height: imgH,
          background: T.white,
          overflow: "hidden",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {!loaded && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(90deg, ${T.blush} 25%, ${T.rose} 50%, ${T.blush} 75%)`,
              backgroundSize: "200% 100%",
              animation: "shimmer 1.4s infinite",
            }}
          />
        )}

        {src ? (
          <img
            src={src}
            alt={product.name}
            onLoad={onLoad}
            draggable={false}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              transition: "transform 0.4s ease, opacity 0.3s ease",
              opacity: loaded ? 1 : 0,
              userSelect: "none",
              pointerEvents: "none",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.04)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          />
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
              color: T.muted,
            }}
          >
            <Ico.Pkg s={48} />
            <span style={{ fontSize: 12, marginTop: 6, letterSpacing: 1 }}>
              No Image
            </span>
          </div>
        )}

        {product.trending && (
          <div
            style={{
              position: "absolute",
              top: 11,
              left: 11,
              background: `linear-gradient(135deg, ${T.g}, ${T.gs})`,
              color: "#fff",
              padding: "3px 11px",
              borderRadius: 50,
              fontSize: 10.5,
              fontWeight: 700,
              letterSpacing: 0.5,
              boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
            }}
          >
            🔥 TRENDING
          </div>
        )}

        {disc > 0 && (
          <div
            style={{
              position: "absolute",
              top: 11,
              right: 40,
              background: T.p,
              color: "#fff",
              padding: "3px 10px",
              borderRadius: 50,
              fontSize: 10.5,
              fontWeight: 700,
            }}
          >
            {disc}% OFF
          </div>
        )}

        <button
          onClick={(e) => {
            e.stopPropagation();
            setLiked(!liked);
          }}
          style={{
            position: "absolute",
            bottom: 10,
            right: 10,
            background: "rgba(255,255,255,0.9)",
            border: "none",
            borderRadius: "50%",
            width: 33,
            height: 33,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: liked ? T.p : T.muted,
            transition: "all 0.2s",
          }}
        >
          <Ico.Heart s={15} f={liked} />
        </button>
      </div>

      {/* Info */}
      <div style={{ padding: "13px 15px 15px" }}>
        <div
          style={{
            fontSize: 10.5,
            color: T.g,
            fontWeight: 700,
            letterSpacing: 2,
            textTransform: "uppercase",
            marginBottom: 4,
          }}
        >
          {product.category || "Fashion"}
        </div>
        <div
          style={{
            fontFamily: "Playfair Display,serif",
            fontWeight: 600,
            color: T.dark,
            fontSize: 15.5,
            marginBottom: 10,
            lineHeight: 1.3,
          }}
        >
          {product.name}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 6,
          }}
        >
          <div>
            <span style={{ fontWeight: 800, color: T.p, fontSize: 16.5 }}>
              {INR(product.price)}
            </span>
            {disc > 0 && (
              <span
                style={{
                  color: T.muted,
                  fontSize: 11.5,
                  textDecoration: "line-through",
                  marginLeft: 6,
                }}
              >
                {INR(product.originalPrice)}
              </span>
            )}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAdd(
                product,
                product.sizes?.[0] || "M",
                product.colors?.[0] || "Default",
              );
            }}
            className="btn-bounce"
            style={{
              background: `linear-gradient(135deg, ${T.p}, ${T.pl})`,
              color: "#fff",
              border: "none",
              borderRadius: "50%",
              width: 33,
              height: 33,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              boxShadow: `0 3px 10px ${T.p}50`,
            }}
          >
            <Ico.Plus s={16} />
          </button>
        </div>

        {product.colors?.length > 0 && (
          <div
            style={{ display: "flex", gap: 5, marginTop: 9, flexWrap: "wrap" }}
          >
            {product.colors.slice(0, 6).map((c, i) => (
              <div
                key={i}
                title={c}
                style={{
                  width: 13,
                  height: 13,
                  borderRadius: "50%",
                  background: ch(c),
                  border: "1.5px solid rgba(0,0,0,0.12)",
                  flexShrink: 0,
                }}
              />
            ))}
            {product.colors.length > 6 && (
              <span
                style={{ fontSize: 10, color: T.muted, alignSelf: "center" }}
              >
                +{product.colors.length - 6}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default memo(
  ProductCard,
  (prev, next) =>
    prev.product.id === next.product.id &&
    prev.product.price === next.product.price &&
    prev.idx === next.idx &&
    prev.onClick === next.onClick &&
    prev.onAdd === next.onAdd,
);
