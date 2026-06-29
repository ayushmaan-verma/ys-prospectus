import { useState, useEffect } from "react";

// ── Palette ───────────────────────────────────────────────────────────────────
const EMBER = "#1A0A00";
const SAFFRON = "#C4581A";
const CREAM = "#F5E6D0";
const SIENNA = "#3B1A08";
const OFFWHITE = "#FAFAF7";
const TERRACOTTA = "#8B4513";
const ALT_CREAM = "#EDD9BC";
const BODY = "#1C0E04";

// ── Font stacks ───────────────────────────────────────────────────────────────
const PF = "'Playfair Display', Georgia, serif";
const CG = "'Cormorant Garamond', Georgia, serif";
const IN = "'Inter', system-ui, sans-serif";
const MT = "'Montserrat', sans-serif";

// ── Global SVG defs (grain filter) ───────────────────────────────────────────
function SVGDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
      <defs>
        <filter id="lcs-grain" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="4" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>
    </svg>
  );
}

function GrainOverlay({ opacity = 0.09 }: { opacity?: number }) {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity }}
      aria-hidden
    >
      <rect width="100%" height="100%" filter="url(#lcs-grain)" />
    </svg>
  );
}

// ── Madhubani mandala pattern ─────────────────────────────────────────────────
function MadhubaniPattern({ opacity = 0.055 }: { opacity?: number }) {
  const pts24 = Array.from({ length: 24 }, (_, i) => (i / 24) * Math.PI * 2);
  const pts12 = Array.from({ length: 12 }, (_, i) => (i / 12) * Math.PI * 2);
  return (
    <svg
      viewBox="0 0 600 600"
      aria-hidden
      className="absolute pointer-events-none"
      style={{
        opacity,
        top: "50%",
        left: "50%",
        transform: "translate(-50%,-50%)",
        width: "min(80%, 560px)",
        height: "auto",
      }}
    >
      <g stroke={TERRACOTTA} fill="none" strokeWidth="0.75">
        {[270, 220, 170, 120, 70, 28].map(r => (
          <circle key={r} cx="300" cy="300" r={r} />
        ))}
        {pts24.map((a, i) => (
          <line
            key={i}
            x1={300 + 28 * Math.cos(a)} y1={300 + 28 * Math.sin(a)}
            x2={300 + 270 * Math.cos(a)} y2={300 + 270 * Math.sin(a)}
          />
        ))}
        {pts12.map((a, i) => {
          const cx = 300 + 222 * Math.cos(a);
          const cy = 300 + 222 * Math.sin(a);
          return (
            <ellipse
              key={i} cx={cx} cy={cy} rx="22" ry="9"
              transform={`rotate(${(i / 12) * 360 + 90},${cx},${cy})`}
            />
          );
        })}
        {pts24.map((a, i) => (
          [120, 220].map(r => (
            <circle
              key={`d${i}${r}`}
              cx={300 + r * Math.cos(a)} cy={300 + r * Math.sin(a)}
              r="2.5" fill={TERRACOTTA}
            />
          ))
        ))}
        <circle cx="300" cy="300" r="22" fill={TERRACOTTA} fillOpacity="0.22" />
        <circle cx="300" cy="300" r="10" fill={TERRACOTTA} fillOpacity="0.38" />
      </g>
    </svg>
  );
}

// ── Mahabodhi Temple silhouette ───────────────────────────────────────────────
function MahabodhiSilhouette({ opacity = 0.17 }: { opacity?: number }) {
  return (
    <svg
      viewBox="0 0 260 440"
      aria-hidden
      className="absolute pointer-events-none"
      style={{
        opacity,
        bottom: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: "clamp(200px, 55%, 370px)",
        height: "auto",
      }}
    >
      <g fill={SAFFRON}>
        <rect x="0" y="400" width="260" height="40" />
        <rect x="20" y="370" width="220" height="30" />
        <rect x="40" y="340" width="180" height="30" />
        <rect x="60" y="260" width="140" height="80" />
        <polygon points="65,260 195,260 180,150 80,150" />
        <polygon points="80,150 180,150 165,60 95,60" />
        <polygon points="95,60 165,60 153,18 107,18" />
        <ellipse cx="130" cy="16" rx="14" ry="10" />
        <rect x="126" y="6" width="8" height="12" />
        {[240, 222, 204, 185, 166, 148, 130, 112, 94, 78].map((y, i) => {
          const hw = 72 - i * 5;
          return (
            <rect key={y} x={130 - hw} y={y} width={hw * 2} height="2.5" fill={SAFFRON} />
          );
        })}
        <polygon points="28,340 52,340 47,252 33,252" />
        <polygon points="208,340 232,340 227,252 213,252" />
        <ellipse cx="40" cy="250" rx="13" ry="9" />
        <ellipse cx="220" cy="250" rx="13" ry="9" />
        <path d="M97,340 L97,285 Q130,255 163,285 L163,340 Z" fill={EMBER} />
        {[-40, -14, 14, 40].map(dx => (
          <rect key={dx} x={130 + dx - 7} y="350" width="14" height="22" fill={EMBER} />
        ))}
        <rect x="60" y="298" width="140" height="1.5" fill={EMBER} fillOpacity="0.35" />
        <rect x="60" y="314" width="140" height="1.5" fill={EMBER} fillOpacity="0.35" />
        <rect x="60" y="330" width="140" height="1.5" fill={EMBER} fillOpacity="0.35" />
      </g>
    </svg>
  );
}

