import { T } from "../lib/constants";
import { INR, useMobile } from "../lib/utils";
import { ch } from "../lib/constants";
import { Ico } from "../components/Icons";

/**
 * Shopping cart page with order summary.
 * @param {{ cart, onQty, onRemove, onOrder, onBack }} props
 */
export default function CartPage({ cart, onQty, onRemove, onOrder, onBack }) {
  const mobile = useMobile();
  const total = cart.reduce((s, i) => s + i.product.price * i.qty, 0);
  const cnt = cart.reduce((s, i) => s + i.qty, 0);

  // Empty state
  if (!cart.length)
    return (
      <div
        style={{
          maxWidth: 540,
          margin: "0 auto",
          padding: "90px 20px",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 70, marginBottom: 16 }}>🛍️</div>
        <h2
          style={{
            fontFamily: "Playfair Display,serif",
            color: T.dark,
            fontSize: 28,
            marginBottom: 10,
          }}
        >
          Your cart is empty
        </h2>
        <p style={{ color: T.muted, marginBottom: 28, fontSize: 15 }}>
          Add some beautiful pieces to your collection
        </p>
        <button
          onClick={onBack}
          className="btn-bounce"
          style={{
            padding: "14px 36px",
            borderRadius: 50,
            border: "none",
            background: `linear-gradient(135deg,${T.pd},${T.p})`,
            color: "#fff",
            fontWeight: 700,
            fontSize: 15,
            cursor: "pointer",
            fontFamily: "Jost,sans-serif",
          }}
        >
          Browse Collection
        </button>
      </div>
    );

  return (
    <div
      style={{
        maxWidth: 940,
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
        <Ico.Arrow s={17} /> Continue Shopping
      </button>

      <h1
        style={{
          fontFamily: "Playfair Display,serif",
          fontSize: 28,
          color: T.dark,
          marginBottom: 26,
        }}
      >
        Shopping Cart
        <span
          style={{
            fontFamily: "Jost,sans-serif",
            fontSize: 16,
            color: T.muted,
            fontWeight: 400,
          }}
        >
          ({cnt} item{cnt !== 1 ? "s" : ""})
        </span>
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: mobile ? "1fr" : "1fr 320px",
          gap: 22,
          alignItems: "start",
        }}
      >
        {/* ── Cart items ──────────────────────────────────── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {cart.map((item) => (
            <div
              key={item.key}
              style={{
                background: T.white,
                borderRadius: 18,
                padding: "16px",
                display: "flex",
                gap: 16,
                border: `1px solid ${T.brd}`,
                boxShadow: "0 2px 10px rgba(30,13,20,0.06)",
                animation: "pop 0.25s ease",
              }}
            >
              {/* Thumbnail */}
              <div
                style={{
                  width: 88,
                  height: 108,
                  borderRadius: 13,
                  overflow: "hidden",
                  background: `linear-gradient(145deg,${T.blush},${T.rose})`,
                  flexShrink: 0,
                }}
              >
                {item.product.images?.[0] ? (
                  <img
                    src={item.product.images[0]}
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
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
                    <Ico.Pkg s={28} />
                  </div>
                )}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 10.5,
                    color: T.g,
                    marginBottom: 3,
                    fontWeight: 600,
                    letterSpacing: 1,
                  }}
                >
                  {item.product.category}
                </div>
                <div
                  style={{
                    fontFamily: "Playfair Display,serif",
                    fontWeight: 600,
                    color: T.dark,
                    fontSize: 15,
                    marginBottom: 8,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {item.product.name}
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: 7,
                    marginBottom: 10,
                    flexWrap: "wrap",
                  }}
                >
                  <span
                    style={{
                      fontSize: 11.5,
                      background: T.blush,
                      color: T.p,
                      padding: "2px 10px",
                      borderRadius: 50,
                      fontWeight: 700,
                    }}
                  >
                    Size: {item.size}
                  </span>
                  <span
                    style={{
                      fontSize: 11.5,
                      background: T.blush,
                      color: T.p,
                      padding: "2px 10px",
                      borderRadius: 50,
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    <div
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: ch(item.color),
                        border: "1px solid rgba(0,0,0,0.1)",
                      }}
                    />
                    {item.color}
                  </span>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  {/* Qty stepper */}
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
                      onClick={() => onQty(item.key, item.qty - 1)}
                      style={{
                        padding: "5px 11px",
                        border: "none",
                        background: "transparent",
                        cursor: "pointer",
                        display: "flex",
                        color: T.dark,
                      }}
                    >
                      <Ico.Minus s={13} />
                    </button>
                    <span
                      style={{
                        padding: "0 10px",
                        fontWeight: 800,
                        fontSize: 14,
                        color: T.dark,
                      }}
                    >
                      {item.qty}
                    </span>
                    <button
                      onClick={() => onQty(item.key, item.qty + 1)}
                      style={{
                        padding: "5px 11px",
                        border: "none",
                        background: "transparent",
                        cursor: "pointer",
                        display: "flex",
                        color: T.dark,
                      }}
                    >
                      <Ico.Plus s={13} />
                    </button>
                  </div>

                  <div
                    style={{ display: "flex", alignItems: "center", gap: 12 }}
                  >
                    <span style={{ fontWeight: 800, color: T.p, fontSize: 16 }}>
                      {INR(item.product.price * item.qty)}
                    </span>
                    <button
                      onClick={() => onRemove(item.key)}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: "#D04040",
                        display: "flex",
                      }}
                    >
                      <Ico.Trash s={17} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Order Summary ───────────────────────────────── */}
        <div
          style={{
            background: T.white,
            borderRadius: 20,
            padding: "26px",
            border: `1px solid ${T.brd}`,
            boxShadow: "0 5px 20px rgba(30,13,20,0.09)",
            position: mobile ? "static" : "sticky",
            top: 86,
          }}
        >
          <h2
            style={{
              fontFamily: "Playfair Display,serif",
              fontSize: 21,
              color: T.dark,
              marginBottom: 20,
            }}
          >
            Order Summary
          </h2>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
              marginBottom: 18,
            }}
          >
            {cart.map((item) => (
              <div
                key={item.key}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 13,
                  color: T.muted,
                }}
              >
                <span
                  style={{
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    maxWidth: "65%",
                  }}
                >
                  {item.product.name} × {item.qty}
                </span>
                <span style={{ fontWeight: 600, flexShrink: 0 }}>
                  {INR(item.product.price * item.qty)}
                </span>
              </div>
            ))}
          </div>

          <div style={{ height: 1, background: T.brd, marginBottom: 16 }} />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontWeight: 800,
              fontSize: 19,
              color: T.dark,
              marginBottom: 6,
            }}
          >
            <span>Total</span>
            <span style={{ color: T.p }}>{INR(total)}</span>
          </div>
          <p style={{ fontSize: 12, color: T.muted, marginBottom: 20 }}>
            Delivery charges to be confirmed on WhatsApp
          </p>

          <button
            onClick={onOrder}
            className="btn-bounce"
            style={{
              width: "100%",
              padding: "16px",
              borderRadius: 50,
              border: "none",
              background: "#25D366",
              color: "#fff",
              fontSize: 15.5,
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              boxShadow: "0 5px 18px rgba(37,211,102,0.35)",
              fontFamily: "Jost,sans-serif",
              marginBottom: 10,
            }}
          >
            <Ico.WA s={21} /> Place Order via WhatsApp
          </button>
          <p style={{ fontSize: 11.5, color: T.muted, textAlign: "center" }}>
            Your order details will be sent for confirmation
          </p>
        </div>
      </div>
    </div>
  );
}
