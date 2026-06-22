import React, { useState, useEffect } from "react";
import {
  Bell, ChevronLeft, ChevronRight, Ticket, Sparkles, Home, Droplet,
  RefreshCw, Settings, Check, Plus, Info, Calendar, Minus, Compass, Repeat, X,
  Lightbulb, Heart, PlayCircle, ShoppingBag, RotateCcw,
} from "lucide-react";

// ---- Affiliate purchase links live per-product in PRODUCT_CATALOG below
// (see `affiliateLink`), not as one global link — each product should
// point to its own real listing. Only NIVEA Body Lotion has a real one
// wired in right now. ----

// ---- Same premium dark "Glowlink" kit as before — but every number on
// screen is now an ESTIMATE derived from usage patterns, never a live
// sensor reading, because plain bottles can't report a real fill level. ----

const BRANDS = {
  dove: { name: "Dove", sub: "BODY WASH", grad: "linear-gradient(135deg, #0E2A4D 0%, #163C6B 55%, #0A1F38 100%)", ring: "#9FC6F2", ringTrack: "rgba(159,198,242,0.18)", foil: "#BFD9F7", glyph: "🕊" },
  loreal: { name: "L'Oréal Paris", sub: "REVITALIFT LOTION", grad: "linear-gradient(135deg, #3A0E14 0%, #5C141E 55%, #2A0A0F 100%)", ring: "#D7AE5C", ringTrack: "rgba(215,174,92,0.18)", foil: "#E8C77E", glyph: "✦" },
  palmolive: { name: "Palmolive", sub: "NATURALS SHOWER CREAM", grad: "linear-gradient(135deg, #122B14 0%, #1E4422 55%, #0D1F0F 100%)", ring: "#A9D17C", ringTrack: "rgba(169,209,124,0.18)", foil: "#C5E8A0", glyph: "❀" },
  nivea: { name: "NIVEA", sub: "SOFT MOISTURIZING CREAM", grad: "linear-gradient(135deg, #0A2154 0%, #133A86 55%, #081A40 100%)", ring: "#8FB4F0", ringTrack: "rgba(143,180,240,0.18)", foil: "#B7CEF5", glyph: "●" },
  brilliant: { name: "Brilliant Skin", sub: "GLOW SERUM", grad: "linear-gradient(135deg, #3A1F0E 0%, #6B4416 55%, #241204 100%)", ring: "#F0C97A", ringTrack: "rgba(240,201,122,0.18)", foil: "#FBE3A8", glyph: "☀" },
};
const BRAND_LIST = Object.keys(BRANDS);

// ---- Inspire content: fictional creators and tips for the mockup, kept
// generic/non-attributable rather than naming real influencers, since this
// is demo content rather than a verified brand partnership. ----
const CONTENT_CATALOG = {
  dove: {
    tip: "Apply body lotion right after showering, while skin is still damp — it locks in 10x more moisture than applying to dry skin.",
    creators: [
      { name: "Mira Chen", handle: "@mira.glows", followers: "482K", blurb: "Shares a weekly 'damp skin' routine using Dove's Deep Moisture line." },
      { name: "Jade Okafor", handle: "@jade.dailycare", followers: "210K", blurb: "Sensitive-skin tested reviews — currently rotating through Dove Body Wash." },
    ],
  },
  loreal: {
    tip: "Pat — don't rub — serum into skin. Rubbing pulls moisture across the surface instead of pressing it into the layers that need it.",
    creators: [
      { name: "Lena Faro", handle: "@lena.skinscience", followers: "615K", blurb: "Breaks down the hyaluronic acid layering method with Revitalift." },
      { name: "Theo Marsh", handle: "@theo.glowlab", followers: "188K", blurb: "Anti-aging routine series featuring L'Oréal Paris staples." },
    ],
  },
  palmolive: {
    tip: "Let body wash sit for 15–20 seconds before rinsing — most cleansing ingredients need a moment of contact time to actually work.",
    creators: [
      { name: "Priya Anand", handle: "@priya.softskin", followers: "143K", blurb: "Budget-friendly self-care routines built around Palmolive Naturals." },
    ],
  },
  nivea: {
    tip: "A pea-sized amount of cream goes further than you think — over-applying can leave a heavy residue instead of fast absorption.",
    creators: [
      { name: "Anya Petrov", handle: "@anya.dailyglow", followers: "327K", blurb: "Minimalist routines featuring NIVEA Soft Cream and Q10 Serum." },
      { name: "Dre Lawson", handle: "@dre.skinfirst", followers: "96K", blurb: "Men's grooming creator, NIVEA basics for beginners." },
    ],
  },
  brilliant: {
    tip: "Brightening serums work best layered under, not over, sunscreen — apply at night or seal with SPF if used in the morning.",
    creators: [
      { name: "Sofia Reyes", handle: "@sofia.brightlab", followers: "254K", blurb: "Vitamin C and glow-routine deep dives using Brilliant Skin Glow Serum." },
    ],
  },
};

// ---- Product catalog: what a user can browse and select per brand.
// This powers the "explore other products" / "switch my interest"
// feature — picking one of these either tracks it as a new bottle or
// replaces the product on an existing tracked bottle. ----
const SHOPEE_LINK = "https://s.shopee.ph/9fIhN01SRo";

const PRODUCT_CATALOG = {
  dove: [
    { name: "Deep Moisture Body Lotion", note: "Daily moisture for dry skin", sizes: ["200mL", "250mL", "400mL"], shape: "pump", affiliateLink: SHOPEE_LINK },
    { name: "Body Wash", note: "Gentle cleanse, 1/4 moisturizing cream", sizes: ["250mL", "400mL", "500mL"], shape: "pump", affiliateLink: SHOPEE_LINK },
    { name: "Shampoo & Conditioner", note: "Nourishing hair care duo", sizes: ["250mL", "400mL"], shape: "bottle", affiliateLink: SHOPEE_LINK },
  ],
  loreal: [
    { name: "Revitalift Lotion", note: "Hyaluronic acid, anti-aging", sizes: ["30mL", "50mL"], shape: "dropper", affiliateLink: SHOPEE_LINK },
    { name: "Elvive Shampoo", note: "Damage repair haircare", sizes: ["250mL", "400mL"], shape: "bottle", affiliateLink: SHOPEE_LINK },
    { name: "Hyaluronic Acid Serum", note: "Plumping daily serum", sizes: ["30mL"], shape: "dropper", affiliateLink: SHOPEE_LINK },
  ],
  palmolive: [
    { name: "Naturals Shower Cream", note: "Milk & honey, everyday cleanse", sizes: ["250mL", "400mL"], shape: "pump", affiliateLink: SHOPEE_LINK },
    { name: "Aroma Sensations Body Wash", note: "Relaxing scent ritual", sizes: ["400mL"], shape: "pump", affiliateLink: SHOPEE_LINK },
  ],
  nivea: [
    { name: "Soft Moisturizing Cream", note: "Jojoba oil, all-day hydration", sizes: ["100mL", "200mL"], shape: "jar", affiliateLink: SHOPEE_LINK },
    { name: "Q10 Power Serum", note: "Anti-wrinkle daily serum", sizes: ["30mL"], shape: "dropper", affiliateLink: SHOPEE_LINK },
    { name: "Body Lotion", note: "24h moisture, fast-absorbing", sizes: ["250mL", "400mL"], shape: "pump", affiliateLink: SHOPEE_LINK },
  ],
  brilliant: [
    { name: "Glow Serum", note: "Brightening vitamin C serum", sizes: ["30mL"], shape: "dropper", affiliateLink: SHOPEE_LINK },
    { name: "Whitening Body Lotion", note: "Even-tone daily lotion", sizes: ["200mL", "400mL"], shape: "pump", affiliateLink: SHOPEE_LINK },
    { name: "Brightening Facial Wash", note: "Gentle daily brightening cleanse", sizes: ["100mL"], shape: "tube", affiliateLink: SHOPEE_LINK },
  ],
};

function getAffiliateLink(brandKey, productName) {
  const list = PRODUCT_CATALOG[brandKey] || [];
  const match = list.find((p) => p.name === productName);
  return match?.affiliateLink || null;
}