// ── Nalanda ruins frieze ──────────────────────────────────────────────────────
function NalandaFrieze({ opacity = 0.13 }: { opacity?: number }) {
  return (
    <svg
      viewBox="0 0 900 140"
      aria-hidden
      className="absolute bottom-0 left-0 w-full pointer-events-none"
      style={{ opacity }}
    >
      <g fill={SIENNA}>
        <rect x="0" y="130" width="900" height="10" />
        <rect x="12" y="72" width="28" height="58" />
        <rect x="52" y="52" width="22" height="78" />
        <rect x="82" y="84" width="18" height="46" />
        <polygon points="12,72 25,60 38,72 44,55 52,72" />
        <polygon points="52,52 60,40 70,53 78,43 82,52" />
        <path d="M108,130 L108,66 Q147,22 185,66 L185,130 Z" />
        <rect x="135" y="95" width="25" height="3" />
        <rect x="200" y="44" width="24" height="86" />
        <rect x="234" y="63" width="20" height="67" />
        <polygon points="200,44 209,32 220,45 229,36 234,44" />
        <ellipse cx="316" cy="82" rx="52" ry="48" />
        <rect x="276" y="126" width="80" height="8" />
        <rect x="286" y="78" width="60" height="4" />
        <rect x="296" y="68" width="40" height="4" />
        <rect x="308" y="60" width="16" height="8" />
        <path d="M398,130 L398,58 Q443,12 488,58 L488,130 Z" />
        <rect x="504" y="48" width="26" height="82" />
        <polygon points="504,48 513,36 524,50 534,38 542,48" />
        <path d="M558,130 L558,60 Q598,20 638,60 L638,130 Z" />
        <rect x="652" y="68" width="22" height="62" />
        <rect x="684" y="53" width="25" height="77" />
        <polygon points="684,53 693,41 703,54 712,44 716,53" />
        <rect x="730" y="82" width="20" height="48" />
        <path d="M758,130 L758,70 Q792,34 825,70 L825,130 Z" />
        <rect x="842" y="66" width="27" height="64" />
        <polygon points="842,66 851,54 862,65 870,55 875,66" />
      </g>
    </svg>
  );
}

// ── Golghar dome (top view) ───────────────────────────────────────────────────
function GolgharDome({ opacity = 0.06 }: { opacity?: number }) {
  return (
    <svg
      viewBox="0 0 500 500"
      aria-hidden
      className="absolute pointer-events-none"
      style={{
        opacity,
        top: "50%",
        left: "50%",
        transform: "translate(-50%,-50%)",
        width: "min(85%, 380px)",
        height: "auto",
      }}
    >
      <g stroke={SAFFRON} fill="none" strokeWidth="1">
        {[212, 172, 132, 92, 52, 18].map(r => (
          <circle key={r} cx="250" cy="250" r={r} />
        ))}
        {Array.from({ length: 18 }, (_, i) => {
          const a = (i / 18) * Math.PI * 2;
          return (
            <line
              key={i}
              x1="250" y1="250"
              x2={250 + 212 * Math.cos(a)}
              y2={250 + 212 * Math.sin(a)}
              strokeOpacity="0.5"
            />
          );
        })}
        {[0, 1, 2, 3].map(i => {
          const r = 212 - i * 14;
          const a2 = -Math.PI / 5;
          return (
            <path
              key={i}
              d={`M${250 + r} 250 A${r} ${r} 0 0 1 ${250 + r * Math.cos(a2)} ${250 + r * Math.sin(a2)}`}
              strokeWidth="2.5"
            />
          );
        })}
      </g>
    </svg>
  );
}

