import type { VisualKey } from "@/content/types";

/**
 * Hand-drawn abstractions of each product. Every value shown is invented for
 * this site. Nothing here is a capture of, or derived from, a live system.
 */

const INK = "#17150f";
const MUTED = "#6f6a5f";
const FAINT = "#9a948a";
const RULE = "#d3ccc0";
const ACCENT = "#b0442a";
const PAPER = "#faf8f5";

function Frame({
  children,
  viewBox,
  label,
}: {
  children: React.ReactNode;
  viewBox: string;
  label: string;
}) {
  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-label={label}
      className="w-full h-auto block"
      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
    >
      {children}
    </svg>
  );
}

/* ------------------------------------------------------------------ atlas */

function AtlasVisual() {
  const steps = [
    { n: "01", t: "Identify", s: "Bike ID in" },
    { n: "02", t: "Resolve", s: "Real bike record" },
    { n: "03", t: "Detect", s: "Drive system" },
    { n: "04", t: "Connect", s: "OEM tool lifecycle" },
    { n: "05", t: "File", s: "Report to identity" },
  ];

  return (
    <Frame
      viewBox="0 0 900 420"
      label="Diagnostic lifecycle: a bike identifier resolves to a real bike record, the drive system is detected, the manufacturer tool lifecycle runs, and the report is filed back against the bike identity."
    >
      <rect width="900" height="420" fill={PAPER} />

      {/* identity spine */}
      <line x1="60" y1="128" x2="840" y2="128" stroke={RULE} strokeWidth="1" />
      <text x="60" y="52" fill={FAINT} fontSize="11" letterSpacing="1.6">
        DIAGNOSTIC LIFECYCLE
      </text>

      {steps.map((s, i) => {
        const x = 60 + i * 172;
        const isLast = i === steps.length - 1;
        return (
          <g key={s.n}>
            <circle
              cx={x}
              cy={128}
              r={isLast ? 7 : 5}
              fill={isLast ? ACCENT : INK}
            />
            {i > 0 && (
              <line
                x1={x - 172 + 12}
                y1="128"
                x2={x - 12}
                y2="128"
                stroke={INK}
                strokeWidth="1"
              />
            )}
            <text x={x - 2} y="96" fill={FAINT} fontSize="10" letterSpacing="1.4">
              {s.n}
            </text>
            <text
              x={x - 2}
              y="166"
              fill={INK}
              fontSize="15"
              fontFamily="Georgia, serif"
            >
              {s.t}
            </text>
            <text x={x - 2} y="186" fill={MUTED} fontSize="11">
              {s.s}
            </text>
          </g>
        );
      })}

      {/* the loop back to identity */}
      <path
        d="M 748 140 C 748 250, 60 250, 60 142"
        fill="none"
        stroke={ACCENT}
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <text x="404" y="268" fill={ACCENT} fontSize="11" textAnchor="middle" letterSpacing="1.2">
        THE REPORT BELONGS TO THE BIKE, NOT THE LAPTOP
      </text>

      {/* drive systems */}
      <text x="60" y="326" fill={FAINT} fontSize="11" letterSpacing="1.6">
        DRIVE SYSTEMS IN THE LIFECYCLE
      </text>
      {["Bosch", "Shimano", "Yamaha", "Specialized", "TQ", "FIT"].map((d, i) => (
        <g key={d}>
          <rect
            x={60 + i * 108}
            y={342}
            width="96"
            height="30"
            fill="none"
            stroke={RULE}
          />
          <text
            x={108 + i * 108}
            y={361}
            fill={MUTED}
            fontSize="11"
            textAnchor="middle"
          >
            {d}
          </text>
        </g>
      ))}
    </Frame>
  );
}

/* --------------------------------------------------------------- identity */