// ---- Stylized product silhouettes (pump bottle, dropper, jar, tube,
// shampoo bottle) rendered as clean SVG shapes in the brand's own colors.
// Lets each product be recognized and selected at a glance, without
// reproducing any brand's actual packaging artwork or logo. ----
function ProductIcon({ shape, ring, foil, size = 56 }) {
  const w = size, h = size;
  const body = ring;
  const cap = foil;
  let inner;
  if (shape === "pump") {
    inner = (
      <g>
        <rect x={w * 0.36} y={h * 0.06} width={w * 0.28} height={h * 0.14} rx={3} fill={cap} />
        <rect x={w * 0.42} y={h * 0.02} width={w * 0.16} height={h * 0.08} rx={2} fill={cap} opacity={0.8} />
        <rect x={w * 0.22} y={h * 0.22} width={w * 0.56} height={h * 0.7} rx={10} fill={body} />
        <rect x={w * 0.22} y={h * 0.5} width={w * 0.56} height={h * 0.42} rx={10} fill="rgba(0,0,0,0.12)" />
      </g>
    );
  } else if (shape === "dropper") {
    inner = (
      <g>
        <rect x={w * 0.40} y={h * 0.04} width={w * 0.2} height={h * 0.18} rx={3} fill={cap} />
        <path d={`M ${w * 0.3} ${h * 0.22} L ${w * 0.7} ${h * 0.22} L ${w * 0.62} ${h * 0.9} Q ${w * 0.5} ${h * 0.98} ${w * 0.38} ${h * 0.9} Z`} fill={body} />
        <rect x={w * 0.32} y={h * 0.55} width={w * 0.36} height={h * 0.35} rx={6} fill="rgba(0,0,0,0.12)" />
      </g>
    );
  } else if (shape === "jar") {
    inner = (
      <g>
        <rect x={w * 0.22} y={h * 0.14} width={w * 0.56} height={h * 0.16} rx={6} fill={cap} />
        <rect x={w * 0.2} y={h * 0.3} width={w * 0.6} height={h * 0.6} rx={12} fill={body} />
        <rect x={w * 0.2} y={h * 0.62} width={w * 0.6} height={h * 0.28} rx={12} fill="rgba(0,0,0,0.12)" />
      </g>
    );
  } else if (shape === "tube") {
    inner = (
      <g>
        <path d={`M ${w * 0.42} ${h * 0.06} L ${w * 0.58} ${h * 0.06} L ${w * 0.62} ${h * 0.16} L ${w * 0.38} ${h * 0.16} Z`} fill={cap} />
        <path d={`M ${w * 0.3} ${h * 0.16} L ${w * 0.7} ${h * 0.16} L ${w * 0.66} ${h * 0.62} Q ${w * 0.5} ${h * 0.7} ${w * 0.34} ${h * 0.62} Z`} fill={body} />
        <path d={`M ${w * 0.32} ${h * 0.62} Q ${w * 0.5} ${h * 0.7} ${w * 0.68} ${h * 0.62} L ${w * 0.7} ${h * 0.9} Q ${w * 0.5} ${h * 0.98} ${w * 0.3} ${h * 0.9} Z`} fill={body} />
      </g>
    );
  } else {
    // generic shampoo/wash bottle
    inner = (
      <g>
        <rect x={w * 0.38} y={h * 0.04} width={w * 0.24} height={h * 0.12} rx={3} fill={cap} />
        <path d={`M ${w * 0.26} ${h * 0.18} L ${w * 0.74} ${h * 0.18} L ${w * 0.78} ${h * 0.9} Q ${w * 0.5} ${h * 0.98} ${w * 0.22} ${h * 0.9} Z`} fill={body} />
        <rect x={w * 0.24} y={h * 0.55} width={w * 0.52} height={h * 0.35} rx={8} fill="rgba(0,0,0,0.12)" />
      </g>
    );
  }
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ filter: `drop-shadow(0 4px 8px rgba(0,0,0,0.35))` }}>
      {inner}
    </svg>
  );
}

// totalDays = how long this size bottle usually lasts at the chosen
// frequency. daysUsed = days since pairing OR since the last manual
// check-in recalibrated it. Everything downstream is derived math,
// never a sensor value.
const INITIAL_BOTTLES = [
  { id: "b1", brand: "dove", productName: "Deep Moisture Body Lotion", sizeLabel: "250mL", frequency: "Daily", totalDays: 30, daysUsed: 4, lastCheckin: null, refillCount: 3, lastRefillDate: "Mar 15" },
  { id: "b2", brand: "loreal", productName: "Revitalift Lotion", sizeLabel: "30mL", frequency: "Daily, AM & PM", totalDays: 22, daysUsed: 16, lastCheckin: "Mar 28 · marked Half", refillCount: 1, lastRefillDate: "Feb 18" },
  { id: "b3", brand: "dove", productName: "Body Wash", sizeLabel: "400mL", frequency: "Daily", totalDays: 28, daysUsed: 24, lastCheckin: null, refillCount: 5, lastRefillDate: "Mar 02" },
  { id: "b4", brand: "nivea", productName: "Soft Moisturizing Cream", sizeLabel: "200mL", frequency: "2× daily", totalDays: 18, daysUsed: 17, lastCheckin: "Mar 31 · marked Almost empty", refillCount: 0, lastRefillDate: null },
];

function estimate(b) {
  const remainingDays = Math.max(0, b.totalDays - b.daysUsed);
  const pct = Math.max(0, Math.min(100, Math.round((remainingDays / b.totalDays) * 100)));
  return { remainingDays, pct };
}

// Builds a 14-point line from the linear depletion model (size ÷ usage
// rate). This is a projection, not a sensor reading — labeled
// "estimated" wherever it's shown, consistent with the rest of the app.
function buildTrend(b) {
  const points = [];
  for (let i = 13; i >= 0; i--) {
    const daysAgo = Math.max(0, b.daysUsed - i);
    const pct = Math.max(0, Math.min(100, Math.round((1 - daysAgo / b.totalDays) * 100)));
    points.push(pct);
  }
  return points;
}

function Sparkline({ data, color, w = 130, h = 46 }) {
  const max = Math.max(...data, 1), min = Math.min(...data, 0);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / (max - min || 1)) * (h - 6) - 3;
    return `${x},${y}`;
  }).join(" ");
  const areaPts = `0,${h} ${pts} ${w},${h}`;
  const gid = `spark-${color.replace("#", "")}`;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={areaPts} fill={`url(#${gid})`} />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

function Ring({ pct, color, track, size = 70, stroke = 7 }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={stroke} fill="none" strokeDasharray="2 5" />
      <circle
        cx={size / 2} cy={size / 2} r={r}
        stroke={color} strokeWidth={stroke} fill="none" strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={offset}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: "stroke-dashoffset 1000ms cubic-bezier(.4,0,.2,1)", filter: `drop-shadow(0 0 6px ${color}66)` }}
      />
    </svg>
  );
}

// ---- Home card: shows an ESTIMATED ring (dashed track = "not measured"
// visual cue) plus the usage assumption it's based on. ----
// ---- Simplified row for Home: just brand, product, percentage, and a
// short usage line — no ring graphic or detailed stats. The full card
// (ring + usage history + size + frequency) now lives only in My bottles. ----
function BottleRowSimple({ b, onOpen }) {
  const brand = BRANDS[b.brand];
  const { remainingDays, pct } = estimate(b);
  return (
    <button
      onClick={() => onOpen(b)}
      style={{
        width: "100%", textAlign: "left", cursor: "pointer", border: "1px solid rgba(255,255,255,0.08)",
        background: "#16120F", borderRadius: 16, padding: "13px 14px", marginBottom: 10, color: "#F3EEE3",
        display: "flex", alignItems: "center", gap: 12,
      }}
    >
      <div style={{
        width: 38, height: 38, borderRadius: 12, background: brand.grad, flexShrink: 0,
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
      }}>
        {brand.glyph}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13.5, fontWeight: 700, color: "#F3EEE3", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {brand.name} · {b.productName}
        </div>
        <div style={{ fontSize: 11, color: "#A89B82", marginTop: 2 }}>Based on usage · ~{remainingDays} {remainingDays === 1 ? "day" : "days"} left</div>
      </div>
      <div style={{ fontSize: 17, fontWeight: 800, color: brand.foil, flexShrink: 0 }}>{pct}%</div>
    </button>
  );
}

function BottleCard({ b, onOpen, detailed = true }) {
  const brand = BRANDS[b.brand];
  const { remainingDays, pct } = estimate(b);
  return (
    <button
      onClick={() => onOpen(b)}
      style={{
        width: "100%", textAlign: "left", cursor: "pointer", border: "1px solid rgba(255,255,255,0.08)",
        background: brand.grad, borderRadius: 18, padding: "16px 16px 14px", marginBottom: 14, color: "#F3EEE3",
        boxShadow: "0 10px 24px rgba(0,0,0,0.45)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 14 }}>
        <span style={{ fontSize: 13, color: brand.foil }}>{brand.glyph}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: 0.3, color: "#F8F4EA" }}>
            {brand.name} · {b.productName}
          </div>
        </div>
        {detailed && b.refillCount > 0 && (
          <span style={{
            display: "flex", alignItems: "center", gap: 4, flexShrink: 0,
            fontSize: 10, fontWeight: 800, color: brand.foil, background: "rgba(255,255,255,0.1)",
            padding: "4px 9px", borderRadius: 20, whiteSpace: "nowrap",
          }}>
            <RotateCcw size={10} /> {b.refillCount}× refilled
          </span>
        )}
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <div style={{ position: "relative", width: 70, height: 70, flexShrink: 0 }}>
          <Ring pct={pct} color={brand.ring} track={brand.ringTrack} />
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div style={{ fontSize: 16, fontWeight: 800, color: "#FAF6EC" }}>{pct}%</div>
            <div style={{ fontSize: 6.5, letterSpacing: 0.3, color: brand.foil, opacity: 0.8 }}>EST.</div>
          </div>
        </div>

        <div style={{ flex: 1, marginLeft: 14, minWidth: 0 }}>
          <Sparkline data={buildTrend(b)} color={brand.ring} />
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "flex-start", gap: 0 }}>
        {detailed && (
          <div style={{ width: 70, flexShrink: 0 }}>
            <span style={{ fontSize: 13, fontWeight: 800, color: brand.foil }}>
              {remainingDays} {remainingDays === 1 ? "DAY" : "DAYS"}
            </span>
            <div style={{ fontSize: 10.5, color: "#EFE9DB", opacity: 0.85, lineHeight: 1.3, marginTop: 1 }}>ESTIMATED USE REMAINING</div>
          </div>
        )}
        {detailed && (
          <div style={{ flex: 1, marginLeft: 14, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
              <span style={{
                fontSize: 10.5, fontWeight: 800, color: brand.foil, background: "rgba(255,255,255,0.12)",
                padding: "2px 8px", borderRadius: 20,
              }}>
                {b.sizeLabel}
              </span>
              <span style={{ fontSize: 11, color: "#EFE9DB" }}>{b.frequency}</span>
            </div>
          </div>
        )}
      </div>

      {!detailed && <div style={{ height: 2 }} />}

      {detailed && (b.lastCheckin || b.lastRefillDate) && (
        <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 2 }}>
          {b.lastCheckin && <div style={{ fontSize: 10.5, color: "#A89B82" }}>Last check-in: {b.lastCheckin}</div>}
          {b.lastRefillDate && <div style={{ fontSize: 10.5, color: "#A89B82" }}>Last refilled: {b.lastRefillDate}</div>}
        </div>
      )}
    </button>
  );
}