// ── Vikramshila stupa strip ───────────────────────────────────────────────────
function VikramshilaStrip({ opacity = 0.07 }: { opacity?: number }) {
  return (
    <svg
      viewBox="0 0 840 55"
      aria-hidden
      className="absolute bottom-0 left-0 w-full pointer-events-none"
      style={{ opacity }}
    >
      <g fill={SIENNA}>
        {Array.from({ length: 7 }, (_, i) => {
          const x = i * 120 + 60;
          return (
            <g key={i} transform={`translate(${x},0)`}>
              <rect x="-36" y="42" width="72" height="11" />
              <rect x="-26" y="33" width="52" height="9" />
              <rect x="-18" y="24" width="36" height="9" />
              <ellipse cx="0" cy="18" rx="18" ry="13" />
              <rect x="-3" y="5" width="6" height="13" />
              <rect x="-8" y="3" width="16" height="4" />
              <ellipse cx="0" cy="2" rx="5" ry="3" />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

// ── Litti Chokha illustration ─────────────────────────────────────────────────
function LittiIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 240"
      aria-label="Litti chokha served on an earthen clay plate with burning embers beneath"
      className={className}
    >
      <g stroke={OFFWHITE} fill="none" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="140" cy="168" rx="118" ry="26" />
        <path d="M22,168 Q18,200 140,208 Q262,200 258,168" />
        <ellipse cx="140" cy="168" rx="108" ry="19" strokeOpacity="0.38" />
        <circle cx="88" cy="148" r="26" />
        <path d="M70,135 Q88,126 106,135" strokeWidth="0.9" />
        <path d="M72,144 Q88,137 104,144" strokeWidth="0.9" />
        <circle cx="88" cy="135" r="3.5" />
        <path d="M80,151 Q88,147 96,151" strokeWidth="0.7" strokeOpacity="0.55" />
        <circle cx="140" cy="142" r="28" />
        <path d="M120,128 Q140,119 160,128" strokeWidth="0.9" />
        <path d="M122,138 Q140,131 158,138" strokeWidth="0.9" />
        <circle cx="140" cy="128" r="3.5" />
        <path d="M128,145 Q140,141 152,145" strokeWidth="0.7" strokeOpacity="0.55" />
        <circle cx="193" cy="148" r="26" />
        <path d="M175,135 Q193,126 211,135" strokeWidth="0.9" />
        <path d="M177,144 Q193,137 209,144" strokeWidth="0.9" />
        <circle cx="193" cy="135" r="3.5" />
        <circle cx="112" cy="168" r="24" />
        <path d="M95,155 Q112,146 129,155" strokeWidth="0.9" />
        <circle cx="112" cy="155" r="3" />
        <circle cx="170" cy="166" r="24" />
        <path d="M153,153 Q170,144 187,153" strokeWidth="0.9" />
        <circle cx="170" cy="153" r="3" />
        <path d="M34,175 Q50,169 65,175 Q69,184 54,187 Q38,186 34,175 Z" strokeOpacity="0.72" />
        <path d="M218,173 Q234,167 248,173 Q250,182 235,184 Q218,183 218,173 Z" strokeOpacity="0.72" />
        <path d="M22,207 Q80,202 140,205 Q200,202 258,207" strokeOpacity="0.48" />
        {[50, 80, 110, 140, 170, 200, 230].map(x => (
          <path
            key={x}
            d={`M${x},210 Q${x - 4},219 ${x},226 Q${x + 4},219 ${x},210`}
            strokeOpacity="0.42"
            strokeWidth="0.9"
          />
        ))}
        {[44, 72, 102, 132, 162, 194, 222].map((x, i) => (
          <ellipse key={x} cx={x} cy={234} rx={i % 2 === 0 ? 9 : 7} ry="4" strokeOpacity="0.6" />
        ))}
        <path d="M88,140 Q83,126 89,112 Q93,100 86,89" strokeOpacity="0.14" strokeWidth="0.7" />
        <path d="M140,133 Q135,119 141,105 Q145,93 138,82" strokeOpacity="0.14" strokeWidth="0.7" />
        <path d="M193,141 Q188,127 194,113 Q198,101 191,90" strokeOpacity="0.14" strokeWidth="0.7" />
      </g>
    </svg>
  );
}

// ── Ember flame divider ornament ──────────────────────────────────────────────
function EmberDivider() {
  return (
    <div className="flex items-center gap-4 my-6">
      <div className="flex-1 h-px" style={{ background: `${SAFFRON}55` }} />
      <svg width="14" height="18" viewBox="0 0 14 18" aria-hidden>
        <path d="M7 1 Q9 6 7 9 Q5 6 7 1Z" fill={SAFFRON} />
        <path d="M7 9 Q11 7 13 11 Q9 11 7 9Z" fill={SAFFRON} />
        <path d="M7 9 Q3 7 1 11 Q5 11 7 9Z" fill={SAFFRON} />
        <path d="M7 9 Q7 13 7 17 Q5.5 13 7 9Z" fill={SAFFRON} fillOpacity="0.55" />
      </svg>
      <div className="flex-1 h-px" style={{ background: `${SAFFRON}55` }} />
    </div>
  );
}

// ── Typography primitives ─────────────────────────────────────────────────────
function CapsLabel({
  children, color = SAFFRON, className = "",
}: { children: React.ReactNode; color?: string; className?: string }) {
  return (
    <span
      className={`text-[10px] tracking-[0.2em] uppercase ${className}`}
      style={{ fontFamily: MT, color }}
    >
      {children}
    </span>
  );
}

function DisplayTitle({
  children, size = "72px", color = OFFWHITE, className = "",
}: { children: React.ReactNode; size?: string; color?: string; className?: string }) {
  return (
    <h1
      className={`font-bold leading-[1.04] ${className}`}
      style={{ fontFamily: PF, fontSize: size, color, letterSpacing: "0.04em" }}
    >
      {children}
    </h1>
  );
}

function SectionTitle({ children, color = OFFWHITE }: { children: React.ReactNode; color?: string }) {
  return (
    <h2
      className="font-bold"
      style={{
        fontFamily: PF, fontSize: "clamp(20px,2.4vw,28px)", color, letterSpacing: "0.03em",
      }}
    >
      {children}
    </h2>
  );
}

function SubHead({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-3 mb-3 mt-6 first:mt-0">
      <div className="w-[3px] self-stretch shrink-0" style={{ background: SAFFRON }} />
      <h3 className="leading-snug" style={{ fontFamily: CG, fontSize: "17px", color: EMBER, fontWeight: 700 }}>
        {children}
      </h3>
    </div>
  );
}

function Body({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`mb-4 last:mb-0 ${className}`} style={{ fontFamily: IN, fontSize: "13px", color: BODY, lineHeight: "1.8" }}>
      {children}
    </p>
  );
}

function BulletItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3 mb-3 last:mb-0">
      <span className="mt-[5px] shrink-0 text-[8px]" style={{ color: SAFFRON }}>◆</span>
      <span style={{ fontFamily: IN, fontSize: "13px", color: BODY, lineHeight: "1.8" }}>{children}</span>
    </li>
  );
}

// ── Shared page chrome ────────────────────────────────────────────────────────
function PageTopBar() {
  return <div className="w-full" style={{ height: "5px", background: SAFFRON, flexShrink: 0 }} />;
}

function PageFooter({ num }: { num: number }) {
  return (
    <div
      className="relative flex items-center justify-between px-10 py-3"
      style={{ borderTop: `0.5px solid ${SAFFRON}44` }}
    >
      <VikramshilaStrip opacity={0.07} />
      <CapsLabel color={TERRACOTTA} className="relative z-10 text-[9px]">
        The Litti Chokha Show | Business Prospectus
      </CapsLabel>
      <CapsLabel color={SIENNA} className="relative z-10 text-[9px]">
        {String(num).padStart(2, "0")}
      </CapsLabel>
    </div>
  );
}

function SectionOpener({
  num, title, subtitle, monument,
}: { num: string; title: string; subtitle: string; monument?: React.ReactNode }) {
  return (
    <div
      className="relative overflow-hidden px-10 py-10"
      style={{ background: EMBER, minHeight: "168px" }}
    >
      <GrainOverlay opacity={0.09} />
      {monument}
      <div className="relative z-10">
        <CapsLabel className="block mb-2">{num}</CapsLabel>
        <SectionTitle color={OFFWHITE}>{title}</SectionTitle>
        <p className="mt-2 italic" style={{ fontFamily: CG, fontSize: "14px", color: CREAM }}>
          {subtitle}
        </p>
      </div>
      <div
        className="absolute right-6 top-1/2 -translate-y-1/2 font-bold select-none pointer-events-none leading-none"
        style={{ fontFamily: PF, fontSize: "clamp(70px,10vw,120px)", color: SAFFRON, opacity: 0.12 }}
      >
        {num}
      </div>
    </div>
  );
}

function ContentPage({
  children, right,
}: { children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="relative flex gap-8 px-10 py-8" style={{ background: CREAM }}>
      <div className="absolute left-6 top-0 bottom-0 w-px" style={{ background: `${SAFFRON}55` }} />
      <div className="flex-1 min-w-0">{children}</div>
      {right && <div className="w-44 shrink-0 hidden lg:block">{right}</div>}
    </div>
  );
}

function PullStat({ stat, label }: { stat: string; label: string }) {
  return (
    <div className="mb-5 pl-3" style={{ borderLeft: `2px solid ${SAFFRON}` }}>
      <div className="font-bold leading-none" style={{ fontFamily: PF, fontSize: "30px", color: SAFFRON }}>
        {stat}
      </div>
      <div className="mt-1 italic text-xs leading-snug" style={{ fontFamily: CG, color: SIENNA }}>
        {label}
      </div>
    </div>
  );
}

function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <div className="p-3 mb-5" style={{ background: ALT_CREAM, borderLeft: `2px solid ${SAFFRON}` }}>
      <p className="italic leading-snug text-[12px]" style={{ fontFamily: CG, color: SIENNA }}>
        {children}
      </p>
    </div>
  );
}

