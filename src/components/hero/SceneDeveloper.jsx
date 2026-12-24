import { og } from "../../utils/svgOrigin";

// ===== HERO STAGE: two human-character scenes that cross-fade back to back =====
const SCREEN_LINES = [
  { x: 0, segs: [[26, "k"], [58, "p"], [34, "s"]] },
  { x: 12, segs: [[18, "p"], [64, "f"], [28, "p"]] },
  { x: 12, segs: [[44, "c"], [52, "c"]] },
  { x: 24, segs: [[22, "k"], [40, "p"], [46, "s"]] },
  { x: 12, segs: [[30, "f"], [20, "p"]] },
  { x: 0, segs: [[12, "p"]] },
  { x: 0, segs: [[34, "k"], [48, "s"], [22, "p"]] },
  { x: 12, segs: [[56, "f"], [30, "p"]] },
  { x: 24, segs: [[26, "s"], [38, "p"], [40, "c"]] },
  { x: 12, segs: [[16, "k"], [60, "p"]] },
  { x: 0, segs: [[12, "p"]] },
  { x: 0, segs: [[40, "k"], [36, "f"]] },
];

// ---------- Scene 1: developer building a product ----------
export default function SceneDeveloper() {
  return (
    <svg className="aq-scene" viewBox="0 0 560 440" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="saFrame" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4A5490" /><stop offset="1" stopColor="#141829" /></linearGradient>
        <linearGradient id="saScreen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#121838" /><stop offset="1" stopColor="#090C1B" /></linearGradient>
        <linearGradient id="saHoodie" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8FB8FF" /><stop offset="1" stopColor="#2459C9" /></linearGradient>
        <linearGradient id="saHair" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4A3566" /><stop offset="1" stopColor="#1B1230" /></linearGradient>
        <linearGradient id="saSkin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F8D3AE" /><stop offset="1" stopColor="#E9B28A" /></linearGradient>
        <linearGradient id="saDesk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--sc-desk-a)" }} />
          <stop offset="1" style={{ stopColor: "var(--sc-desk-b)" }} />
        </linearGradient>
        <linearGradient id="saGlare" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.22" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <radialGradient id="saGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#34E3D6" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#4F8CFF" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#4F8CFF" stopOpacity="0" />
        </radialGradient>
        <filter id="saBlur"><feGaussianBlur stdDeviation="8" /></filter>
        <filter id="saShadow" x="-20%" y="-20%" width="140%" height="170%"><feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#000" floodOpacity="0.35" /></filter>
        <clipPath id="saScreenClip"><rect x="309" y="129" width="182" height="126" rx="5" /></clipPath>
        <clipPath id="saCodeClip"><rect x="331" y="146" width="160" height="100" /></clipPath>
      </defs>

      <ellipse cx="400" cy="190" rx="165" ry="120" fill="url(#saGlow)" className="aq-sc-pulse" />
      <ellipse cx="290" cy="414" rx="250" ry="12" className="aq-sc-floor" />

      {/* desk legs */}
      <rect x="214" y="314" width="10" height="98" rx="3" className="aq-sc-desk" />
      <rect x="500" y="314" width="10" height="98" rx="3" className="aq-sc-desk" />

      {/* chair */}
      <rect x="60" y="232" width="16" height="110" rx="8" className="aq-sc-chair" />
      <rect x="68" y="338" width="126" height="12" rx="6" className="aq-sc-chair" />
      <rect x="126" y="348" width="8" height="42" className="aq-sc-chair" />
      <rect x="86" y="388" width="88" height="8" rx="4" className="aq-sc-chair" />
      <circle cx="94" cy="402" r="5" className="aq-sc-chair" />
      <circle cx="166" cy="402" r="5" className="aq-sc-chair" />

      {/* legs */}
      <line x1="124" y1="330" x2="214" y2="328" strokeWidth="22" strokeLinecap="round" style={{ stroke: "var(--sc-pants)" }} />
      <line x1="214" y1="328" x2="219" y2="390" strokeWidth="18" strokeLinecap="round" style={{ stroke: "var(--sc-pants)" }} />
      <rect x="206" y="388" width="48" height="13" rx="6.5" fill="#FF7A68" />
      <rect x="206" y="396" width="48" height="4" rx="2" fill="#fff" opacity="0.35" />

      {/* neck */}
      <rect x="128" y="198" width="14" height="32" rx="6" fill="#E3AE86" />

      {/* torso */}
      <g className="aq-pv aq-p-breathe" style={og(124, 340)}>
        <ellipse cx="112" cy="226" rx="20" ry="11" fill="#2F5FB8" />
        <path d="M 98 340 C 90 300 94 254 112 232 C 124 218 150 220 158 240 C 166 266 160 304 152 340 Z" fill="url(#saHoodie)" />
        <path d="M 104 304 C 101 280 105 258 114 242" stroke="#fff" strokeOpacity="0.2" strokeWidth="8" strokeLinecap="round" fill="none" />
        <path d="M 142 236 q 4 20 2 36" stroke="#fff" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M 148 238 q 5 20 3 38" stroke="#fff" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>

      {/* head */}
      <g className="aq-pv aq-p-head" style={og(136, 216)}>
        <circle cx="124" cy="172" r="28" fill="url(#saHair)" />
        <circle cx="106" cy="148" r="12" fill="url(#saHair)" />
        <ellipse cx="141" cy="178" rx="22" ry="25" fill="url(#saSkin)" />
        <ellipse cx="127" cy="182" rx="5" ry="7" fill="#EBB88F" />
        <path d="M 118 168 C 120 146 150 140 162 160 C 150 156 138 158 130 172 Z" fill="url(#saHair)" />
        <path d="M 148 167 q 7 -4 14 -1" stroke="#1B1230" strokeWidth="2" strokeLinecap="round" fill="none" />
        <ellipse className="aq-sc-eye" cx="154" cy="175" rx="3" ry="3.6" fill="#1B2036" />
        <circle cx="155" cy="174" r="0.9" fill="#fff" />
        <circle cx="154" cy="175" r="9" fill="rgba(255,255,255,0.08)" stroke="#34E3D6" strokeWidth="2" />
        <path d="M 145 175 L 128 177" stroke="#34E3D6" strokeWidth="2" strokeLinecap="round" />
        <path d="M 163 178 q 4 5 0 8" stroke="#C98A68" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M 150 192 q 5 4 11 0" stroke="#B86A4B" strokeWidth="2" strokeLinecap="round" fill="none" />
        <circle cx="150" cy="186" r="5" fill="#FF8F7A" opacity="0.25" />
        <path d="M 124 170 C 112 134 164 128 166 158" stroke="#34E3D6" strokeWidth="5" fill="none" strokeLinecap="round" />
        <rect x="119" y="173" width="13" height="20" rx="6.5" fill="#34E3D6" />
        <rect x="121" y="176" width="3" height="12" rx="1.5" fill="#fff" opacity="0.5" />
        <text className="aq-sc-note" x="100" y="140" fontSize="13" fill="#34E3D6">♪</text>
        <text className="aq-sc-note" x="88" y="150" fontSize="10" fill="#4F8CFF" style={{ animationDelay: "1.4s" }}>♫</text>
      </g>

      {/* desk top */}
      <rect x="190" y="298" width="340" height="16" rx="5" fill="url(#saDesk)" filter="url(#saShadow)" />
      <rect x="192" y="298" width="336" height="2" rx="1" fill="#fff" opacity="0.2" />
      <ellipse cx="400" cy="300" rx="115" ry="7" fill="#34E3D6" opacity="0.25" filter="url(#saBlur)" className="aq-sc-pulse" />

      {/* keyboard */}
      <rect x="222" y="290" width="106" height="9" rx="3" className="aq-sc-kb" />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} className="aq-sc-key" style={{ animationDelay: ((i * 0.17) % 1) + "s" }} x={227 + i * 12} y="293" width="8" height="4" rx="1" />
      ))}

      {/* monitor */}
      <rect x="392" y="260" width="16" height="40" className="aq-sc-stand" />
      <rect x="366" y="294" width="68" height="6" rx="3" className="aq-sc-stand" />
      <rect x="300" y="120" width="200" height="144" rx="10" fill="url(#saFrame)" stroke="rgba(255,255,255,0.14)" filter="url(#saShadow)" />
      <g clipPath="url(#saScreenClip)">
        <rect x="309" y="129" width="182" height="126" fill="url(#saScreen)" />
        <rect x="309" y="129" width="182" height="16" fill="#171E42" />
        <circle cx="319" cy="137" r="3" fill="#FF7A68" />
        <circle cx="330" cy="137" r="3" fill="#FFC15E" />
        <circle cx="341" cy="137" r="3" fill="#34D399" />
        <text x="356" y="140" fontFamily="JetBrains Mono, monospace" fontSize="7" fill="#99A0C2">App.jsx</text>
        <rect x="309" y="145" width="22" height="101" fill="#0D1230" />
        <rect x="331" y="230" width="160" height="14" fill="#34E3D6" opacity="0.07" />
        <g clipPath="url(#saCodeClip)">
          <g className="aq-sc-scroll">
            {[0, 1].map((copy) =>
              SCREEN_LINES.map((ln, i) => {
                const y = 152 + (copy * SCREEN_LINES.length + i) * 14;
                let cx = 338 + ln.x;
                return (
                  <g key={copy + "-" + i}>
                    <rect x="316" y={y} width="8" height="4" rx="2" fill="#3A4272" />
                    {ln.segs.map((sg, j) => {
                      const rx = cx;
                      cx += sg[0] + 6;
                      return <rect key={j} x={rx} y={y} width={sg[0]} height="5" rx="2.5" className={"aq-sc-" + sg[1]} />;
                    })}
                  </g>
                );
              })
            )}
          </g>
        </g>
        <rect className="aq-sc-cursor" x="338" y="232" width="5" height="10" fill="#34E3D6" />
        <rect x="309" y="246" width="182" height="9" fill="#171E42" />
        <circle cx="318" cy="250.5" r="2" fill="#34D399" className="aq-sc-pulse" />
        <text x="324" y="253" fontFamily="JetBrains Mono, monospace" fontSize="5.5" fill="#99A0C2">running · localhost:3000</text>
        <polygon className="aq-sc-glare" points="309,129 362,129 322,255 309,255" fill="url(#saGlare)" />
      </g>

      {/* mug + steam */}
      <rect x="462" y="274" width="24" height="26" rx="5" fill="#FFC15E" />
      <rect x="465" y="277" width="4" height="20" rx="2" fill="#fff" opacity="0.35" />
      <path d="M 486 280 q 10 2 0 14" stroke="#FFC15E" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path className="aq-sc-steam" d="M 469 268 q -4 -6 0 -12" stroke="#99A0C2" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path className="aq-sc-steam aq-sc-steam-2" d="M 478 268 q -4 -6 0 -12" stroke="#99A0C2" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* plant */}
      <rect x="508" y="284" width="18" height="15" rx="3" fill="#FF7A68" />
      <g className="aq-sc-leaf">
        <path d="M 517 284 C 510 270 506 266 504 258 C 512 262 517 270 517 284 Z" fill="#34D399" />
        <path d="M 517 284 C 522 268 528 264 532 258 C 524 262 519 272 517 284 Z" fill="#1FB58A" />
        <path d="M 517 284 C 515 266 517 256 517 250 C 521 258 520 272 517 284 Z" fill="#5BE3B0" />
      </g>

      {/* arms (upper arm static, forearm taps) */}
      <line x1="138" y1="244" x2="162" y2="292" stroke="#3D74E6" strokeWidth="17" strokeLinecap="round" />
      <circle cx="162" cy="292" r="8.5" fill="#3D74E6" />
      <g className="aq-pv aq-p-forearm" style={og(162, 292)}>
        <line x1="162" y1="292" x2="236" y2="289" stroke="#4F8CFF" strokeWidth="14" strokeLinecap="round" />
        <rect x="226" y="281" width="9" height="16" rx="3.5" fill="#2F5FB8" />
        <g className="aq-sc-hand"><ellipse cx="246" cy="289" rx="9" ry="7" fill="#F2C6A0" /></g>
        <g className="aq-sc-hand aq-sc-hand-2"><ellipse cx="256" cy="291" rx="6" ry="4.5" fill="#E8B88F" /></g>
      </g>
    </svg>
  );
}