function CheckinOption({ label, fraction, onPick, color }) {
  return (
    <button
      onClick={() => onPick(fraction)}
      style={{
        flex: 1, padding: "12px 6px", borderRadius: 12, border: `1px solid ${color}55`,
        background: `${color}14`, color: "#F3EEE3", fontSize: 11.5, fontWeight: 700, cursor: "pointer",
      }}
    >
      {label}
    </button>
  );
}

// ---- Detail view: setup assumptions + manual check-in + reorder reminder.
// No live sensor row anymore — replaced with an explicit "How we estimate
// this" explainer plus the recalibration control. ----
function DetailView({ b, onBack, onCheckin, onAuto, auto, onExplore, onInspire, onRefill }) {
  const brand = BRANDS[b.brand];
  const { remainingDays, pct } = estimate(b);
  const [ordered, setOrdered] = useState(false);
  const low = pct <= 25;
  const reminderDate = new Date();
  reminderDate.setDate(reminderDate.getDate() + remainingDays);
  const reminderLabel = reminderDate.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  const affiliateLink = getAffiliateLink(b.brand, b.productName);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#0C0A09" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "16px 18px 6px" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: brand.foil, cursor: "pointer", display: "flex" }}>
          <ChevronLeft size={20} />
        </button>
        <span style={{ fontSize: 11.5, fontWeight: 800, letterSpacing: 1, color: brand.foil }}>
          {brand.glyph} {brand.name.toUpperCase()}
        </span>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "10px 18px 0" }}>
        <div style={{ fontSize: 19, fontWeight: 800, color: "#F8F4EA", marginBottom: 4 }}>{b.productName}</div>
        <div style={{ fontSize: 12, color: "#A89B82", marginBottom: 18 }}>{b.sizeLabel} · {b.frequency}</div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 18 }}>
          <div style={{ position: "relative", width: 140, height: 140 }}>
            <Ring pct={pct} color={brand.ring} track={brand.ringTrack} size={140} stroke={9} />
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <div style={{ fontSize: 30, fontWeight: 800, color: "#FAF6EC" }}>{pct}%</div>
              <div style={{ fontSize: 9.5, letterSpacing: 1, color: brand.foil, marginTop: 2 }}>ESTIMATED</div>
            </div>
          </div>
          <div style={{ fontSize: 12, color: "#A89B82", marginTop: 10 }}>~{remainingDays} {remainingDays === 1 ? "day" : "days"} left · based on your habits</div>
        </div>

        <div style={{
          display: "flex", gap: 10, background: "rgba(232,199,126,0.08)", border: "1px solid rgba(232,199,126,0.3)",
          borderRadius: 14, padding: "12px 14px", marginBottom: 20,
        }}>
          <Info size={15} color="#E8C77E" style={{ flexShrink: 0, marginTop: 1 }} />
          <div style={{ fontSize: 11.5, color: "#EFE9DB", lineHeight: 1.5 }}>
            No sensor is reading this bottle. We estimate it from the bottle size,
            how often you said you use it, and any check-ins you've given us.
          </div>
        </div>

        {low && affiliateLink && (
          <a
            href={affiliateLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => { setOrdered(true); onRefill(); }}
            style={{
              width: "100%", padding: "13px 0", borderRadius: 14, border: "none", textDecoration: "none",
              background: ordered ? "#1B1816" : `linear-gradient(135deg, ${brand.ring}, ${brand.foil})`,
              color: ordered ? "#8A8270" : "#1A1410", fontWeight: 800, fontSize: 12.5, letterSpacing: 0.6,
              textTransform: "uppercase", marginBottom: 8, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            }}
          >
            {ordered ? (<><Check size={14} /> Opened Shopee</>) : (<><ShoppingBag size={14} /> Order refill now</>)}
          </a>
        )}
        {low && affiliateLink && (
          <div style={{ fontSize: 10, color: "#A89B82", textAlign: "center", marginBottom: 22 }}>
            Opens Shopee in a new tab · affiliate link
          </div>
        )}
        {low && !affiliateLink && (
          <button
            onClick={() => { setOrdered(true); onRefill(); }}
            disabled={ordered}
            style={{
              width: "100%", padding: "13px 0", borderRadius: 14, border: "none",
              background: ordered ? "#1B1816" : `linear-gradient(135deg, ${brand.ring}, ${brand.foil})`,
              color: ordered ? "#8A8270" : "#1A1410", fontWeight: 800, fontSize: 12.5, letterSpacing: 0.6,
              textTransform: "uppercase", marginBottom: 22, cursor: ordered ? "default" : "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            }}
          >
            {ordered ? (<><Check size={14} /> Refill on the way</>) : "Order refill now"}
          </button>
        )}

        <div style={{
          display: "flex", alignItems: "center", gap: 12,
          background: "#16120F", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "13px 16px", marginBottom: 20,
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: 12, background: `${brand.ring}1A`,
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          }}>
            <RotateCcw size={16} color={brand.foil} />
          </div>
          <div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: "#F3EEE3" }}>
              {b.refillCount > 0 ? `Refilled ${b.refillCount} time${b.refillCount === 1 ? "" : "s"}` : "No refills yet"}
            </div>
            <div style={{ fontSize: 11, color: "#A89B82", marginTop: 1 }}>
              {b.lastRefillDate ? `Last refilled ${b.lastRefillDate}` : "Order your first refill when it's time"}
            </div>
          </div>
        </div>

        <div style={{ fontSize: 10.5, letterSpacing: 1.2, color: "#A89B82", fontWeight: 800, marginBottom: 10 }}>
          HOW FULL DOES IT LOOK?
        </div>
        <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
          <CheckinOption label="Empty" fraction={0} color={brand.ring} onPick={onCheckin} />
          <CheckinOption label="Quarter" fraction={0.25} color={brand.ring} onPick={onCheckin} />
          <CheckinOption label="Half" fraction={0.5} color={brand.ring} onPick={onCheckin} />
          <CheckinOption label="Full" fraction={1} color={brand.ring} onPick={onCheckin} />
        </div>
        <div style={{ fontSize: 11, color: "#A89B82", marginBottom: 22 }}>
          A quick check-in recalibrates the estimate — much more accurate than the math alone.
        </div>

        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          background: "#16120F", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "14px 16px", marginBottom: 16,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Calendar size={16} color={brand.foil} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#F3EEE3" }}>Reorder reminder</div>
              <div style={{ fontSize: 11, color: "#A89B82", marginTop: 1 }}>Estimated for {reminderLabel}</div>
            </div>
          </div>
        </div>

        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          background: "#16120F", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "14px 16px", marginBottom: 22,
        }}>
          <div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: "#F3EEE3" }}>Automatic refills</div>
            <div style={{ fontSize: 11, color: "#A89B82", marginTop: 2 }}>Order automatically near the estimated date</div>
          </div>
          <button
            onClick={onAuto}
            style={{ width: 44, height: 26, borderRadius: 13, border: "none", cursor: "pointer", background: auto ? brand.ring : "#3A3327", position: "relative", flexShrink: 0 }}
          >
            <div style={{ width: 20, height: 20, borderRadius: 10, background: "#FAF6EC", position: "absolute", top: 3, left: auto ? 21 : 3, transition: "left 180ms ease" }} />
          </button>
        </div>

        <button
          onClick={onExplore}
          style={{
            width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            padding: "13px 0", borderRadius: 14, border: `1px dashed ${brand.ring}66`,
            background: `${brand.ring}10`, color: brand.foil, fontSize: 12.5, fontWeight: 700,
            cursor: "pointer", marginBottom: 12,
          }}
        >
          <Repeat size={14} /> Explore other {brand.name} products
        </button>

        <button
          onClick={onInspire}
          style={{
            width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            padding: "13px 0", borderRadius: 14, border: "1px dashed rgba(255,255,255,0.18)",
            background: "rgba(255,255,255,0.04)", color: "#EFE9DB", fontSize: 12.5, fontWeight: 700,
            cursor: "pointer", marginBottom: 24,
          }}
        >
          <Lightbulb size={14} color={brand.foil} /> {brand.name} tips &amp; creators
        </button>
      </div>
    </div>
  );
}