function IdentityVisual() {
  const options = [
    { name: "Photograph at intake", score: 158 },
    { name: "Reconcile second capture", score: 146 },
    { name: "Confidence model", score: 131 },
    { name: "Format validation rules", score: 118 },
    { name: "Automated reading (OCR)", score: 103 },
  ];
  const max = 175;

  return (
    <Frame
      viewBox="0 0 900 420"
      label="A weighted decision matrix scoring five options out of 175. Photograph at intake scores highest at 158; automated reading scores lowest at 103 and was recommended against."
    >
      <rect width="900" height="420" fill={PAPER} />
      <text x="60" y="52" fill={FAINT} fontSize="11" letterSpacing="1.6">
        WEIGHTED DECISION MATRIX · SCORED OUT OF {max}
      </text>

      {options.map((o, i) => {
        const y = 96 + i * 56;
        const w = (o.score / max) * 500;
        const last = i === options.length - 1;
        return (
          <g key={o.name}>
            <text x="60" y={y + 4} fill={last ? ACCENT : INK} fontSize="13" fontFamily="Georgia, serif">
              {o.name}
            </text>
            <rect x="340" y={y - 11} width="500" height="15" fill="none" stroke={RULE} />
            <rect
              x="340"
              y={y - 11}
              width={w}
              height="15"
              fill={last ? "none" : INK}
              stroke={last ? ACCENT : "none"}
              strokeDasharray={last ? "3 3" : undefined}
            />
            <text
              x={348 + w}
              y={y + 1}
              fill={last ? ACCENT : MUTED}
              fontSize="11"
            >
              {o.score}
            </text>
          </g>
        );
      })}

      <line x1="60" y1="352" x2="840" y2="352" stroke={RULE} />
      <text x="60" y="380" fill={ACCENT} fontSize="12" fontFamily="Georgia, serif">
        Ranked last, and recommended against.
      </text>
      <text x="60" y="400" fill={MUTED} fontSize="11">
        Most of its value comes from storing the photograph, not from reading it.
      </text>
    </Frame>
  );
}

/* ------------------------------------------------------------ procurement */

function ProcurementVisual() {
  const lanes = [
    { role: "Mechanic", act: "Raises request against a bike" },
    { role: "Procurement", act: "Validates, sources, orders" },
    { role: "Supplier", act: "Confirms, ships, invoices" },
    { role: "Finance", act: "Matches PO to invoice" },
    { role: "Workshop lead", act: "Sees what is blocked" },
  ];

  return (
    <Frame
      viewBox="0 0 900 440"
      label="Five personas across one order lifecycle, with every supplier conversation linking back to the purchase order, bike, shipment and invoice."
    >
      <rect width="900" height="440" fill={PAPER} />
      <text x="60" y="46" fill={FAINT} fontSize="11" letterSpacing="1.6">
        ONE ORDER LIFECYCLE · FIVE PERSONAS
      </text>

      {lanes.map((l, i) => {
        const y = 84 + i * 54;
        return (
          <g key={l.role}>
            <line x1="60" y1={y + 20} x2="840" y2={y + 20} stroke={RULE} />
            <text x="60" y={y} fill={INK} fontSize="13" fontFamily="Georgia, serif">
              {l.role}
            </text>
            <text x="250" y={y} fill={MUTED} fontSize="11.5">
              {l.act}
            </text>
            <circle cx={720 + i * 22} cy={y - 5} r="4" fill={i === 0 ? ACCENT : INK} />
          </g>
        );
      })}

      <rect x="60" y="366" width="780" height="52" fill="none" stroke={ACCENT} strokeDasharray="3 4" />
      <text x="76" y="390" fill={ACCENT} fontSize="12" fontFamily="Georgia, serif">
        Every supplier conversation auto-links to its order
      </text>
      <text x="76" y="408" fill={MUTED} fontSize="11">
        purchase order · bike · shipment · invoice, so a dispute is a record, not a recollection
      </text>
    </Frame>
  );
}

/* ------------------------------------------------------------ marketplace */

function MarketplaceVisual() {
  return (
    <Frame
      viewBox="0 0 900 420"
      label="Identity-first storefront: a frame number is entered before browsing, and the catalogue re-scopes to parts that fit that bike, with fitment shown on every card."
    >
      <rect width="900" height="420" fill={PAPER} />
      <text x="60" y="46" fill={FAINT} fontSize="11" letterSpacing="1.6">
        IDENTITY FIRST, CATALOGUE SECOND
      </text>

      {/* the gate */}
      <rect x="60" y="72" width="320" height="52" fill="none" stroke={INK} />
      <text x="78" y="94" fill={FAINT} fontSize="10" letterSpacing="1.4">
        FRAME NUMBER
      </text>
      <text x="78" y="113" fill={INK} fontSize="14" fontFamily="Georgia, serif">
        WBX·4471·22·NL
      </text>
      <path d="M 392 98 L 424 98 M 416 92 L 424 98 L 416 104" stroke={ACCENT} fill="none" strokeWidth="1.2" />

      <rect x="440" y="72" width="400" height="52" fill="none" stroke={ACCENT} />
      <text x="458" y="94" fill={FAINT} fontSize="10" letterSpacing="1.4">
        CATALOGUE RE-SCOPED
      </text>
      <text x="458" y="113" fill={ACCENT} fontSize="14" fontFamily="Georgia, serif">
        parts that fit this bike only
      </text>

      {/* cards */}
      {[
        { n: "Chainring 38T", f: "Fits" },
        { n: "Brake pads, resin", f: "Fits" },
        { n: "Display harness", f: "Fits" },
        { n: "Battery cradle", f: "Check" },
      ].map((c, i) => {
        const x = 60 + i * 200;
        const check = c.f === "Check";
        return (
          <g key={c.n}>
            <rect x={x} y="176" width="180" height="140" fill="none" stroke={RULE} />
            <rect x={x + 16} y="196" width="148" height="56" fill="#f3efe9" />
            <text x={x + 16} y="278" fill={INK} fontSize="12.5" fontFamily="Georgia, serif">
              {c.n}
            </text>
            <rect
              x={x + 16}
              y="290"
              width={check ? 52 : 40}
              height="17"
              fill="none"
              stroke={check ? FAINT : ACCENT}
            />
            <text
              x={x + 24}
              y="302"
              fill={check ? MUTED : ACCENT}
              fontSize="9.5"
              letterSpacing="1"
            >
              {c.f.toUpperCase()}
            </text>
          </g>
        );
      })}

      <text x="60" y="360" fill={FAINT} fontSize="11" letterSpacing="1.6">
        CHECKOUT
      </text>
      {["Basket", "Details", "Confirm"].map((s, i) => (
        <g key={s}>
          <circle cx={60 + i * 120} cy="386" r="5" fill={INK} />
          {i < 2 && (
            <line x1={72 + i * 120} y1="386" x2={168 + i * 120} y2="386" stroke={RULE} />
          )}
          <text x={78 + i * 120} y="390" fill={MUTED} fontSize="11.5">
            {s}
          </text>
        </g>
      ))}
      <text x="500" y="390" fill={MUTED} fontSize="11">
        no account required
      </text>
    </Frame>
  );
}

