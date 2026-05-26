"use client"

import { useState, useRef, useCallback, useMemo, useEffect } from "react";

// ── Types ──────────────────────────────────────────────────────────────────
interface Product {
  name: string;
  sales: string;
  stock: string;
  icon: React.ReactNode;
}

interface TooltipState {
  visible: boolean;
  left: number;
  top: number;
  month: string;
  revenue: string;
  order: string;
}

interface HoverState {
  visible: boolean;
  lineX: number;
  revDot: [number, number];
  ordDot: [number, number];
}

type Breakpoint = "mobile" | "tablet" | "desktop";

// ── Constants ──────────────────────────────────────────────────────────────
const MONTHS = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const REVENUE = [8000, 12000, 5800, 9000, 14000, 11000, 17000];
const ORDERS  = [5000,  7000, 8100, 6500, 10000,  8500, 13000];
const W = 700, H = 180, PAD = 10, MAX_VAL = 20000;

// ── Chart Helpers ──────────────────────────────────────────────────────────
const toX = (i: number) => PAD + (i / (MONTHS.length - 1)) * (W - PAD * 2);
const toY = (v: number) => H - (v / MAX_VAL) * H;

type Point = [number, number];

function smoothPath(pts: Point[]): string {
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const cpx = (pts[i][0] + pts[i + 1][0]) / 2;
    d += ` C ${cpx} ${pts[i][1]}, ${cpx} ${pts[i + 1][1]}, ${pts[i + 1][0]} ${pts[i + 1][1]}`;
  }
  return d;
}

function areaPath(pts: Point[]): string {
  return (
    smoothPath(pts) +
    ` L ${pts[pts.length - 1][0]} ${H} L ${pts[0][0]} ${H} Z`
  );
}

// ── Breakpoint Hook ────────────────────────────────────────────────────────
function useBreakpoint(): Breakpoint {
  const [bp, setBp] = useState<Breakpoint>("desktop");

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setBp(w < 480 ? "mobile" : w < 768 ? "tablet" : "desktop");
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return bp;
}

// ── Product Icons ──────────────────────────────────────────────────────────
const ShoeIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width={28} height={28}>
    <ellipse cx="24" cy="34" rx="18" ry="5" fill="#e2e8f0" />
    <path d="M8 30 C8 24 14 20 20 22 L28 18 C32 16 38 18 40 24 L40 30 Z" fill="#1e293b" />
    <path d="M8 30 L40 30 L40 32 C40 33 39 34 38 34 L10 34 C9 34 8 33 8 32 Z" fill="#334155" />
    <path d="M20 22 L22 28 M26 20 L27 27" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

const JacketIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width={28} height={28}>
    <path d="M16 10 L10 16 L10 38 L38 38 L38 16 L32 10 Z" fill="#374151" />
    <path d="M16 10 L24 14 L32 10" fill="#4b5563" />
    <path d="M24 14 L24 38" stroke="#6b7280" strokeWidth="1.5" />
    <path d="M10 16 L16 10" stroke="#9ca3af" strokeWidth="1" strokeLinecap="round" />
    <path d="M38 16 L32 10" stroke="#9ca3af" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

const ShirtIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width={28} height={28}>
    <path
      d="M14 10 L8 18 L14 20 L14 38 L34 38 L34 20 L40 18 L34 10 C32 14 28 16 24 16 C20 16 16 14 14 10Z"
      fill="#111827"
    />
    <path d="M8 18 L14 20" stroke="#374151" strokeWidth="1" />
    <path d="M40 18 L34 20" stroke="#374151" strokeWidth="1" />
  </svg>
);

// ── Data ───────────────────────────────────────────────────────────────────
const PRODUCTS: Product[] = [
  {
    name: "New Balance FuelCell Men's Running Shoes",
    sales: "12,429 Sales",
    stock: "132 stocks remaining",
    icon: <ShoeIcon />,
  },
  {
    name: "Jaket Utilitas (Denim)",
    sales: "11,021 Sales",
    stock: "92 stocks remaining",
    icon: <JacketIcon />,
  },
  {
    name: "605's Black Shirt Limited Edition",
    sales: "15,321 Sales",
    stock: "73 stocks remaining",
    icon: <ShirtIcon />,
  },
];