function RewardRow({ title, sub }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 12,
      background: "#16120F", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14,
      padding: "13px 14px", marginBottom: 10,
    }}>
      <div style={{
        width: 34, height: 34, borderRadius: 10, background: "linear-gradient(135deg,#D7AE5C,#8C6B2E)",
        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
      }}>
        <Ticket size={16} color="#1A1410" />
      </div>
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#F3EEE3" }}>{title}</div>
        <div style={{ fontSize: 11, color: "#A89B82", marginTop: 2 }}>{sub}</div>
      </div>
    </div>
  );
}

function HomeView({ bottles, onOpen, onPairNew, onDiscover, onInspire }) {
  return (
    <div style={{ padding: "0 16px 8px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", position: "relative", padding: "14px 0 4px" }}>
        <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 21, color: "#E8C77E", letterSpacing: 0.4 }}>
          My Glowlink
        </div>
        <Bell size={18} color="#E8C77E" style={{ position: "absolute", right: 0 }} />
      </div>
      <div style={{ fontSize: 10.5, color: "#A89B82", textAlign: "center", marginBottom: 18 }}>
        Estimates from your usage, not bottle sensors
      </div>

      <button
        onClick={onDiscover}
        style={{
          width: "100%", display: "flex", alignItems: "center", gap: 12, textAlign: "left", cursor: "pointer",
          background: "linear-gradient(135deg, rgba(232,199,126,0.14), rgba(232,199,126,0.04))",
          border: "1px solid rgba(232,199,126,0.3)", borderRadius: 16, padding: "13px 14px", marginBottom: 10,
        }}
      >
        <div style={{ width: 36, height: 36, borderRadius: 12, background: "rgba(232,199,126,0.18)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Compass size={17} color="#E8C77E" />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#F3EEE3" }}>Discover products</div>
          <div style={{ fontSize: 10.5, color: "#A89B82", marginTop: 1 }}>Browse Dove, L'Oréal, Palmolive, NIVEA &amp; Brilliant Skin</div>
        </div>
        <ChevronRight size={16} color="#E8C77E" />
      </button>

      <button
        onClick={() => onInspire("all")}
        style={{
          width: "100%", display: "flex", alignItems: "center", gap: 12, textAlign: "left", cursor: "pointer",
          background: "linear-gradient(135deg, rgba(159,198,242,0.12), rgba(159,198,242,0.03))",
          border: "1px solid rgba(159,198,242,0.28)", borderRadius: 16, padding: "13px 14px", marginBottom: 20,
        }}
      >
        <div style={{ width: 36, height: 36, borderRadius: 12, background: "rgba(159,198,242,0.16)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Lightbulb size={17} color="#9FC6F2" />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#F3EEE3" }}>Beauty tips &amp; creators</div>
          <div style={{ fontSize: 10.5, color: "#A89B82", marginTop: 1 }}>Routines and content, by brand</div>
        </div>
        <ChevronRight size={16} color="#9FC6F2" />
      </button>

      <div style={{ fontSize: 11, letterSpacing: 1.4, color: "#A89B82", fontWeight: 800, marginBottom: 12 }}>
        MY SMART REFILLS
      </div>

      {bottles.map((b) => (
        <BottleCard key={b.id} b={b} onOpen={onOpen} detailed={false} />
      ))}

      <button
        onClick={onPairNew}
        style={{
          width: "100%", padding: "15px 0", borderRadius: 16, border: "1px dashed rgba(232,199,126,0.45)",
          background: "linear-gradient(135deg, rgba(232,199,126,0.08), rgba(232,199,126,0.02))",
          color: "#E8C77E", fontSize: 13.5, fontWeight: 700, marginTop: 6, marginBottom: 18,
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8, cursor: "pointer",
        }}
      >
        <Sparkles size={15} /> Track a new bottle
      </button>

      <div style={{ fontSize: 11, letterSpacing: 1.4, color: "#A89B82", fontWeight: 800, margin: "8px 0 12px" }}>
        REWARDS &amp; VOUCHERS
      </div>
      <RewardRow title="10% off next L'Oréal refill" sub="500 points away" />
      <RewardRow title="10% off next Dove refill" sub="500 points away" />
      <div style={{ height: 8 }} />
    </div>
  );
}

// ---- Setup flow: replaces "pairing with Bluetooth" with picking a brand,
// then telling the app the bottle size + how often it's used. That's the
// entire input the math needs — no hardware step exists. ----
const SIZE_OPTIONS = ["100mL", "200mL", "250mL", "400mL", "500mL"];
const FREQ_OPTIONS = [
  { label: "A few times a week", days: 45 },
  { label: "Daily", days: 30 },
  { label: "Daily, AM & PM", days: 18 },
  { label: "Multiple people, daily", days: 14 },
];

function SetupView({ onBack, onDone }) {
  const [step, setStep] = useState("brand"); // brand | details | done
  const [brandKey, setBrandKey] = useState(null);
  const [size, setSize] = useState(SIZE_OPTIONS[2]);
  const [freq, setFreq] = useState(FREQ_OPTIONS[1]);

  const brand = brandKey ? BRANDS[brandKey] : null;

  if (step === "brand") {
    return (
      <div style={{ height: "100%", background: "#0C0A09", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "16px 18px 4px" }}>
          <button onClick={onBack} style={{ background: "none", border: "none", color: "#E8C77E", cursor: "pointer", display: "flex" }}>
            <ChevronLeft size={20} />
          </button>
          <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: 0.8, color: "#E8C77E" }}>TRACK A NEW BOTTLE</span>
        </div>
        <div style={{ padding: "12px 18px 0" }}>
          <div style={{ fontSize: 18, fontWeight: 800, color: "#F8F4EA", marginBottom: 4 }}>Choose a brand</div>
          <div style={{ fontSize: 12, color: "#A89B82", marginBottom: 18 }}>
            Pick the brand on your bottle. No pairing needed — we just need a few quick details next.
          </div>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "0 18px" }}>
          {BRAND_LIST.map((key) => {
            const br = BRANDS[key];
            return (
              <button
                key={key}
                onClick={() => { setBrandKey(key); setStep("details"); }}
                style={{
                  width: "100%", display: "flex", alignItems: "center", gap: 14, textAlign: "left", cursor: "pointer",
                  background: br.grad, border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16,
                  padding: "14px 16px", marginBottom: 12, color: "#F3EEE3",
                }}
              >
                <div style={{
                  width: 42, height: 42, borderRadius: 21, background: "rgba(255,255,255,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, color: br.foil, flexShrink: 0,
                }}>
                  {br.glyph}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14.5, fontWeight: 700 }}>{br.name}</div>
                  <div style={{ fontSize: 10.5, letterSpacing: 0.6, color: br.foil, opacity: 0.8, marginTop: 2 }}>{br.sub}</div>
                </div>
                <ChevronRight size={16} color={br.foil} />
              </button>
            );
          })}
          <div style={{ height: 16 }} />
        </div>
      </div>
    );
  }

  if (step === "details" && brand) {
    return (
      <div style={{ height: "100%", background: "#0C0A09", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "16px 18px 4px" }}>
          <button onClick={() => setStep("brand")} style={{ background: "none", border: "none", color: brand.foil, cursor: "pointer", display: "flex" }}>
            <ChevronLeft size={20} />
          </button>
          <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: 0.8, color: brand.foil }}>
            {brand.glyph} {brand.name.toUpperCase()}
          </span>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "12px 18px 0" }}>
          <div style={{ fontSize: 18, fontWeight: 800, color: "#F8F4EA", marginBottom: 4 }}>A couple quick details</div>
          <div style={{ fontSize: 12, color: "#A89B82", marginBottom: 20 }}>
            This is all the math needs — no sensor, no Bluetooth pairing.
          </div>

          <div style={{ fontSize: 10.5, letterSpacing: 1.2, color: "#A89B82", fontWeight: 800, marginBottom: 10 }}>BOTTLE SIZE</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 22 }}>
            {SIZE_OPTIONS.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                style={{
                  padding: "9px 14px", borderRadius: 10, cursor: "pointer", fontSize: 12.5, fontWeight: 700,
                  border: `1px solid ${s === size ? brand.ring : "rgba(255,255,255,0.1)"}`,
                  background: s === size ? `${brand.ring}22` : "#16120F",
                  color: s === size ? brand.foil : "#A89B82",
                }}
              >
                {s}
              </button>
            ))}
          </div>

          <div style={{ fontSize: 10.5, letterSpacing: 1.2, color: "#A89B82", fontWeight: 800, marginBottom: 10 }}>HOW OFTEN DO YOU USE IT?</div>
          <div style={{ marginBottom: 28 }}>
            {FREQ_OPTIONS.map((f) => (
              <button
                key={f.label}
                onClick={() => setFreq(f)}
                style={{
                  width: "100%", textAlign: "left", display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "13px 16px", borderRadius: 12, cursor: "pointer", marginBottom: 8,
                  border: `1px solid ${f.label === freq.label ? brand.ring : "rgba(255,255,255,0.08)"}`,
                  background: f.label === freq.label ? `${brand.ring}18` : "#16120F",
                }}
              >
                <span style={{ fontSize: 13, color: "#F3EEE3", fontWeight: 600 }}>{f.label}</span>
                {f.label === freq.label && <Check size={15} color={brand.foil} />}
              </button>
            ))}
          </div>

          <button
            onClick={() => setStep("done")}
            style={{
              width: "100%", padding: "14px 0", borderRadius: 14, border: "none",
              background: `linear-gradient(135deg, ${brand.ring}, ${brand.foil})`, color: "#1A1410",
              fontWeight: 800, fontSize: 13, letterSpacing: 0.4, cursor: "pointer", marginBottom: 22,
            }}
          >
            Start tracking
          </button>
        </div>
      </div>
    );
  }

  if (step === "done" && brand) {
    return (
      <div style={{ height: "100%", background: "#0C0A09", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 30px" }}>
        <div style={{
          width: 70, height: 70, borderRadius: 35, background: `linear-gradient(135deg, ${brand.ring}, ${brand.foil})`,
          display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20,
        }}>
          <Check size={32} color="#1A1410" />
        </div>
        <div style={{ fontSize: 16, color: "#F3EEE3", fontWeight: 800, marginBottom: 6, textAlign: "center" }}>
          {brand.name} bottle added
        </div>
        <div style={{ fontSize: 12.5, color: "#A89B82", textAlign: "center", marginBottom: 26 }}>
          We'll estimate how much is left based on the {size} size and "{freq.label}" usage —
          and get smarter every time you check in.
        </div>
        <button
          onClick={() => onDone({ brandKey, size, freq })}
          style={{
            padding: "13px 28px", borderRadius: 14, border: "none",
            background: `linear-gradient(135deg, ${brand.ring}, ${brand.foil})`, color: "#1A1410",
            fontWeight: 800, fontSize: 13, letterSpacing: 0.4, cursor: "pointer",
          }}
        >
          Go to my Glowlink
        </button>
      </div>
    );
  }

  return null;
}

// ---- Discover / Browse: shows real products per brand (Dove, L'Oréal,
// Palmolive, NIVEA, Brilliant Skin...) that a user can select. Selecting
// one either tracks it as a brand-new bottle, or — if reached from a
// bottle's "Explore other products" button — swaps that bottle's product,
// modeling a consumer's changing interest in another product/brand. ----
function BrowseView({ bottles, switchTarget, onClearSwitch, onAddBottle, onSwitchBottle }) {
  const [filter, setFilter] = useState("all");
  const [picked, setPicked] = useState(null); // { brandKey, product }
  const [size, setSize] = useState(null);
  const [freq, setFreq] = useState(FREQ_OPTIONS[1]);

  const switching = bottles.find((b) => b.id === switchTarget) || null;

  function pickProduct(brandKey, product) {
    setPicked({ brandKey, product });
    setSize(product.sizes[0]);
    setFreq(FREQ_OPTIONS[1]);
  }

  // ---- Product configure step ----
  if (picked) {
    const brand = BRANDS[picked.brandKey];
    return (
      <div style={{ padding: "0 16px 8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "14px 0 4px" }}>
          <button onClick={() => setPicked(null)} style={{ background: "none", border: "none", color: brand.foil, cursor: "pointer", display: "flex" }}>
            <ChevronLeft size={20} />
          </button>
          <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: 0.8, color: brand.foil }}>
            {brand.glyph} {brand.name.toUpperCase()}
          </span>
        </div>

        <div style={{
          background: brand.grad, borderRadius: 18, height: 130, display: "flex", alignItems: "center", justifyContent: "center",
          marginTop: 8, marginBottom: 16, border: "1px solid rgba(255,255,255,0.08)",
        }}>
          <ProductIcon shape={picked.product.shape} ring={brand.ring} foil={brand.foil} size={92} />
        </div>

        <div style={{ fontSize: 18, fontWeight: 800, color: "#F8F4EA", margin: "0 0 2px" }}>{picked.product.name}</div>
        <div style={{ fontSize: 12, color: "#A89B82", marginBottom: 20 }}>{picked.product.note}</div>

        {switching && (
          <div style={{
            display: "flex", gap: 10, background: `${brand.ring}14`, border: `1px solid ${brand.ring}55`,
            borderRadius: 14, padding: "12px 14px", marginBottom: 20,
          }}>
            <Repeat size={15} color={brand.foil} style={{ flexShrink: 0, marginTop: 1 }} />
            <div style={{ fontSize: 11.5, color: "#EFE9DB", lineHeight: 1.5 }}>
              This will replace <strong>{BRANDS[switching.brand].name} · {switching.productName}</strong> in your tracking.
            </div>
          </div>
        )}

        <div style={{ fontSize: 10.5, letterSpacing: 1.2, color: "#A89B82", fontWeight: 800, marginBottom: 10 }}>SIZE</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 22 }}>
          {picked.product.sizes.map((s) => (
            <button
              key={s}
              onClick={() => setSize(s)}
              style={{
                padding: "9px 14px", borderRadius: 10, cursor: "pointer", fontSize: 12.5, fontWeight: 700,
                border: `1px solid ${s === size ? brand.ring : "rgba(255,255,255,0.1)"}`,
                background: s === size ? `${brand.ring}22` : "#16120F",
                color: s === size ? brand.foil : "#A89B82",
              }}
            >
              {s}
            </button>
          ))}
        </div>

        <div style={{ fontSize: 10.5, letterSpacing: 1.2, color: "#A89B82", fontWeight: 800, marginBottom: 10 }}>HOW OFTEN DO YOU USE IT?</div>
        <div style={{ marginBottom: 26 }}>
          {FREQ_OPTIONS.map((f) => (
            <button
              key={f.label}
              onClick={() => setFreq(f)}
              style={{
                width: "100%", textAlign: "left", display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "13px 16px", borderRadius: 12, cursor: "pointer", marginBottom: 8,
                border: `1px solid ${f.label === freq.label ? brand.ring : "rgba(255,255,255,0.08)"}`,
                background: f.label === freq.label ? `${brand.ring}18` : "#16120F",
              }}
            >
              <span style={{ fontSize: 13, color: "#F3EEE3", fontWeight: 600 }}>{f.label}</span>
              {f.label === freq.label && <Check size={15} color={brand.foil} />}
            </button>
          ))}
        </div>

        <button
          onClick={() => {
            if (switching) {
              onSwitchBottle(switching.id, picked.brandKey, picked.product.name, size, freq);
            } else {
              onAddBottle(picked.brandKey, picked.product.name, size, freq);
            }
          }}
          style={{
            width: "100%", padding: "14px 0", borderRadius: 14, border: "none",
            background: `linear-gradient(135deg, ${brand.ring}, ${brand.foil})`, color: "#1A1410",
            fontWeight: 800, fontSize: 13, letterSpacing: 0.4, cursor: "pointer", marginBottom: 10,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          }}
        >
          {switching ? (<><Repeat size={15} /> Switch to this product</>) : (<><Plus size={15} /> Track this product</>)}
        </button>

        {picked.product.affiliateLink ? (
          <a
            href={picked.product.affiliateLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              width: "100%", padding: "13px 0", borderRadius: 14, textDecoration: "none",
              border: `1px solid ${brand.ring}66`, background: `${brand.ring}14`, color: brand.foil,
              fontWeight: 800, fontSize: 12.5, letterSpacing: 0.4, cursor: "pointer", marginBottom: 8,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            }}
          >
            <ShoppingBag size={15} /> Buy {size} on Shopee
          </a>
        ) : (
          <button
            disabled
            style={{
              width: "100%", padding: "13px 0", borderRadius: 14, cursor: "not-allowed",
              border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", color: "#5C5448",
              fontWeight: 800, fontSize: 12.5, letterSpacing: 0.4, marginBottom: 8,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            }}
          >
            <ShoppingBag size={15} /> Buy {size} on Shopee
          </button>
        )}
        <div style={{ fontSize: 10, color: "#A89B82", textAlign: "center", marginBottom: 24 }}>
          {picked.product.affiliateLink ? "Opens Shopee in a new tab · affiliate link" : "Affiliate link not added yet"}
        </div>
      </div>
    );
  }

  // ---- Product grid step ----
  const brandsToShow = filter === "all" ? BRAND_LIST : [filter];
  return (
    <div style={{ padding: "0 16px 8px" }}>
      <div style={{ padding: "14px 0 4px" }}>
        <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 19, color: "#E8C77E" }}>Discover</div>
        <div style={{ fontSize: 11.5, color: "#A89B82", marginTop: 4 }}>
          Browse products across Dove, L'Oréal, Palmolive, NIVEA &amp; Brilliant Skin
        </div>
      </div>

      {switching && (
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10,
          background: "rgba(232,199,126,0.1)", border: "1px solid rgba(232,199,126,0.35)",
          borderRadius: 14, padding: "12px 14px", margin: "16px 0 4px",
        }}>
          <div style={{ fontSize: 11.5, color: "#EFE9DB", lineHeight: 1.5 }}>
            Picking a product here will switch what you're tracking for{" "}
            <strong>{BRANDS[switching.brand].name} · {switching.productName}</strong>.
          </div>
          <button onClick={onClearSwitch} style={{ background: "none", border: "none", color: "#A89B82", cursor: "pointer", flexShrink: 0, display: "flex" }}>
            <X size={16} />
          </button>
        </div>
      )}

      <div style={{ display: "flex", gap: 8, overflowX: "auto", padding: "16px 0 18px" }}>
        <button
          onClick={() => setFilter("all")}
          style={{
            padding: "8px 14px", borderRadius: 20, fontSize: 11.5, fontWeight: 700, whiteSpace: "nowrap", cursor: "pointer",
            border: `1px solid ${filter === "all" ? "#E8C77E" : "rgba(255,255,255,0.12)"}`,
            background: filter === "all" ? "rgba(232,199,126,0.16)" : "#16120F",
            color: filter === "all" ? "#E8C77E" : "#A89B82",
          }}
        >
          All brands
        </button>
        {BRAND_LIST.map((key) => {
          const br = BRANDS[key];
          const active = filter === key;
          return (
            <button
              key={key}
              onClick={() => setFilter(key)}
              style={{
                padding: "8px 14px", borderRadius: 20, fontSize: 11.5, fontWeight: 700, whiteSpace: "nowrap", cursor: "pointer",
                border: `1px solid ${active ? br.ring : "rgba(255,255,255,0.12)"}`,
                background: active ? `${br.ring}22` : "#16120F",
                color: active ? br.foil : "#A89B82",
              }}
            >
              {br.glyph} {br.name}
            </button>
          );
        })}
      </div>

      {brandsToShow.map((brandKey) => {
        const brand = BRANDS[brandKey];
        return (
          <div key={brandKey} style={{ marginBottom: 22 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
              <span style={{ fontSize: 13, color: brand.foil }}>{brand.glyph}</span>
              <span style={{ fontSize: 11, letterSpacing: 1, color: "#A89B82", fontWeight: 800 }}>{brand.name.toUpperCase()}</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {PRODUCT_CATALOG[brandKey].map((p) => (
                <button
                  key={p.name}
                  onClick={() => pickProduct(brandKey, p)}
                  style={{
                    textAlign: "left", cursor: "pointer", border: "1px solid rgba(255,255,255,0.08)",
                    background: "#16120F", borderRadius: 18, padding: "0", color: "#F3EEE3",
                    display: "flex", flexDirection: "column", overflow: "hidden",
                  }}
                >
                  <div style={{
                    background: brand.grad, height: 92, display: "flex", alignItems: "center", justifyContent: "center",
                    position: "relative",
                  }}>
                    <ProductIcon shape={p.shape} ring={brand.ring} foil={brand.foil} size={58} />
                    <div style={{
                      position: "absolute", top: 8, right: 8, fontSize: 9, fontWeight: 800, letterSpacing: 0.3,
                      color: brand.foil, background: "rgba(0,0,0,0.35)", padding: "2px 7px", borderRadius: 20,
                    }}>
                      {brand.glyph} {brand.name.split(" ")[0]}
                    </div>
                  </div>
                  <div style={{ padding: "10px 12px 12px", display: "flex", flexDirection: "column", gap: 5 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 700, lineHeight: 1.3 }}>{p.name}</div>
                    <div style={{ fontSize: 10, color: "#A89B82", lineHeight: 1.4 }}>{p.note}</div>
                    {p.affiliateLink && (
                      <span style={{
                        display: "inline-flex", alignItems: "center", gap: 4, width: "fit-content",
                        fontSize: 9, fontWeight: 800, color: brand.foil, background: `${brand.ring}1A`,
                        border: `1px solid ${brand.ring}44`, padding: "2px 7px", borderRadius: 20,
                      }}>
                        <ShoppingBag size={9} /> Buy now
                      </span>
                    )}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 4 }}>
                      <span style={{ fontSize: 9.5, color: "#A89B82" }}>{p.sizes.join(" · ")}</span>
                      <span style={{
                        display: "flex", alignItems: "center", justifyContent: "center", width: 22, height: 22,
                        borderRadius: 11, background: `${brand.ring}22`,
                      }}>
                        <Plus size={12} color={brand.foil} />
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );
      })}
      <div style={{ height: 8 }} />
    </div>
  );
}

// ---- Inspire: beauty tips and content creators, filterable by brand.
// Reached from Home or from a bottle's detail screen, so a user exploring
// Dove (for example) can jump straight to Dove-specific tips and creators. ----
function CreatorCard({ creator, brand }) {
  return (
    <div style={{
      display: "flex", alignItems: "flex-start", gap: 12,
      background: "#16120F", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "14px 14px", marginBottom: 10,
    }}>
      <div style={{
        width: 42, height: 42, borderRadius: 21, background: brand.grad, flexShrink: 0,
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 800, color: brand.foil,
        border: `1px solid ${brand.ring}55`,
      }}>
        {creator.name.charAt(0)}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: "#F3EEE3" }}>{creator.name}</div>
          <span style={{
            fontSize: 9.5, fontWeight: 700, color: "#A89B82", display: "flex", alignItems: "center", gap: 3, flexShrink: 0,
          }}>
            <Heart size={10} /> {creator.followers}
          </span>
        </div>
        <div style={{ fontSize: 11, color: brand.foil, marginBottom: 4 }}>{creator.handle}</div>
        <div style={{ fontSize: 11.5, color: "#A89B82", lineHeight: 1.5 }}>{creator.blurb}</div>
        <button style={{
          marginTop: 8, display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", borderRadius: 20,
          border: `1px solid ${brand.ring}55`, background: `${brand.ring}14`, color: brand.foil,
          fontSize: 10.5, fontWeight: 700, cursor: "pointer",
        }}>
          <PlayCircle size={12} /> View content
        </button>
      </div>
    </div>
  );
}