/* --------------------------------------------------------------- pipeline */

function PipelineVisual() {
  const stages = [
    { s: "Open", n: 23 },
    { s: "Pending", n: 11 },
    { s: "Ordered", n: 8 },
    { s: "Delivered", n: 50 },
  ];

  return (
    <Frame
      viewBox="0 0 900 400"
      label="A four-stage request lifecycle, open, pending, ordered, delivered, visible in one shared view to both the person who raised the request and the person buying."
    >
      <rect width="900" height="400" fill={PAPER} />
      <text x="60" y="46" fill={FAINT} fontSize="11" letterSpacing="1.6">
        ONE SHARED QUEUE
      </text>

      {stages.map((st, i) => {
        const x = 60 + i * 200;
        const last = i === stages.length - 1;
        return (
          <g key={st.s}>
            <rect
              x={x}
              y="80"
              width="176"
              height="96"
              fill="none"
              stroke={last ? ACCENT : RULE}
            />
            <text x={x + 16} y="108" fill={FAINT} fontSize="10" letterSpacing="1.4">
              {String(i + 1).padStart(2, "0")}
            </text>
            <text
              x={x + 16}
              y="136"
              fill={last ? ACCENT : INK}
              fontSize="16"
              fontFamily="Georgia, serif"
            >
              {st.s}
            </text>
            <text x={x + 16} y="160" fill={MUTED} fontSize="11">
              {st.n} at snapshot
            </text>
            {i < stages.length - 1 && (
              <path
                d={`M ${x + 180} 128 L ${x + 196} 128 M ${x + 190} 123 L ${x + 196} 128 L ${x + 190} 133`}
                stroke={INK}
                fill="none"
                strokeWidth="1"
              />
            )}
          </g>
        );
      })}

      <line x1="60" y1="228" x2="840" y2="228" stroke={RULE} />

      <text x="60" y="266" fill={INK} fontSize="13" fontFamily="Georgia, serif">
        Requester
      </text>
      <text x="60" y="286" fill={MUTED} fontSize="11">
        mobile intake · sees status without asking
      </text>

      <text x="640" y="266" fill={INK} fontSize="13" fontFamily="Georgia, serif" textAnchor="start">
        Buyer
      </text>
      <text x="640" y="286" fill={MUTED} fontSize="11">
        works the queue, sorted by urgency
      </text>

      <path
        d="M 160 300 C 160 340, 700 340, 700 302"
        fill="none"
        stroke={ACCENT}
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <text x="430" y="362" fill={ACCENT} fontSize="11.5" textAnchor="middle" letterSpacing="1.1">
        SAME RECORD, BOTH SIDES, WHICH IS WHAT KILLS THE STATUS-CHASING
      </text>
    </Frame>
  );
}

/* ----------------------------------------------------------------- export */

const VISUALS: Record<VisualKey, () => React.JSX.Element> = {
  atlas: AtlasVisual,
  identity: IdentityVisual,
  procurement: ProcurementVisual,
  marketplace: MarketplaceVisual,
  pipeline: PipelineVisual,
};

export default function CaseVisual({ name }: { name: VisualKey }) {
  const Component = VISUALS[name];
  return <Component />;
}