// ── Page wrappers ─────────────────────────────────────────────────────────────
function SectionPage({
  id, num, title, subtitle, monument, children, right, pageNum,
}: {
  id: string; num: string; title: string; subtitle: string; monument?: React.ReactNode;
  children: React.ReactNode; right?: React.ReactNode; pageNum: number;
}) {
  return (
    <section id={id} className="relative" style={{ borderBottom: `1px solid ${SIENNA}33` }}>
      <PageTopBar />
      <SectionOpener num={num} title={title} subtitle={subtitle} monument={monument} />
      <ContentPage right={right}>{children}</ContentPage>
      <PageFooter num={pageNum} />
    </section>
  );
}

// ── COVER ─────────────────────────────────────────────────────────────────────
function CoverPage() {
  return (
    <section id="cover" className="relative overflow-hidden flex flex-col" style={{ background: EMBER, minHeight: "100svh" }}>
      <GrainOverlay opacity={0.09} />
      <MadhubaniPattern opacity={0.055} />
      <MahabodhiSilhouette opacity={0.17} />

      <div className="relative z-10 px-10 pt-8">
        <CapsLabel color={TERRACOTTA}>YS Foundation & Media Operations</CapsLabel>
      </div>

      <div className="relative z-10 flex-1 flex flex-col justify-center px-10 py-12">
        <div style={{ maxWidth: "640px" }}>
          <DisplayTitle
            size="clamp(44px, 8vw, 92px)"
            color={OFFWHITE}
            className="mb-5"
          >
            THE LITTI<br />CHOKHA<br />SHOW
          </DisplayTitle>
          <div className="w-full h-px mb-5" style={{ background: SAFFRON }} />
          <p className="italic mb-4" style={{ fontFamily: CG, fontSize: "clamp(16px, 2vw, 23px)", color: CREAM }}>
            Business Prospectus
          </p>
          <CapsLabel color={SAFFRON} className="block text-[9px] tracking-[0.22em]">
            &ldquo;The Intellectual Depth of Bihar with the Taste of Bihar&rdquo;
          </CapsLabel>
        </div>
      </div>

      <div
        className="absolute bottom-0 right-0 z-10 pointer-events-none"
        style={{ width: "clamp(200px, 42%, 380px)" }}
      >
        <LittiIllustration className="w-full h-auto opacity-90" />
      </div>

      <div className="relative z-10 px-10 pb-8">
        <CapsLabel color={`${OFFWHITE}55`} className="text-[9px] tracking-[0.2em]">
          2026 &middot; Patna, Bihar
        </CapsLabel>
      </div>
    </section>
  );
}

// ── TABLE OF CONTENTS ─────────────────────────────────────────────────────────
const TOC_ITEMS = [
  { num: "01", title: "The Collective Vision", page: "03" },
  { num: "02", title: "The Market Advantage", page: "04" },
  { num: "03", title: "Demographic Resonance & Projected Metrics", page: "05" },
  { num: "04", title: "Our Trajectory: Past Triumphs & Future Scope", page: "06" },
  { num: "05", title: "The Elite Pipeline", page: "07" },
  { num: "06", title: "The Brand Synergy Matrix", page: "08" },
  { num: "07", title: "Initiate the Dialogue", page: "09" },
];