function InspireView({ onBack, filter: initialFilter }) {
  const [filter, setFilter] = useState(initialFilter || "all");
  const brandsToShow = filter === "all" ? BRAND_LIST : [filter];

  return (
    <div style={{ height: "100%", background: "#0C0A09", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "16px 18px 4px" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: "#E8C77E", cursor: "pointer", display: "flex" }}>
          <ChevronLeft size={20} />
        </button>
        <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: 0.8, color: "#E8C77E" }}>BEAUTY TIPS &amp; CREATORS</span>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "10px 18px 24px" }}>
        <div style={{ fontSize: 18, fontWeight: 800, color: "#F8F4EA", marginBottom: 4 }}>Inspiration, by brand</div>
        <div style={{ fontSize: 12, color: "#A89B82", marginBottom: 16 }}>
          Tips and creators for the brands you track. Content shown here is illustrative.
        </div>

        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 18 }}>
          <button
            onClick={() => setFilter("all")}
            style={{
              padding: "8px 14px", borderRadius: 20, fontSize: 11.5, fontWeight: 700, whiteSpace: "nowrap", cursor: "pointer",
              border: `1px solid ${filter === "all" ? "#E8C77E" : "rgba(255,255,255,0.12)"}`,
              background: filter === "all" ? "rgba(232,199,126,0.16)" : "#16120F",
              color: filter === "all" ? "#E8C77E" : "#A89B82",
            }}
          >
            All brands
          </button>
          {BRAND_LIST.map((key) => {
            const br = BRANDS[key];
            const active = filter === key;
            return (
              <button
                key={key}
                onClick={() => setFilter(key)}
                style={{
                  padding: "8px 14px", borderRadius: 20, fontSize: 11.5, fontWeight: 700, whiteSpace: "nowrap", cursor: "pointer",
                  border: `1px solid ${active ? br.ring : "rgba(255,255,255,0.12)"}`,
                  background: active ? `${br.ring}22` : "#16120F",
                  color: active ? br.foil : "#A89B82",
                }}
              >
                {br.glyph} {br.name}
              </button>
            );
          })}
        </div>

        {brandsToShow.map((brandKey) => {
          const brand = BRANDS[brandKey];
          const content = CONTENT_CATALOG[brandKey];
          return (
            <div key={brandKey} style={{ marginBottom: 26 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
                <span style={{ fontSize: 13, color: brand.foil }}>{brand.glyph}</span>
                <span style={{ fontSize: 11, letterSpacing: 1, color: "#A89B82", fontWeight: 800 }}>{brand.name.toUpperCase()}</span>
              </div>

              <div style={{
                display: "flex", gap: 10, background: brand.grad, border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 16, padding: "14px 16px", marginBottom: 14, color: "#F3EEE3",
              }}>
                <Lightbulb size={16} color={brand.foil} style={{ flexShrink: 0, marginTop: 1 }} />
                <div>
                  <div style={{ fontSize: 9.5, letterSpacing: 1, color: brand.foil, fontWeight: 800, marginBottom: 4 }}>TIP OF THE WEEK</div>
                  <div style={{ fontSize: 12, lineHeight: 1.55 }}>{content.tip}</div>
                </div>
              </div>

              <div style={{ fontSize: 10, letterSpacing: 1, color: "#A89B82", fontWeight: 800, marginBottom: 8 }}>FEATURED CREATORS</div>
              {content.creators.map((c) => (
                <CreatorCard key={c.handle} creator={c} brand={brand} />
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function BottlesView({ bottles, onOpen }) {
  const grouped = {};
  bottles.forEach((b) => {
    grouped[b.brand] = grouped[b.brand] || [];
    grouped[b.brand].push(b);
  });
  const totalRefills = bottles.reduce((sum, b) => sum + (b.refillCount || 0), 0);
  return (
    <div style={{ padding: "0 16px 8px" }}>
      <div style={{ padding: "14px 0 4px" }}>
        <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 19, color: "#E8C77E" }}>My bottles</div>
        <div style={{ fontSize: 11.5, color: "#A89B82", marginTop: 4 }}>
          {bottles.length} tracked across {Object.keys(grouped).length} brands
        </div>
        <div style={{
          display: "flex", alignItems: "center", gap: 8, marginTop: 14,
          background: "rgba(232,199,126,0.08)", border: "1px solid rgba(232,199,126,0.25)",
          borderRadius: 14, padding: "11px 14px",
        }}>
          <RotateCcw size={14} color="#E8C77E" />
          <span style={{ fontSize: 12, color: "#EFE9DB" }}>
            <strong style={{ color: "#E8C77E" }}>{totalRefills}</strong> total refills tracked across all bottles
          </span>
        </div>
      </div>
      {Object.entries(grouped).map(([brandKey, list]) => {
        const brand = BRANDS[brandKey];
        return (
          <div key={brandKey} style={{ marginTop: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
              <span style={{ fontSize: 13, color: brand.foil }}>{brand.glyph}</span>
              <span style={{ fontSize: 11, letterSpacing: 1, color: "#A89B82", fontWeight: 800 }}>{brand.name.toUpperCase()}</span>
            </div>
            {list.map((b) => <BottleCard key={b.id} b={b} onOpen={onOpen} />)}
          </div>
        );
      })}
      <div style={{ height: 8 }} />
    </div>
  );
}

function RefillsView({ bottles, autoMap, onToggleAuto, onRefill }) {
  const withEst = bottles.map((b) => ({ b, ...estimate(b) }));
  const low = withEst.filter((x) => x.pct <= 25);
  return (
    <div style={{ padding: "0 16px 8px" }}>
      <div style={{ padding: "14px 0 4px" }}>
        <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 19, color: "#E8C77E" }}>Refills</div>
        <div style={{ fontSize: 11.5, color: "#A89B82", marginTop: 4 }}>
          {low.length > 0 ? `${low.length} estimated low` : "Nothing estimated low right now"}
        </div>
      </div>

      <div style={{ fontSize: 10.5, letterSpacing: 1.2, color: "#A89B82", fontWeight: 800, margin: "18px 0 10px" }}>LIKELY NEEDS A REFILL SOON</div>
      {low.length === 0 && <div style={{ fontSize: 12.5, color: "#A89B82", marginBottom: 10 }}>Check back later — nothing's close yet.</div>}
      {low.map(({ b, remainingDays }) => {
        const brand = BRANDS[b.brand];
        const link = getAffiliateLink(b.brand, b.productName);
        return (
          <div key={b.id} style={{
            display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12,
            background: brand.grad, border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16,
            padding: "13px 16px", marginBottom: 12, color: "#F3EEE3",
          }}>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 700 }}>{brand.name}</div>
              <div style={{ fontSize: 11, color: brand.foil, opacity: 0.85, marginTop: 2 }}>~{remainingDays} days left (estimated)</div>
              {b.refillCount > 0 && (
                <div style={{ fontSize: 10, color: brand.foil, opacity: 0.7, marginTop: 1 }}>Refilled {b.refillCount}× before</div>
              )}
            </div>
            {link ? (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onRefill(b.id)}
                style={{
                  padding: "9px 14px", borderRadius: 10, border: "none", textDecoration: "none",
                  background: `linear-gradient(135deg, ${brand.ring}, ${brand.foil})`,
                  color: "#1A1410", fontWeight: 800, fontSize: 11.5, cursor: "pointer", letterSpacing: 0.3,
                }}
              >
                ORDER
              </a>
            ) : (
              <button
                onClick={() => onRefill(b.id)}
                style={{
                  padding: "9px 14px", borderRadius: 10, border: "none",
                  background: `linear-gradient(135deg, ${brand.ring}, ${brand.foil})`,
                  color: "#1A1410", fontWeight: 800, fontSize: 11.5, cursor: "pointer", letterSpacing: 0.3,
                }}
              >
                ORDER
              </button>
            )}
          </div>
        );
      })}

      <div style={{ fontSize: 10.5, letterSpacing: 1.2, color: "#A89B82", fontWeight: 800, margin: "22px 0 10px" }}>AUTOMATIC REFILLS</div>
      {bottles.map((b) => {
        const brand = BRANDS[b.brand];
        const auto = autoMap[b.id];
        return (
          <div key={b.id} style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            background: "#16120F", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "13px 16px", marginBottom: 10,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 13, color: brand.foil }}>{brand.glyph}</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#F3EEE3" }}>{brand.name}</div>
                <div style={{ fontSize: 10.5, color: "#A89B82", marginTop: 1 }}>{b.productName}</div>
              </div>
            </div>
            <button
              onClick={() => onToggleAuto(b.id)}
              style={{ width: 40, height: 24, borderRadius: 12, border: "none", cursor: "pointer", background: auto ? brand.ring : "#3A3327", position: "relative", flexShrink: 0 }}
            >
              <div style={{ width: 18, height: 18, borderRadius: 9, background: "#FAF6EC", position: "absolute", top: 3, left: auto ? 19 : 3, transition: "left 180ms ease" }} />
            </button>
          </div>
        );
      })}
      <div style={{ height: 8 }} />
    </div>
  );
}

function SettingsRow({ label, value, onClick, chevron }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", textAlign: "left",
        background: "#16120F", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "14px 16px", marginBottom: 10,
        cursor: onClick ? "pointer" : "default",
      }}
    >
      <span style={{ fontSize: 13.5, color: "#F3EEE3", fontWeight: 600 }}>{label}</span>
      <span style={{ fontSize: 12, color: "#A89B82", display: "flex", alignItems: "center", gap: 6 }}>
        {value}
        {chevron && <ChevronRight size={14} color="#A89B82" />}
      </span>
    </button>
  );
}

