export const purposeArt = [
  // Mission: target with rising line
  <>
    <circle className="ia-line ia-faint" cx="170" cy="86" r="68" />
    <circle className="ia-line" cx="170" cy="86" r="44" />
    <circle className="ia-fill ia-beat" cx="170" cy="86" r="18" />
    <path className="ia-draw" d="M28 146l44-30 30 12 68-42" />
    <path className="ia-flow" d="M170 86L282 30" />
    <circle className="ia-fill ia-pulse" cx="282" cy="30" r="9" />
  </>,
  // Vision: connected network
  <>
    <path className="ia-flow" d="M160 86L56 40M160 86L60 136M160 86L264 36M160 86L268 134" />
    <g className="ia-float">
      <path className="ia-fill" d="M108 86q52-48 104 0q-52 48-104 0z" />
      <circle className="ia-spark" cx="160" cy="86" r="14" />
    </g>
    <circle className="ia-fill ia-pulse" cx="56" cy="40" r="11" />
    <circle className="ia-fill ia-pulse d1" cx="60" cy="136" r="11" />
    <circle className="ia-fill ia-pulse d2" cx="264" cy="36" r="11" />
    <circle className="ia-fill ia-pulse d1" cx="268" cy="134" r="11" />
  </>,
];

export const industryCards = [
  { href: "/contact", title: "Fintech", text: "Secure, clear money experiences", art: (
    <>
      <rect className="ia-fill" x="46" y="44" width="140" height="90" rx="14" />
      <path className="ia-line" d="M46 68h140M64 112h34M110 112h18" />
      <path className="ia-draw" d="M160 140l32-30 22 14 56-62" />
      <path className="ia-line" d="M248 62h22v22" />
      <g className="ia-float"><circle className="ia-line" cx="220" cy="42" r="18" /><path className="ia-line" d="M220 33v18" /></g>
      <circle className="ia-fill ia-pulse" cx="274" cy="126" r="10" />
    </>
  ) },
  { href: "/contact", title: "Healthcare", text: "Simple journeys for patients and clinics", art: (
    <>
      <path className="ia-line ia-faint" d="M20 96h280" />
      <path className="ia-draw" d="M20 96h70l14-34 20 70 18-52 12 16h50l12-22 14 22h70" />
      <path className="ia-fill ia-beat" d="M232 74c-30-20-34-44-16-48 8-2 14 3 16 8 2-5 8-10 16-8 18 4 14 28-16 48z" />
      <g className="ia-float"><rect className="ia-line" x="48" y="26" width="34" height="34" rx="9" /><path className="ia-line" d="M65 34v18M56 43h18" /></g>
    </>
  ) },
  { href: "/projects/glow-theory", title: "Retail & e-commerce", text: "Stores that are simple to shop", art: (
    <>
      <path className="ia-fill" d="M112 62h72l-7 76h-58z" />
      <path className="ia-line" d="M132 62a16 18 0 0 1 32 0" />
      <path className="ia-draw" d="M56 128l26-26 18 14 42-40" />
      <path className="ia-flow" d="M150 92L246 38M150 92L280 82M150 92L256 134" />
      <circle className="ia-fill ia-pulse" cx="246" cy="38" r="8" />
      <circle className="ia-fill ia-pulse d1" cx="280" cy="82" r="8" />
      <circle className="ia-fill ia-pulse d2" cx="256" cy="134" r="8" />
    </>
  ) },
  { href: "/contact", title: "Real estate", text: "Listings that turn views into enquiries", art: (
    <>
      <path className="ia-line" d="M40 146h240" />
      <path className="ia-fill" d="M70 146V74h60v72zM142 146V42h66v104zM220 146V92l28-22 28 22v54z" />
      <path className="ia-line" d="M86 92h10M106 92h10M86 114h10M106 114h10M158 64h10M182 64h10M158 90h10M182 90h10M158 116h10M182 116h10" />
      <g className="ia-float"><path className="ia-line" d="M100 56s-14-13-14-23a14 14 0 0 1 28 0c0 10-14 23-14 23z" /><circle className="ia-spark" cx="100" cy="33" r="5" /></g>
    </>
  ) },
  { href: "/projects/marketai", title: "Enterprise SaaS", text: "Dashboards and tools teams can rely on", art: (
    <>
      <rect className="ia-line" x="56" y="28" width="208" height="120" rx="12" />
      <path className="ia-line ia-faint" d="M56 52h208M104 52v96" />
      <path className="ia-line" d="M70 70h20M70 88h20M70 106h20" />
      <rect className="ia-fill ia-pulse" x="120" y="104" width="22" height="30" rx="4" />
      <rect className="ia-fill ia-pulse d1" x="152" y="88" width="22" height="46" rx="4" />
      <rect className="ia-fill ia-pulse d2" x="184" y="72" width="22" height="62" rx="4" />
      <path className="ia-draw" d="M122 92l40-20 30 6 52-24" />
      <circle className="ia-fill ia-beat" cx="244" cy="54" r="8" />
    </>
  ) },
    { href: "/contact", title: "Logistics & mobility", text: "Tracking and operations made visible", art: (
    <>
      {/* route */}
      <path className="ia-flow" d="M40 44C90 8 130 60 180 34S240 20 268 40" />
      <circle className="ia-fill ia-pulse" cx="40" cy="44" r="7" />

      {/* destination pin */}
      <g className="ia-float">
        <path className="ia-fill" d="M278 64s-16-16-16-29a16 16 0 0 1 32 0c0 13-16 29-16 29z" />
        <circle className="ia-spark" cx="278" cy="35" r="5" />
      </g>

      {/* road and speed lines */}
      <path className="ia-flow" d="M20 148h280" />
      <path className="ia-line ia-faint" d="M24 82h34M14 100h44M30 118h28" />

      {/* truck */}
      <g className="ia-drive">
        <rect className="ia-fill" x="76" y="66" width="106" height="60" rx="8" />
        <path className="ia-line" d="M96 84h38M96 98h62" />
        <path className="ia-fill" d="M190 82h34l26 26v18h-60z" />
        <path className="ia-line" d="M200 92h20l14 14h-34z" />
        <circle className="ia-wheel" cx="112" cy="132" r="14" />
        <circle className="ia-wheel" cx="220" cy="132" r="14" />
      </g>
    </>
  ) },
    { href: "/contact", title: "Travel & Hospitality", text: "Booking and guest journeys made easy", art: (
    <>
      <path className="ia-line" d="M40 146h240" />
      <rect className="ia-fill" x="112" y="70" width="96" height="76" rx="10" />
      <path className="ia-line" d="M138 70V52h44v18M136 70v76M184 70v76" />
      <g className="ia-float"><path className="ia-line" d="M222 40l52-20-20 46-10-18z" /></g>
      <circle className="ia-spark ia-pulse" cx="72" cy="48" r="10" />
    </>
  ) },
  { href: "/contact", title: "Agriculture", text: "Clearer insight from field to harvest", art: (
    <>
      <path className="ia-line" d="M40 146h240M160 146V62" />
      <path className="ia-fill" d="M160 106c-34 0-50-18-52-42 30 0 50 14 52 42z" />
      <path className="ia-fill" d="M160 86c2-30 22-46 52-46-2 28-20 46-52 46z" />
      <g className="ia-float"><circle className="ia-spark" cx="254" cy="38" r="14" /></g>
      <rect className="ia-fill ia-pulse" x="64" y="122" width="24" height="24" rx="4" />
      <rect className="ia-fill ia-pulse d1" x="232" y="122" width="24" height="24" rx="4" />
    </>
  ) },
];
