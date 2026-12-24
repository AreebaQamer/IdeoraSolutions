import { og } from "../../utils/svgOrigin";

// ---------- Scene 2: writer on a laptop at night ----------
const STARS = [[352, 52], [378, 78], [402, 44], [436, 66], [498, 48], [512, 92], [366, 112], [420, 96], [488, 120], [344, 140]];

const SKYLINE = [[322, 168, 22, 32], [346, 150, 18, 50], [366, 174, 26, 26], [394, 140, 20, 60], [416, 166, 24, 34], [442, 154, 18, 46], [462, 176, 28, 24], [492, 146, 20, 54], [514, 168, 16, 32]];

export default function SceneWriter() {
  return (
    <svg className="aq-scene" viewBox="0 0 560 440" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sbSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A1030" /><stop offset="1" stopColor="#24357A" /></linearGradient>
        <linearGradient id="sbSweater" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFB08A" /><stop offset="1" stopColor="#E0533C" /></linearGradient>
        <linearGradient id="sbSkin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#DDA37C" /><stop offset="1" stopColor="#B97F5A" /></linearGradient>
        <linearGradient id="sbDesk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--sc-desk-a)" }} />
          <stop offset="1" style={{ stopColor: "var(--sc-desk-b)" }} />
        </linearGradient>
        <linearGradient id="sbSpill" gradientUnits="userSpaceOnUse" x1="326" y1="0" x2="130" y2="0"><stop offset="0" stopColor="#34E3D6" stopOpacity="0.32" /><stop offset="1" stopColor="#34E3D6" stopOpacity="0" /></linearGradient>
        <linearGradient id="sbCone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC15E" stopOpacity="0.38" /><stop offset="1" stopColor="#FFC15E" stopOpacity="0" /></linearGradient>
        <radialGradient id="sbMoon" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFF3D0" stopOpacity="0.55" /><stop offset="100%" stopColor="#FFF3D0" stopOpacity="0" /></radialGradient>
        <radialGradient id="sbHalo" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFC15E" stopOpacity="0.30" /><stop offset="100%" stopColor="#FFC15E" stopOpacity="0" /></radialGradient>
        <filter id="sbShadow" x="-20%" y="-20%" width="140%" height="170%"><feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#000" floodOpacity="0.35" /></filter>
        <clipPath id="sbWin"><rect x="318" y="30" width="210" height="170" rx="14" /></clipPath>
      </defs>

      <ellipse cx="400" cy="210" rx="180" ry="130" fill="url(#sbHalo)" className="aq-sc-pulse" />
      <ellipse cx="290" cy="414" rx="250" ry="12" className="aq-sc-floor" />

      {/* window */}
      <rect x="312" y="24" width="222" height="182" rx="18" fill="#1B2036" stroke="rgba(255,255,255,0.14)" />
      <g clipPath="url(#sbWin)">
        <rect x="318" y="30" width="210" height="170" fill="url(#sbSky)" />
        <circle cx="470" cy="80" r="46" fill="url(#sbMoon)" className="aq-sc-pulse" />
        <circle cx="470" cy="80" r="17" fill="#FFF3D0" />
        <circle cx="464" cy="75" r="3" fill="#E9DDB5" />
        <circle cx="476" cy="86" r="2" fill="#E9DDB5" />
        {STARS.map((s, i) => (
          <circle key={i} className="aq-p-twinkle" cx={s[0]} cy={s[1]} r={i % 3 === 0 ? 1.8 : 1.2} fill="#fff" style={{ animationDelay: i * 0.4 + "s" }} />
        ))}
        <circle className="aq-p-shoot" cx="404" cy="58" r="1.6" fill="#fff" />
        {SKYLINE.map((b, i) => (
          <g key={i}>
            <rect x={b[0]} y={200 - b[3]} width={b[2]} height={b[3]} fill="#0E1636" />
            <rect className="aq-p-twinkle" x={b[0] + 4} y={200 - b[3] + 8} width="3" height="4" fill="#FFC15E" style={{ animationDelay: i * 0.7 + "s" }} />
            <rect className="aq-p-twinkle" x={b[0] + b[2] - 8} y={200 - b[3] + 18} width="3" height="4" fill="#FFC15E" style={{ animationDelay: i * 0.5 + 0.3 + "s" }} />
          </g>
        ))}
        <rect x="318" y="114" width="210" height="1.5" fill="rgba(255,255,255,0.06)" />
      </g>
      <line x1="423" y1="30" x2="423" y2="200" stroke="#1B2036" strokeWidth="4" />
      <rect x="306" y="200" width="234" height="8" rx="4" fill="url(#sbDesk)" />

      {/* desk legs */}
      <rect x="196" y="314" width="10" height="98" rx="3" className="aq-sc-desk" />
      <rect x="520" y="314" width="10" height="98" rx="3" className="aq-sc-desk" />

      {/* chair */}
      <rect x="36" y="236" width="16" height="108" rx="8" className="aq-sc-chair" />
      <rect x="44" y="342" width="126" height="12" rx="6" className="aq-sc-chair" />
      <rect x="102" y="352" width="8" height="38" className="aq-sc-chair" />
      <rect x="62" y="388" width="88" height="8" rx="4" className="aq-sc-chair" />
      <circle cx="70" cy="402" r="5" className="aq-sc-chair" />
      <circle cx="142" cy="402" r="5" className="aq-sc-chair" />

      {/* legs */}
      <line x1="94" y1="334" x2="178" y2="332" strokeWidth="22" strokeLinecap="round" style={{ stroke: "var(--sc-pants)" }} />
      <line x1="178" y1="332" x2="184" y2="392" strokeWidth="18" strokeLinecap="round" style={{ stroke: "var(--sc-pants)" }} />
      <rect x="170" y="390" width="50" height="13" rx="6.5" fill="#34E3D6" />
      <rect x="170" y="398" width="50" height="4" rx="2" fill="#fff" opacity="0.35" />

      {/* neck */}
      <rect x="98" y="204" width="14" height="30" rx="6" fill="#B97F5A" />

      {/* torso */}
      <g className="aq-pv aq-p-breathe" style={og(98, 344)}>
        <path d="M 70 344 C 62 304 66 258 86 236 C 98 224 124 226 132 246 C 140 272 134 308 126 344 Z" fill="url(#sbSweater)" />
        <path d="M 78 306 C 75 282 79 262 88 248" stroke="#fff" strokeOpacity="0.22" strokeWidth="8" strokeLinecap="round" fill="none" />
        <path d="M 92 234 q 12 12 28 6" stroke="#B93E2A" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>

      {/* head */}
      <g className="aq-pv aq-p-head" style={og(106, 220)}>
        <ellipse cx="97" cy="171" rx="13" ry="17" fill="#17131E" />
        <ellipse cx="113" cy="184" rx="22" ry="25" fill="url(#sbSkin)" />
        <ellipse cx="93" cy="187" rx="5" ry="7" fill="#C98E69" />
        <path d="M 88 176 C 86 150 112 142 130 150 C 140 154 142 164 140 170 C 130 160 112 160 96 172 Z" fill="#17131E" />
        <path d="M 96 192 C 98 216 128 220 136 198 C 132 206 124 210 114 208 C 106 206 100 200 96 192 Z" fill="#17131E" />
        <path d="M 121 199 q 4 2 9 0" stroke="#7A3E2E" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M 120 173 q 7 -4 14 -1" stroke="#17131E" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <ellipse className="aq-sc-eye" cx="127" cy="181" rx="3" ry="3.6" fill="#1B2036" />
        <circle cx="128" cy="180" r="0.9" fill="#fff" />
        <path d="M 135 184 q 4 5 0 8" stroke="#9A6444" strokeWidth="2" fill="none" strokeLinecap="round" />
        <ellipse cx="128" cy="186" rx="14" ry="18" fill="#34E3D6" className="aq-p-facelight" />
      </g>

      {/* desk top */}
      <rect x="150" y="300" width="392" height="16" rx="5" fill="url(#sbDesk)" filter="url(#sbShadow)" />
      <rect x="152" y="300" width="388" height="2" rx="1" fill="#fff" opacity="0.2" />

      {/* lamp light on the desk */}
      <polygon className="aq-sc-pulse" points="462,222 504,222 548,300 430,300" fill="url(#sbCone)" />

      {/* screen glow spilling onto the writer */}
      <polygon className="aq-sc-pulse" points="326,178 304,294 128,262 132,168" fill="url(#sbSpill)" />

      {/* laptop */}
      <rect x="190" y="291" width="118" height="8" rx="3" fill="#2E3558" />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} className="aq-sc-key" style={{ animationDelay: ((i * 0.13) % 1) + "s" }} x={198 + i * 12} y="293" width="8" height="3" rx="1" />
      ))}
      <polygon points="302,296 313,296 340,176 329,174" fill="#3A4270" stroke="rgba(255,255,255,0.16)" />
      <line x1="302" y1="295" x2="329" y2="175" stroke="#34E3D6" strokeWidth="1.6" className="aq-sc-pulse" />
      <circle cx="323" cy="238" r="7" fill="#34E3D6" opacity="0.9" className="aq-sc-pulse" />

      {/* books, mug, plant, lamp */}
      <rect x="352" y="288" width="66" height="12" rx="2" fill="#FF7A68" />
      <rect x="356" y="276" width="58" height="12" rx="2" fill="#FFC15E" />
      <rect x="350" y="264" width="68" height="12" rx="2" fill="#34D399" />
      <rect x="354" y="268" width="60" height="2" rx="1" fill="#fff" opacity="0.35" />

      <rect x="436" y="274" width="24" height="26" rx="5" fill="#E9EEF8" />
      <rect x="439" y="277" width="4" height="20" rx="2" fill="#fff" opacity="0.6" />
      <path d="M 460 280 q 10 2 0 14" stroke="#E9EEF8" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path className="aq-sc-steam" d="M 443 268 q -4 -6 0 -12" stroke="#99A0C2" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path className="aq-sc-steam aq-sc-steam-2" d="M 452 268 q -4 -6 0 -12" stroke="#99A0C2" strokeWidth="2" fill="none" strokeLinecap="round" />

      <rect x="522" y="284" width="18" height="15" rx="3" fill="#4F8CFF" />
      <g className="aq-sc-leaf">
        <path d="M 531 284 C 524 270 520 266 518 258 C 526 262 531 270 531 284 Z" fill="#34D399" />
        <path d="M 531 284 C 536 268 542 264 546 258 C 538 262 533 272 531 284 Z" fill="#1FB58A" />
        <path d="M 531 284 C 529 266 531 256 531 250 C 535 258 534 272 531 284 Z" fill="#5BE3B0" />
      </g>

      <ellipse cx="494" cy="299" rx="18" ry="4" fill="#2E3558" />
      <polyline points="494,298 506,238 470,212" fill="none" stroke="#99A0C2" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="448,206 480,196 490,224 456,232" fill="#FFC15E" />
      <polygon points="456,232 490,224 488,228 458,236" fill="#FFE29A" className="aq-sc-pulse" />

      {/* arms (upper arm static, forearm types) */}
      <line x1="112" y1="248" x2="138" y2="296" stroke="#D9573F" strokeWidth="17" strokeLinecap="round" />
      <circle cx="138" cy="296" r="8.5" fill="#D9573F" />
      <g className="aq-pv aq-p-forearm" style={og(138, 296)}>
        <line x1="138" y1="296" x2="204" y2="291" stroke="#E8694F" strokeWidth="14" strokeLinecap="round" />
        <rect x="194" y="283" width="9" height="16" rx="3.5" fill="#B93E2A" />
        <g className="aq-sc-hand"><ellipse cx="214" cy="291" rx="9" ry="7" fill="#C98E69" /></g>
        <g className="aq-sc-hand aq-sc-hand-2"><ellipse cx="224" cy="293" rx="6" ry="4.5" fill="#B97F5A" /></g>
      </g>
    </svg>
  );
}