function SettingsView({ onHowItWorks }) {
  return (
    <div style={{ padding: "0 16px 8px" }}>
      <div style={{ padding: "14px 0 18px" }}>
        <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 19, color: "#E8C77E" }}>Settings</div>
      </div>

      <div style={{ fontSize: 10.5, letterSpacing: 1.2, color: "#A89B82", fontWeight: 800, marginBottom: 10 }}>ACCOUNT</div>
      <SettingsRow label="Name" value="Riley Quinn" />
      <SettingsRow label="Email" value="riley@email.com" />
      <SettingsRow label="Loyalty points" value="1,240 pts" />

      <div style={{ fontSize: 10.5, letterSpacing: 1.2, color: "#A89B82", fontWeight: 800, margin: "18px 0 10px" }}>PREFERENCES</div>
      <SettingsRow label="Low-estimate alerts" value="On" />
      <SettingsRow label="Auto-reorder threshold" value="25%" />
      <SettingsRow label="Units" value="mL" />

      <div style={{ fontSize: 10.5, letterSpacing: 1.2, color: "#A89B82", fontWeight: 800, margin: "18px 0 10px" }}>ABOUT</div>
      <SettingsRow label="How estimates work" value="" chevron onClick={onHowItWorks} />
      <SettingsRow label="App version" value="1.0.0" />
      <div style={{ height: 8 }} />
    </div>
  );
}