// ── Product Row ────────────────────────────────────────────────────────────
const ProductRow = ({
  product,
  isLast,
  bp,
}: {
  product: Product;
  isLast: boolean;
  bp: Breakpoint;
}) => {
  const [hovered, setHovered] = useState(false);
  const isMobile = bp === "mobile";

  return (
    <>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "44px 1fr" : "52px 1fr auto",
          gap: isMobile ? 10 : 12,
          alignItems: "center",
          padding: isMobile ? "8px 6px" : 10,
          borderRadius: 10,
          background: hovered ? "#f7f8fc" : "transparent",
          transition: "background 0.2s",
          cursor: "pointer",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Icon */}
        <div
          style={{
            width: isMobile ? 44 : 52,
            height: isMobile ? 44 : 52,
            borderRadius: 10,
            background: "#f7f8fc",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            flexShrink: 0,
          }}
        >
          {product.icon}
        </div>

        {/* Name + sales — on mobile the meta goes under here */}
        <div style={{ minWidth: 0 }}>
          <div
            style={{
              fontSize: isMobile ? 12 : 13,
              fontWeight: 600,
              color: "#0f1117",
              lineHeight: 1.3,
              marginBottom: 3,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: isMobile ? "normal" : "nowrap",
            }}
          >
            {product.name}
          </div>
          <div style={{ fontSize: 11, color: "#9ca3af" }}>{product.sales}</div>

          {/* On mobile: stock & badge inline under name */}
          {isMobile && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginTop: 5,
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 500,
                  color: "#10b981",
                  background: "#d1fae5",
                  padding: "2px 8px",
                  borderRadius: 20,
                  whiteSpace: "nowrap",
                }}
              >
                ● Available
              </span>
              <span style={{ fontSize: 10.5, color: "#9ca3af" }}>{product.stock}</span>
            </div>
          )}
        </div>

        {/* Tablet / Desktop: right-aligned meta column */}
        {!isMobile && (
          <div
            style={{
              textAlign: "right",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: 4,
            }}
          >
            <span
              style={{
                fontSize: 10.5,
                fontWeight: 500,
                color: "#10b981",
                background: "#d1fae5",
                padding: "2px 8px",
                borderRadius: 20,
                whiteSpace: "nowrap",
              }}
            >
              ● Available
            </span>
            <span style={{ fontSize: 11, color: "#9ca3af", whiteSpace: "nowrap" }}>
              {product.stock}
            </span>
          </div>
        )}
      </div>

      {!isLast && (
        <div style={{ height: 1, background: "#e8eaf0", margin: "0 10px" }} />
      )}
    </>
  );
};