function TableOfContents() {
  return (
    <section id="toc" className="relative overflow-hidden" style={{ background: CREAM, borderBottom: `1px solid ${SIENNA}33` }}>
      <PageTopBar />
      <div className="relative px-10 py-12 min-h-[68vh]">
        <div className="absolute left-6 top-0 bottom-0 w-px" style={{ background: `${SAFFRON}55` }} />
        <div
          className="absolute left-4 top-1/2 -translate-y-1/2 font-bold select-none pointer-events-none leading-none"
          style={{ fontFamily: PF, fontSize: "clamp(180px, 28vw, 360px)", color: SIENNA, opacity: 0.04 }}
        >
          0
        </div>
        <div className="relative z-10 max-w-xl ml-auto">
          <CapsLabel color={SIENNA} className="block mb-2">Contents</CapsLabel>
          <DisplayTitle size="clamp(26px,3.5vw,40px)" color={SIENNA} className="mb-10">
            Business Prospectus
          </DisplayTitle>
          <div>
            {TOC_ITEMS.map(item => (
              <a
                key={item.num}
                href={`#section-${item.num}`}
                className="flex items-baseline gap-4 py-3 transition-opacity duration-150 hover:opacity-70"
                style={{ borderBottom: `0.5px solid ${SAFFRON}33` }}
              >
                <CapsLabel color={SAFFRON} className="text-[11px] shrink-0">
                  {item.num}
                </CapsLabel>
                <span
                  className="flex-1"
                  style={{ fontFamily: CG, fontSize: "clamp(14px,1.7vw,18px)", color: EMBER, fontWeight: 700 }}
                >
                  {item.title}
                </span>
                <div className="w-8 sm:w-16 h-px border-dotted border-b" style={{ borderColor: `${SAFFRON}66` }} />
                <CapsLabel color={SIENNA} className="text-[10px] shrink-0">{item.page}</CapsLabel>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="relative" style={{ height: "150px", borderTop: `0.5px solid ${TERRACOTTA}44` }}>
        <NalandaFrieze opacity={0.14} />
      </div>
      <PageFooter num={2} />
    </section>
  );
}

// ── SECTION 1 ─────────────────────────────────────────────────────────────────
function Section1() {
  return (
    <SectionPage
      id="section-01"
      num="01"
      title="The Collective Vision"
      subtitle="Who we are, and why Bihar needed this."
      pageNum={3}
      right={
        <>
          <PullStat stat="19&ndash;21" label="Age of the founding collective — youngest high-production media team in Bihar" />
          <PullStat stat="100%" label="In-house production — zero dependency on external agencies" />
          <PullQuote>
            &ldquo;A cultural bridge closing the gap between Bihar&rsquo;s profound historical roots and its rapidly evolving intellectual narrative.&rdquo;
          </PullQuote>
        </>
      }
    >
      <SubHead>Who We Are</SubHead>
      <Body>
        We are a dynamic, multidisciplinary collective of student creators and strategists, aged 19&ndash;21,
        operating out of Patna&rsquo;s emerging creative hubs. Driven by a relentless pursuit of high-end visual
        aesthetics and narrative depth, we conceptualize, direct, and execute our projects entirely in-house.
        Our flagship property, <em>The Litti Chokha Show</em>, is a premium, high-production digital media asset
        built to compete with national broadcasting standards.
      </Body>
      <Body>
        We operate as a highly targeted cultural bridge, specifically aimed at closing the gap between
        Bihar&rsquo;s profound historical roots and its rapidly evolving, modern intellectual narrative.
      </Body>
      <EmberDivider />
      <SubHead>The Format &amp; Philosophy</SubHead>
      <Body>
        The show&rsquo;s architecture is deliberate. We host high-stakes, unfiltered dialogues with the
        state&rsquo;s most influential voices &mdash; from regional icons and healthcare visionaries to seasoned
        policymakers. These critical conversations are anchored around Bihar&rsquo;s signature dish.
      </Body>
      <Body>
        As the food slow-bakes over open coals, the atmosphere fundamentally shifts. We systematically strip
        away standard corporate PR, rehearsed talking points, and superficial media formalities. This grounded
        setting demands absolute vulnerability, allowing us to bring out the authentic, heavy-duty truths that
        our deeply invested audience craves.
      </Body>
    </SectionPage>
  );
}

// ── SECTION 2 ─────────────────────────────────────────────────────────────────
function Section2() {
  return (
    <SectionPage
      id="section-02"
      num="02"
      title="The Market Advantage"
      subtitle="Why partner with us? The answer lies in what traditional media can no longer do."
      pageNum={4}
      right={
        <>
          <PullQuote>
            &ldquo;You aren&rsquo;t just buying ad space; you are investing in cultural real estate.&rdquo;
          </PullQuote>
          <PullStat stat="35&ndash;45%" label="Target average retention per episode — vs. industry standard of 15&ndash;20%" />
        </>
      }
    >
      <SubHead>The Shift in Consumer Attention</SubHead>
      <Body>
        Traditional advertising models in Bihar &mdash; static billboards, print placements, and standard
        commercial breaks &mdash; are losing their grip on the highest-value demographics: the educated,
        upwardly mobile youth and young professionals. Today&rsquo;s consumers are increasingly immune to
        overt, transactional marketing. They scroll past banner ads and tune out of traditional commercial
        breaks. They demand value, authenticity, and narrative before they give their attention, let alone
        their commercial trust.
      </Body>
      <EmberDivider />
      <SubHead>The Power of Native, Long-Form Integration</SubHead>
      <Body>
        <em>The Litti Chokha Show</em> bypasses this ad-blindness entirely. We offer an environment of deep,
        uninterrupted focus. Our format wins because it relies on an immersive, long-form conversational layout
        that secures deep attention. When viewers tune in to watch high-stakes discussions over open coals,
        they are invested for the entire duration.
      </Body>
      <Body>
        By integrating your brand natively into this high-retention environment &mdash; whether through
        physical set design, authentic mid-roll reads by the host, or integrated documentary credits &mdash;
        we align your enterprise directly with intellectual depth and regional pride. You aren&rsquo;t just
        buying ad space; you are investing in cultural real estate that guarantees unprecedented brand recall
        and commercial trust.
      </Body>
    </SectionPage>
  );
}

// ── SECTION 3 ─────────────────────────────────────────────────────────────────
function Section3() {
  return (
    <SectionPage
      id="section-03"
      num="03"
      title="Demographic Resonance & Projected Metrics"
      subtitle="Who watches, and what they are worth to a forward-thinking brand."
      pageNum={5}
      right={
        <>
          <PullStat stat="50K&ndash;100K+" label="Targeted views per episode within first 30 days (YouTube / Spotify)" />
          <PullStat stat="500K+" label="Organic impressions per episode via Reels & YouTube Shorts" />
          <PullQuote>
            &ldquo;Our viewers develop an authentic trust with the show &mdash; and that trust transfers directly to the sponsor.&rdquo;
          </PullQuote>
        </>
      }
    >
      <SubHead>The Audience Matrix</SubHead>
      <ul className="mb-6">
        <BulletItem>
          <strong style={{ color: SIENNA, fontWeight: 700 }}>Medical &amp; Engineering Aspirants:</strong> A massive, intensely focused demographic
          preparing for NEET, JEE, and allied competitive exams. Alongside their families, they represent
          a premium consumer base actively investing in education, infrastructure, and lifestyle services.
        </BulletItem>
        <BulletItem>
          <strong style={{ color: SIENNA, fontWeight: 700 }}>University Students &amp; Competitive Aspirants:</strong> Ambitious students in premium
          institutions and UPSC/BPSC candidates &mdash; highly educated, politically aware, and actively
          seeking intellectual, policy-driven media.
        </BulletItem>
        <BulletItem>
          <strong style={{ color: SIENNA, fontWeight: 700 }}>The Upwardly Mobile:</strong> Young professionals, early-stage entrepreneurs, and corporate
          employees building careers and businesses within Bihar.
        </BulletItem>
        <BulletItem>
          <strong style={{ color: SIENNA, fontWeight: 700 }}>Key Stakeholders:</strong> Established real estate developers, institutional
          decision-makers, and local business owners structurally invested in the region&rsquo;s economic and
          infrastructural growth.
        </BulletItem>
      </ul>
      <EmberDivider />
      <SubHead>Viewer Psychology &amp; Engagement</SubHead>
      <Body>
        Our audience does not passively consume content; they actively analyze it. They possess high consumer
        intent, distinct regional pride, and a deep appreciation for high-quality production. Because our
        format relies on long-form, unscripted truth rather than fast-paced clickbait, our viewers develop an
        authentic trust with the show. When a brand is seamlessly integrated into this environment, that trust
        transfers directly to the sponsor.
      </Body>
      <EmberDivider />
      <SubHead>Projected Reach &amp; Target Metrics</SubHead>
      <ul>
        <BulletItem>
          <strong style={{ color: SIENNA, fontWeight: 700 }}>Average Watch Time / Retention:</strong> Targeting an exceptional 35&ndash;45% average
          retention rate per episode, far exceeding the industry standard for traditional digital video ads.
        </BulletItem>
        <BulletItem>
          <strong style={{ color: SIENNA, fontWeight: 700 }}>Per-Episode Viewership:</strong> Projected baseline of 50,000 to 100,000+ targeted views
          across primary long-form platforms (YouTube/Spotify) within the first 30 days of release.
        </BulletItem>
        <BulletItem>
          <strong style={{ color: SIENNA, fontWeight: 700 }}>Micro-Content Scaling (Reels/Shorts):</strong> A projected reach of 500,000+ organic
          impressions per episode through aggressively distributed viral 60-second highlight clips across
          Instagram and YouTube Shorts.
        </BulletItem>
      </ul>
    </SectionPage>
  );
}

// ── SECTION 4 ─────────────────────────────────────────────────────────────────
function Section4() {
  return (
    <SectionPage
      id="section-04"
      num="04"
      title="Our Trajectory"
      subtitle="Past triumphs, current momentum, and the strategic roadmap ahead."
      pageNum={6}
      right={
        <>
          <PullQuote>
            &ldquo;Orchestrated a premier live media event at Hotel Four Seasons, Patna &mdash; without traditional corporate backing.&rdquo;
          </PullQuote>
          <PullStat stat="1st" label="Inaugural cinematic episode complete &mdash; benchmark set for brand partners" />
        </>
      }
    >
      <SubHead>Demonstrated Production Capability</SubHead>
      <Body>
        Vision requires execution, and our production desk operates on a proven track record of delivering
        high-impact media properties. Recently, our core collective successfully orchestrated{" "}
        <em>A Podcast from Bihar</em>, a premier live media event hosted at the Hotel Four Seasons in Patna.
        This full-day engagement required meticulous logistical planning, advanced live direction, and the
        ability to command a sustained audience of key regional stakeholders.
      </Body>
      <Body>
        This milestone firmly established our capacity for large-scale, premium event management without
        relying on traditional corporate backing.
      </Body>
      <EmberDivider />
      <SubHead>Digital Expansion &amp; Studio Operations</SubHead>
      <Body>
        Building directly upon our live event momentum, our digital studio operations have rapidly established
        significant market credibility. We have successfully wrapped production on the highly anticipated,
        inaugural cinematic episode of <em>The Litti Chokha Show</em>. Securing and shooting an exclusive,
        long-form studio conversation with prominent regional leadership demonstrates our unique ecosystem
        access and sets a formidable benchmark for the production quality our brand partners can expect.
      </Body>
      <EmberDivider />
      <SubHead>The Strategic Roadmap</SubHead>
      <Body>
        We are actively expanding our scope to offer local businesses an unprecedented corporate opportunity
        to align their brand identity with elite, high-retention regional storytelling. Our production
        pipeline is fiercely dedicated to scaling this model &mdash; prioritizing immersive, long-form
        conversational layouts over short, transactional digital clips. Our future roadmap is designed to
        drive exceptional organic brand recall, build enduring commercial trust, and solidify{" "}
        <em>The Litti Chokha Show</em> as the definitive voice for intellectual discourse in Bihar.
      </Body>
    </SectionPage>
  );
}

// ── SECTION 5 ─────────────────────────────────────────────────────────────────
function Section5() {
  return (
    <SectionPage
      id="section-05"
      num="05"
      title="The Elite Pipeline"
      subtitle="Where your brand integrates — immersive, high-prestige, unapologetically Bihar."
      pageNum={7}
      right={
        <>
          <PullStat stat="2" label="High-prestige production series currently in active pipeline" />
          <PullQuote>
            &ldquo;Sponsors are woven seamlessly into premium content assets backed by high-level systemic access.&rdquo;
          </PullQuote>
        </>
      }
    >
      <SubHead>Seamless Narrative Integration</SubHead>
      <Body>
        Sponsors on <em>The Litti Chokha Show</em> are not subjected to jarring commercial breaks; they are
        woven seamlessly into premium content assets backed by high-level systemic access. Our immediate
        production pipeline offers targeted, high-prestige environments for brand integration, allowing
        partners to align with specific themes of governance, healthcare, and regional development.
      </Body>
      <EmberDivider />
      <SubHead>Current &amp; Upcoming Sponsorship Assets</SubHead>
      <ul>
        <BulletItem>
          <strong style={{ color: SIENNA, fontWeight: 700 }}>The Political Profile Series</strong> &mdash; A sequence of cinematic, multi-cam studio
          conversations dissecting governance, policy, and the realities of regional administration. The
          inaugural episode has already been successfully shot featuring prominent regional leadership,
          establishing a formidable benchmark for the visual and intellectual quality of the series.
        </BulletItem>
        <BulletItem>
          <strong style={{ color: SIENNA, fontWeight: 700 }}>The Institutional Documentary Series</strong> &mdash; A dedicated, high-production
          investigative project titled <em>&ldquo;From Referral to Super-Specialty: The Evolution of IGIC
          Patna&rdquo;</em>. This major release features an exclusive, policy-driven segment with Bihar
          Health Minister Nishant Kumar. The documentary tracks the precise operational and political journey
          of how a critical state center successfully scaled into an elite healthcare hub, offering a highly
          prestigious environment for corporate sponsors in the medical, educational, or infrastructure
          sectors.
        </BulletItem>
      </ul>
    </SectionPage>
  );
}

// ── SECTION 6: Brand Synergy Matrix ──────────────────────────────────────────
const MATRIX = [
  {
    benefit: "Availability",
    title: "Exclusive (1 Brand Only)",
    associate: "Limited (Max 2)",
    ecosystem: "Open Placement",
    isHeader: true,
  },
  {
    benefit: "On-Set Co-Branding",
    title: "Primary intro logo, custom physical desk engraving, prominent backdrop asset.",
    associate: 'Dedicated "Powered By" card in intro/outro sequences.',
    ecosystem: "Logo featured on shared partner credit board.",
    isHeader: false,
  },
  {
    benefit: "Organic Integration",
    title: "60-sec custom mid-roll segment delivered natively by the host.",
    associate: "30-sec brand shout-out during standard transitions.",
    ecosystem: "Discrete on-screen digital watermark.",
    isHeader: false,
  },
  {
    benefit: "Documentary Credits",
    title: '"Presented By" in primary opening titles of the IGIC Feature.',
    associate: '"Special Thanks To" in major scrolling credits.',
    ecosystem: "Standard logo credit at conclusion of documentary.",
    isHeader: false,
  },
  {
    benefit: "Digital Synergy",
    title: "Collaborative social media assets, pinned logo, permanent links.",
    associate: "Brand inclusion in promotional shorts, reels, and descriptions.",
    ecosystem: "Inclusion in collective partner appreciation rollouts.",
    isHeader: false,
  },
];

const TIERS = [
  { key: "title" as const, label: "Title Sponsor (Elite)", accent: true },
  { key: "associate" as const, label: "Associate Sponsor", accent: false },
  { key: "ecosystem" as const, label: "Ecosystem Partner", accent: false },
];

function Section6() {
  return (
    <section id="section-06" style={{ borderBottom: `1px solid ${SIENNA}33` }}>
      <PageTopBar />
      <SectionOpener
        num="06"
        title="The Brand Synergy Matrix"
        subtitle="Tailored integration and ROI across three tiers of partnership investment."
      />
      <div className="relative px-4 sm:px-10 py-8" style={{ background: CREAM }}>
        <div className="absolute left-6 top-0 bottom-0 w-px hidden sm:block" style={{ background: `${SAFFRON}55` }} />
        <GolgharDome opacity={0.055} />
        <div className="relative z-10">
          <SubHead>Tailored Integration &amp; ROI</SubHead>
          <Body className="mb-6">
            Our sponsorship architecture is designed to offer maximum commercial leverage at varying levels
            of investment. Whether you are looking for complete ecosystem dominance or targeted brand
            visibility, we provide transparent deliverables that translate directly into market authority
            and audience recall.
          </Body>

          {/* ── Mobile: stacked cards ── */}
          <div className="block md:hidden space-y-4">
            {/* Availability header card */}
            <div style={{ borderRadius: "6px", overflow: "hidden", border: `0.5px solid ${SAFFRON}` }}>
              <div className="px-4 py-2" style={{ background: EMBER }}>
                <CapsLabel color={SAFFRON} className="text-[9px]">Availability</CapsLabel>
              </div>
              <div className="grid grid-cols-3" style={{ background: `${SIENNA}18` }}>
                {TIERS.map(tier => (
                  <div
                    key={tier.key}
                    className="px-3 py-3"
                    style={{
                      borderLeft: tier.accent ? `2px solid ${SAFFRON}` : `0.5px solid ${SAFFRON}33`,
                    }}
                  >
                    <div
                      className="mb-1 text-[8px] tracking-[0.12em] uppercase leading-tight"
                      style={{ fontFamily: MT, color: tier.accent ? SAFFRON : SIENNA }}
                    >
                      {tier.label}
                    </div>
                    <div style={{ fontFamily: IN, fontSize: "11px", color: BODY }}>
                      {MATRIX[0][tier.key]}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefit rows */}
            {MATRIX.slice(1).map((row, i) => (
              <div
                key={i}
                style={{
                  borderRadius: "6px",
                  overflow: "hidden",
                  border: `0.5px solid ${SAFFRON}44`,
                  background: i % 2 === 0 ? CREAM : ALT_CREAM,
                }}
              >
                <div className="px-4 py-2" style={{ background: EMBER }}>
                  <CapsLabel color={OFFWHITE} className="text-[9px]">{row.benefit}</CapsLabel>
                </div>
                <div className="divide-y" style={{ borderColor: `${SAFFRON}33` }}>
                  {TIERS.map(tier => (
                    <div
                      key={tier.key}
                      className="flex gap-3 px-4 py-3"
                      style={{ borderLeft: tier.accent ? `2px solid ${SAFFRON}` : undefined }}
                    >
                      <div
                        className="shrink-0 w-24 text-[8px] tracking-[0.1em] uppercase leading-tight pt-[2px]"
                        style={{ fontFamily: MT, color: tier.accent ? SAFFRON : SIENNA }}
                      >
                        {tier.label}
                      </div>
                      <div style={{ fontFamily: IN, fontSize: "12px", color: BODY, lineHeight: "1.6" }}>
                        {row[tier.key]}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* ── Desktop: full table ── */}
          <div className="hidden md:block" style={{ borderRadius: "6px", overflow: "hidden", border: `0.5px solid ${SAFFRON}` }}>
            <table className="w-full border-collapse">
              <thead>
                <tr style={{ background: EMBER }}>
                  <th
                    className="text-left px-4 py-3 align-top"
                    scope="col"
                    style={{
                      fontFamily: MT, fontSize: "8.5px", letterSpacing: "0.15em",
                      color: OFFWHITE, borderRight: `0.5px solid ${SAFFRON}55`,
                      textTransform: "uppercase",
                    }}
                  >
                    Deliverable / Benefit
                  </th>
                  <th
                    className="text-left px-4 py-3 align-top"
                    scope="col"
                    style={{
                      fontFamily: MT, fontSize: "8.5px", letterSpacing: "0.15em",
                      color: SAFFRON, borderRight: `0.5px solid ${SAFFRON}55`,
                      borderLeft: `2px solid ${SAFFRON}`,
                      textTransform: "uppercase",
                    }}
                  >
                    Title Sponsor (Elite)
                  </th>
                  <th
                    className="text-left px-4 py-3 align-top"
                    scope="col"
                    style={{
                      fontFamily: MT, fontSize: "8.5px", letterSpacing: "0.15em",
                      color: OFFWHITE, borderRight: `0.5px solid ${SAFFRON}55`,
                      textTransform: "uppercase",
                    }}
                  >
                    Associate Sponsor
                  </th>
                  <th
                    className="text-left px-4 py-3 align-top"
                    scope="col"
                    style={{
                      fontFamily: MT, fontSize: "8.5px", letterSpacing: "0.15em",
                      color: OFFWHITE, textTransform: "uppercase",
                    }}
                  >
                    Ecosystem Partner
                  </th>
                </tr>
              </thead>
              <tbody>
                {MATRIX.map((row, i) => {
                  const bg = row.isHeader ? `${SIENNA}22` : i % 2 === 0 ? CREAM : ALT_CREAM;
                  return (
                    <tr key={i} style={{ background: bg, borderBottom: `0.5px solid ${SAFFRON}44` }}>
                      <td
                        className="px-4 py-3 align-top"
                        style={{
                          fontFamily: MT, fontSize: "8.5px", letterSpacing: "0.1em",
                          color: SIENNA, textTransform: "uppercase",
                          borderRight: `0.5px solid ${SAFFRON}33`,
                        }}
                      >
                        {row.benefit}
                      </td>
                      <td
                        className="px-4 py-3 align-top"
                        style={{
                          fontFamily: IN, fontSize: "12px", color: BODY,
                          borderRight: `0.5px solid ${SAFFRON}33`,
                          borderLeft: `2px solid ${SAFFRON}`,
                        }}
                      >
                        {row.isHeader ? <CapsLabel color={SAFFRON}>{row.title}</CapsLabel> : row.title}
                      </td>
                      <td
                        className="px-4 py-3 align-top"
                        style={{ fontFamily: IN, fontSize: "12px", color: BODY, borderRight: `0.5px solid ${SAFFRON}33` }}
                      >
                        {row.isHeader ? <CapsLabel color={SIENNA}>{row.associate}</CapsLabel> : row.associate}
                      </td>
                      <td
                        className="px-4 py-3 align-top"
                        style={{ fontFamily: IN, fontSize: "12px", color: BODY }}
                      >
                        {row.isHeader ? <CapsLabel color={SIENNA}>{row.ecosystem}</CapsLabel> : row.ecosystem}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <PageFooter num={8} />
    </section>
  );
}

// ── SECTION 7: Contact ────────────────────────────────────────────────────────
function Section7() {
  return (
    <section id="section-07" className="relative overflow-hidden" style={{ background: EMBER }}>
      <GrainOverlay opacity={0.09} />
      <MadhubaniPattern opacity={0.05} />
      <div className="relative z-10 flex flex-col items-center text-center px-8 py-16 min-h-[88vh] justify-center">
        <CapsLabel className="block mb-4 text-[10px] tracking-[0.22em]">07</CapsLabel>
        <DisplayTitle size="clamp(30px,5vw,52px)" color={SAFFRON} className="mb-6">
          Initiate the Dialogue
        </DisplayTitle>
        <div className="w-24 h-px mb-7" style={{ background: SAFFRON }} />
        <p
          className="italic max-w-xl mb-8 leading-relaxed"
          style={{ fontFamily: CG, fontSize: "clamp(15px,1.8vw,19px)", color: CREAM }}
        >
          <em>The Litti Chokha Show</em> is currently finalizing its core partnership matrix for the upcoming
          production quarter. We invite forward-thinking brands and institutions to secure their placement
          within our elite content pipeline. Let&rsquo;s collaborate to redefine regional media and
          aggressively scale your commercial footprint across Patna and the broader Bihar ecosystem.
        </p>
        <div className="w-28 my-4" style={{ opacity: 0.72 }}>
          <LittiIllustration className="w-full h-auto" />
        </div>
        <div
          className="mt-8 w-full max-w-3xl grid grid-cols-2 lg:grid-cols-4"
          style={{ border: `0.5px solid ${SAFFRON}44`, borderRadius: "2px" }}
        >
          {[
            {
              label: "Location",
              content: (
                <>
                  <p style={{ fontFamily: IN, fontSize: "13px", color: OFFWHITE, lineHeight: 1.5 }}>Patna, Bihar</p>
                  <p style={{ fontFamily: IN, fontSize: "11px", color: `${OFFWHITE}66`, lineHeight: 1.5 }}>
                    YS Foundation &amp; Media Operations
                  </p>
                </>
              ),
            },
            {
              label: "Email",
              content: (
                <a
                  href="mailto:collabysfoundations@gmail.com"
                  className="transition-opacity hover:opacity-70"
                  style={{
                    fontFamily: IN, fontSize: "12px", color: OFFWHITE,
                    textDecoration: "none", wordBreak: "break-all", lineHeight: 1.6,
                  }}
                >
                  collabysfoundations<wbr />@gmail.com
                </a>
              ),
            },
            {
              label: "Phone",
              content: (
                <>
                  <p style={{ fontFamily: IN, fontSize: "13px", color: OFFWHITE, lineHeight: 1.6 }}>+91 99428 51317</p>
                  <p style={{ fontFamily: IN, fontSize: "13px", color: OFFWHITE, lineHeight: 1.6 }}>+91 70045 63185</p>
                </>
              ),
            },
            {
              label: "Instagram",
              content: (
                <a
                  href="https://www.instagram.com/thelittichokhashow_?igsh=czV6ZGswYXo5aHo0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 transition-opacity hover:opacity-70 min-w-0 w-full"
                  style={{ fontFamily: IN, fontSize: "13px", color: SAFFRON, textDecoration: "none" }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="mt-[2px] shrink-0">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                  <span style={{ overflowWrap: "anywhere", minWidth: 0 }}>@thelittichokhashow_</span>
                </a>
              ),
            },
          ].map((col, i) => (
            <div
              key={i}
              className="flex flex-col px-6 py-5"
              style={{
                borderRight: i < 3 ? `0.5px solid ${SAFFRON}44` : undefined,
                borderBottom: `0.5px solid ${SAFFRON}22`,
              }}
            >
              <CapsLabel color={SAFFRON} className="block mb-3 text-[8.5px] tracking-[0.2em]">
                {col.label}
              </CapsLabel>
              {col.content}
            </div>
          ))}
        </div>
      </div>
      <div
        className="relative z-10 px-10 py-4 flex justify-center"
        style={{ borderTop: `0.5px solid ${SAFFRON}44` }}
      >
        <CapsLabel color={TERRACOTTA} className="text-[9px]">
          YS Foundation &amp; Media Operations &middot; 2026
        </CapsLabel>
      </div>
    </section>
  );
}

// ── Side navigation dots ──────────────────────────────────────────────────────
const NAV = [
  { id: "cover" },
  { id: "toc" },
  { id: "section-01" },
  { id: "section-02" },
  { id: "section-03" },
  { id: "section-04" },
  { id: "section-05" },
  { id: "section-06" },
  { id: "section-07" },
];

function SideNav({ active }: { active: string }) {
  return (
    <nav
      className="fixed left-0 top-0 h-full z-50 hidden md:flex flex-col items-center justify-center gap-3"
      style={{ width: "36px" }}
      aria-label="Document navigation"
    >
      <div
        className="absolute left-1/2 -translate-x-1/2 top-8 bottom-8 w-px"
        style={{ background: `${SAFFRON}33` }}
      />
      {NAV.map(s => (
        <a
          key={s.id}
          href={`#${s.id}`}
          className="relative z-10 rounded-full transition-all duration-200"
          style={{
            width: active === s.id ? "8px" : "5px",
            height: active === s.id ? "8px" : "5px",
            background: active === s.id ? SAFFRON : `${OFFWHITE}33`,
          }}
        />
      ))}
    </nav>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [active, setActive] = useState("cover");

  useEffect(() => {
    const els = NAV.map(s => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { threshold: 0.25 },
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div style={{ background: EMBER }}>
      <SVGDefs />
      <SideNav active={active} />
      <main className="md:ml-9">
        <CoverPage />
        <TableOfContents />
        <Section1 />
        <Section2 />
        <Section3 />
        <Section4 />
        <Section5 />
        <Section6 />
        <Section7 />
      </main>
    </div>
  );
}