function HowItWorksCard({ title, tag, tagColor, body }) {
  return (
    <div style={{ background: "#16120F", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "16px 16px", marginBottom: 12 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
        <div style={{ fontSize: 13.5, fontWeight: 700, color: "#F3EEE3" }}>{title}</div>
        <span style={{ fontSize: 9.5, fontWeight: 800, letterSpacing: 0.5, color: tagColor, background: `${tagColor}22`, padding: "3px 8px", borderRadius: 20 }}>
          {tag}
        </span>
      </div>
      <div style={{ fontSize: 12, color: "#A89B82", lineHeight: 1.55 }}>{body}</div>
    </div>
  );
}

function HowItWorksView({ onBack }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#0C0A09" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "16px 18px 4px" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: "#E8C77E", cursor: "pointer", display: "flex" }}>
          <ChevronLeft size={20} />
        </button>
        <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: 0.8, color: "#E8C77E" }}>HOW ESTIMATES WORK</span>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "12px 18px 24px" }}>
        <div style={{ fontSize: 18, fontWeight: 800, color: "#F8F4EA", marginBottom: 8 }}>No sensors required</div>
        <div style={{
          background: "linear-gradient(135deg, rgba(232,199,126,0.1), rgba(232,199,126,0.02))",
          border: "1px solid rgba(232,199,126,0.35)", borderRadius: 14, padding: "14px 16px", marginBottom: 22,
          display: "flex", gap: 10,
        }}>
          <Info size={16} color="#E8C77E" style={{ flexShrink: 0, marginTop: 1 }} />
          <div style={{ fontSize: 12, color: "#EFE9DB", lineHeight: 1.55 }}>
            This app never reads your bottle's real fill level — there's no hardware for
            that. Every percentage and "days left" you see is a prediction, kept honest by
            three simple inputs.
          </div>
        </div>

        <div style={{ fontSize: 10.5, letterSpacing: 1.2, color: "#A89B82", fontWeight: 800, marginBottom: 12 }}>WHAT POWERS THE ESTIMATE</div>
        <HowItWorksCard title="Bottle size + frequency" tag="STEP 1" tagColor="#E8C77E" body="When you add a bottle, you tell us its size and roughly how often it's used. We calculate a typical lifespan from that, the same way subscription boxes estimate refill timing." />
        <HowItWorksCard title="Daily countdown" tag="STEP 2" tagColor="#9FC6F2" body="From there, the app just counts down days since you started the bottle (or last checked in) — no sensor needed, just a calendar." />
        <HowItWorksCard title="Manual check-ins" tag="MOST ACCURATE" tagColor="#A9D17C" body="Tapping 'Empty / Quarter / Half / Full' on the bottle's detail screen recalibrates the countdown instantly — this is the single biggest accuracy boost available without hardware." />
        <HowItWorksCard title="Order history" tag="LEARNS OVER TIME" tagColor="#D7AE5C" body="Once you've reordered a product a couple of times, future estimates lean on your real-world cadence instead of the generic default." />

        <div style={{ fontSize: 10.5, letterSpacing: 1.2, color: "#A89B82", fontWeight: 800, margin: "18px 0 10px" }}>WHAT THIS CAN'T DO</div>
        <div style={{ fontSize: 12, color: "#A89B82", lineHeight: 1.6 }}>
          It can't catch a spill, a guest using your bottle, or a sudden change in habits —
          those need a check-in from you. If real fill-level hardware ever ships on a bottle,
          this is exactly where it would plug in.
        </div>
      </div>
    </div>
  );
}