// ── Main Component ─────────────────────────────────────────────────────────
export default function SalesDashboard() {
  const bp = useBreakpoint();
  const isMobile = bp === "mobile";
  const svgRef = useRef<SVGSVGElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false, left: 0, top: 0, month: "", revenue: "", order: "",
  });
  const [hover, setHover] = useState<HoverState>({
    visible: false, lineX: 0, revDot: [0, 0], ordDot: [0, 0],
  });

  const revPts = useMemo<Point[]>(() => REVENUE.map((v, i) => [toX(i), toY(v)]), []);
  const ordPts = useMemo<Point[]>(() => ORDERS.map((v, i) => [toX(i), toY(v)]), []);

  const getClosestIndex = useCallback(
    (clientX: number, rect: DOMRect) => {
      const mx = ((clientX - rect.left) / rect.width) * W;
      let closest = 0, minD = Infinity;
      revPts.forEach(([x], i) => {
        const d = Math.abs(mx - x);
        if (d < minD) { minD = d; closest = i; }
      });
      return closest;
    },
    [revPts]
  );

  const applyHover = useCallback(
    (closest: number, rect: DOMRect) => {
      const [rx, ry] = revPts[closest];
      const [ox, oy] = ordPts[closest];
      const pxX = (rx / W) * rect.width;
      const pxY = (ry / H) * rect.height;
      const bubbleW = 110;
      const left = Math.max(0, Math.min(pxX - bubbleW / 2, rect.width - bubbleW));

      setHover({ visible: true, lineX: rx, revDot: [rx, ry], ordDot: [ox, oy] });
      setTooltip({
        visible: true,
        left,
        top: pxY - 68,
        month: `${MONTHS[closest]} 2023`,
        revenue: `$${(REVENUE[closest] / 1000).toFixed(1)}K`,
        order: `$${(ORDERS[closest] / 1000).toFixed(1)}K`,
      });
    },
    [revPts, ordPts]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<SVGSVGElement>) => {
      const svg = svgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      applyHover(getClosestIndex(e.clientX, rect), rect);
    },
    [getClosestIndex, applyHover]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent<SVGSVGElement>) => {
      const svg = svgRef.current;
      if (!svg || !e.touches[0]) return;
      const rect = svg.getBoundingClientRect();
      applyHover(getClosestIndex(e.touches[0].clientX, rect), rect);
    },
    [getClosestIndex, applyHover]
  );

  const handleLeave = useCallback(() => {
    setHover(h => ({ ...h, visible: false }));
    setTooltip(t => ({ ...t, visible: false }));
  }, []);

  // ── Responsive values ────────────────────────────────────────────────────
  const chartH = isMobile ? 140 : 180;
  const pagePad = isMobile ? "16px 12px" : bp === "tablet" ? "20px 16px" : "24px 20px";
  const cardPad = isMobile ? 16 : 24;
  const titleSize = isMobile ? 13 : 15;

  return (
    <div>
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Syne:wght@700;800&display=swap"
        rel="stylesheet"
      />

      <div
        style={{
          fontFamily: "'DM Sans', sans-serif",
          background: "#f7f8fc",
          color: "#0f1117",
          minHeight: "100vh",
          padding: pagePad,
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: isMobile ? 14 : 20,
          }}
        >

          {/* ── Sales Over Time Card ── */}
          <div
            style={{
              background: "#ffffff",
              borderRadius: 16,
              padding: cardPad,
              boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
            }}
          >
            {/* Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: isMobile ? 12 : 20,
              }}
            >
              <h2
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: titleSize,
                  fontWeight: 700,
                  letterSpacing: "0.01em",
                  color: "#0f1117",
                  margin: 0,
                }}
              >
                Sales Overtime
              </h2>
              <button
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#9ca3af",
                  fontSize: 18,
                  lineHeight: 1,
                  padding: "2px 6px",
                  borderRadius: 6,
                  // Larger tap target on mobile
                  minWidth: isMobile ? 36 : "auto",
                  minHeight: isMobile ? 36 : "auto",
                }}
              >
                ···
              </button>
            </div>

            {/* Legend */}
            <div style={{ display: "flex", gap: 16, marginBottom: isMobile ? 10 : 16, flexWrap: "wrap" }}>
              {[
                { color: "#4f6ef7", label: "Revenue" },
                { color: "#94a3b8", label: "Order" },
              ].map(({ color, label }) => (
                <div
                  key={label}
                  style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#6b7280" }}
                >
                  <div
                    style={{ width: 8, height: 8, borderRadius: "50%", background: color, flexShrink: 0 }}
                  />
                  {label}
                </div>
              ))}
            </div>

            {/* Chart area */}
            <div style={{ position: "relative", paddingLeft: isMobile ? 30 : 36 }}>
              {/* Y-axis labels */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  position: "absolute",
                  left: 0,
                  top: 0,
                  height: chartH,
                  pointerEvents: "none",
                }}
              >
                {["$20K", "$15K", "$10K", "$5K", "$0"].map(l => (
                  <span key={l} style={{ fontSize: isMobile ? 9 : 10, color: "#9ca3af" }}>
                    {l}
                  </span>
                ))}
              </div>

              {/* SVG + tooltip wrapper */}
              <div ref={wrapperRef} style={{ position: "relative", width: "100%", height: chartH }}>
                <svg
                  ref={svgRef}
                  viewBox={`0 0 ${W} ${H}`}
                  preserveAspectRatio="none"
                  style={{ width: "100%", height: "100%", overflow: "visible", cursor: "crosshair", touchAction: "none" }}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleLeave}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleLeave}
                >
                  <defs>
                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4f6ef7" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#4f6ef7" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="ordGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#94a3b8" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {[0, 45, 90, 135, 180].map(y => (
                    <line
                      key={y} x1={0} y1={y} x2={W} y2={y}
                      stroke="#e8eaf0" strokeWidth={1} strokeDasharray="4 3"
                    />
                  ))}

                  <path d={areaPath(ordPts)} fill="url(#ordGrad)" opacity={0.12} />
                  <path d={areaPath(revPts)} fill="url(#revGrad)" opacity={0.12} />

                  <path
                    d={smoothPath(ordPts)} fill="none" stroke="#94a3b8"
                    strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"
                  />
                  <path
                    d={smoothPath(revPts)} fill="none" stroke="#4f6ef7"
                    strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"
                  />

                  {hover.visible && (
                    <>
                      <line
                        x1={hover.lineX} y1={0} x2={hover.lineX} y2={H}
                        stroke="#d1d5db" strokeWidth={1} strokeDasharray="4 3"
                      />
                      <circle
                        cx={hover.ordDot[0]} cy={hover.ordDot[1]} r={5}
                        fill="#94a3b8" stroke="white" strokeWidth={2}
                      />
                      <circle
                        cx={hover.revDot[0]} cy={hover.revDot[1]} r={5}
                        fill="#4f6ef7" stroke="white" strokeWidth={2}
                      />
                    </>
                  )}
                </svg>

                {/* Tooltip bubble */}
                {tooltip.visible && (
                  <div
                    style={{
                      background: "#0f1117",
                      borderRadius: 8,
                      padding: "8px 12px",
                      position: "absolute",
                      pointerEvents: "none",
                      fontSize: 11,
                      color: "white",
                      lineHeight: 1.6,
                      boxShadow: "0 4px 14px rgba(0,0,0,0.2)",
                      whiteSpace: "nowrap",
                      zIndex: 10,
                      left: tooltip.left,
                      top: Math.max(4, tooltip.top),
                    }}
                  >
                    <div style={{ color: "#aaa", fontSize: 10 }}>{tooltip.month}</div>
                    <div>
                      <span style={{ color: "#aaa", fontSize: 10 }}>Revenue </span>
                      <span style={{ fontWeight: 600 }}>{tooltip.revenue}</span>
                    </div>
                    <div>
                      <span style={{ color: "#aaa", fontSize: 10 }}>Order </span>
                      <span style={{ fontWeight: 600 }}>{tooltip.order}</span>
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        bottom: -5,
                        left: "50%",
                        transform: "translateX(-50%)",
                        borderLeft: "5px solid transparent",
                        borderRight: "5px solid transparent",
                        borderTop: "5px solid #0f1117",
                        width: 0,
                        height: 0,
                      }}
                    />
                  </div>
                )}
              </div>

              {/* X-axis labels */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: 8,
                }}
              >
                {MONTHS.map(m => (
                  <span key={m} style={{ fontSize: isMobile ? 9 : 11, color: "#9ca3af" }}>
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ── Top Selling Products Card ── */}
          <div
            style={{
              background: "#ffffff",
              borderRadius: 16,
              padding: cardPad,
              boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: isMobile ? 12 : 20,
                flexWrap: "wrap",
                gap: 8,
              }}
            >
              <h2
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: titleSize,
                  fontWeight: 700,
                  letterSpacing: "0.01em",
                  color: "#0f1117",
                  margin: 0,
                }}
              >
                Top Selling Product
              </h2>
              <a
                href="#"
                style={{
                  fontSize: 12,
                  color: "#4f6ef7",
                  fontWeight: 500,
                  cursor: "pointer",
                  textDecoration: "none",
                  padding: "4px 10px",
                  borderRadius: 20,
                  background: "#eef0fd",
                  // Larger tap target on mobile
                  ...(isMobile && { padding: "6px 12px" }),
                }}
              >
                See All Product
              </a>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: isMobile ? 10 : 14 }}>
              {PRODUCTS.map((p, i) => (
                <ProductRow
                  key={p.name}
                  product={p}
                  isLast={i === PRODUCTS.length - 1}
                  bp={bp}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}