function TabBar({ active, onSelect }) {
  const items = [
    { key: "home", label: "Home", icon: Home },
    { key: "discover", label: "Discover", icon: Compass },
    { key: "bottles", label: "My bottles", icon: Droplet },
    { key: "refills", label: "Refills", icon: RefreshCw },
    { key: "settings", label: "Settings", icon: Settings },
  ];
  return (
    <div style={{ display: "flex", borderTop: "1px solid #221D17", background: "#0C0A09", padding: "9px 4px 14px" }}>
      {items.map((it) => {
        const Icon = it.icon;
        const isActive = it.key === active;
        return (
          <button
            key={it.key}
            onClick={() => onSelect(it.key)}
            style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, background: "none", border: "none", cursor: "pointer", padding: "4px 0" }}
          >
            <Icon size={18} color={isActive ? "#E8C77E" : "#5C5448"} />
            <div style={{ fontSize: 9, color: isActive ? "#E8C77E" : "#5C5448", fontWeight: isActive ? 800 : 500 }}>{it.label}</div>
          </button>
        );
      })}
    </div>
  );
}

let nextId = 100;

export default function App() {
  const [tab, setTab] = useState("home");
  const [view, setView] = useState("home"); // home | detail | setup
  const [settingsSub, setSettingsSub] = useState("main");
  const [selected, setSelected] = useState(null);
  const [bottles, setBottles] = useState(INITIAL_BOTTLES);
  const [autoMap, setAutoMap] = useState({ b1: true, b2: true, b3: false, b4: true });
  const [switchTarget, setSwitchTarget] = useState(null); // bottle id being switched, via Discover
  const [inspireFilter, setInspireFilter] = useState("all");
  const [prevTab, setPrevTab] = useState("home"); // where to return to when leaving Inspire

  function selectTab(key) {
    setTab(key);
    if (key === "home") setView("home");
    if (key === "settings") setSettingsSub("main");
    if (key !== "discover") setSwitchTarget(null);
  }

  function openBottle(b) {
    setSelected(b);
    setTab("home");
    setView("detail");
  }

  function exploreFrom(b) {
    setSwitchTarget(b.id);
    setTab("discover");
  }

  function openInspire(brandKey) {
    setInspireFilter(brandKey || "all");
    setPrevTab(tab);
    setTab("inspire");
  }

  function handleCheckin(fraction) {
    setBottles((prev) =>
      prev.map((b) => {
        if (b.id !== selected.id) return b;
        const updated = { ...b, daysUsed: Math.round(b.totalDays * (1 - fraction)), lastCheckin: `Today · marked ${fraction === 0 ? "Empty" : fraction === 0.25 ? "Quarter" : fraction === 0.5 ? "Half" : "Full"}` };
        setSelected(updated);
        return updated;
      })
    );
  }

  // Records a reorder/refill for a bottle: bumps its refill counter,
  // resets the usage countdown (a fresh bottle just started), and stamps
  // today as the last-refilled date — this is what "My bottles" now tracks.
  function handleRefill(bottleId) {
    setBottles((prev) =>
      prev.map((b) => {
        if (b.id !== bottleId) return b;
        const updated = {
          ...b,
          refillCount: (b.refillCount || 0) + 1,
          daysUsed: 0,
          lastRefillDate: "Today",
        };
        if (selected && selected.id === bottleId) setSelected(updated);
        return updated;
      })
    );
  }

  function handleSetupDone({ brandKey, size, freq }) {
    const brand = BRANDS[brandKey];
    const newBottle = {
      id: `new-${nextId++}`,
      brand: brandKey,
      productName: brand.sub.charAt(0) + brand.sub.slice(1).toLowerCase(),
      sizeLabel: size,
      frequency: freq.label,
      totalDays: freq.days,
      daysUsed: 0,
      lastCheckin: null,
      refillCount: 0,
      lastRefillDate: null,
    };
    setBottles((prev) => [newBottle, ...prev]);
    setAutoMap((prev) => ({ ...prev, [newBottle.id]: true }));
    setView("home");
  }

  // Track a specific product picked in Discover as a brand-new bottle
  function handleAddBottleFromCatalog(brandKey, productName, size, freq) {
    const newBottle = {
      id: `new-${nextId++}`,
      brand: brandKey,
      productName,
      sizeLabel: size,
      frequency: freq.label,
      totalDays: freq.days,
      daysUsed: 0,
      lastCheckin: null,
      refillCount: 0,
      lastRefillDate: null,
    };
    setBottles((prev) => [newBottle, ...prev]);
    setAutoMap((prev) => ({ ...prev, [newBottle.id]: true }));
    setTab("home");
    setView("home");
  }

  // Replace an existing bottle's product — models the consumer's
  // changing interest in a different product or brand. Refill history
  // resets because this is effectively a different product now.
  function handleSwitchBottle(bottleId, brandKey, productName, size, freq) {
    setBottles((prev) =>
      prev.map((b) =>
        b.id === bottleId
          ? {
              ...b,
              brand: brandKey,
              productName,
              sizeLabel: size,
              frequency: freq.label,
              totalDays: freq.days,
              daysUsed: 0,
              lastCheckin: "Today · switched product",
              refillCount: 0,
              lastRefillDate: null,
            }
          : b
      )
    );
    setSwitchTarget(null);
    setTab("home");
    setView("home");
  }

  return (
    <div style={{
      minHeight: "100vh", background: "#000", display: "flex", alignItems: "center",
      justifyContent: "center", fontFamily: "'Inter','SF Pro Text',-apple-system,sans-serif", padding: "24px 12px",
    }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600&display=swap');`}</style>
      <div style={{
        width: 390, maxWidth: "100%", height: 800, background: "#0C0A09", borderRadius: 40,
        border: "1px solid #2A241D", overflow: "hidden", display: "flex", flexDirection: "column",
        boxShadow: "0 30px 90px rgba(0,0,0,0.6)", position: "relative",
      }}>
        <div style={{
          display: "flex", justifyContent: "space-between", padding: "16px 24px 0", fontSize: 13,
          color: "#F3EEE3", fontWeight: 700, position: "absolute", top: 0, left: 0, right: 0, zIndex: 5,
        }}>
          <span>9:41</span>
          <span style={{ fontSize: 11, color: "#A89B82" }}>No sensor connected</span>
        </div>

        <div style={{ flex: 1, overflowY: "auto", paddingTop: 30 }}>
          {tab === "home" && view === "home" && (
            <HomeView
              bottles={bottles}
              onOpen={openBottle}
              onPairNew={() => setView("setup")}
              onDiscover={() => setTab("discover")}
              onInspire={openInspire}
            />
          )}
          {tab === "home" && view === "detail" && selected && (
            <DetailView
              b={selected}
              onBack={() => setView("home")}
              onCheckin={handleCheckin}
              auto={autoMap[selected.id]}
              onAuto={() => setAutoMap((p) => ({ ...p, [selected.id]: !p[selected.id] }))}
              onExplore={() => exploreFrom(selected)}
              onInspire={() => openInspire(selected.brand)}
              onRefill={() => handleRefill(selected.id)}
            />
          )}
          {tab === "home" && view === "setup" && (
            <SetupView onBack={() => setView("home")} onDone={handleSetupDone} />
          )}
          {tab === "discover" && (
            <BrowseView
              bottles={bottles}
              switchTarget={switchTarget}
              onClearSwitch={() => setSwitchTarget(null)}
              onAddBottle={handleAddBottleFromCatalog}
              onSwitchBottle={handleSwitchBottle}
            />
          )}
          {tab === "inspire" && (
            <InspireView filter={inspireFilter} onBack={() => setTab(prevTab)} />
          )}
          {tab === "bottles" && <BottlesView bottles={bottles} onOpen={openBottle} />}
          {tab === "refills" && (
            <RefillsView bottles={bottles} autoMap={autoMap} onToggleAuto={(id) => setAutoMap((p) => ({ ...p, [id]: !p[id] }))} onRefill={handleRefill} />
          )}
          {tab === "settings" && settingsSub === "main" && (
            <SettingsView onHowItWorks={() => setSettingsSub("how")} />
          )}
          {tab === "settings" && settingsSub === "how" && (
            <HowItWorksView onBack={() => setSettingsSub("main")} />
          )}
        </div>

        {!(tab === "settings" && settingsSub === "how") && tab !== "inspire" && (
          <TabBar active={tab} onSelect={selectTab} />
        )}
      </div>
    </div>
  );
}
