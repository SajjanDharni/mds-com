// Realistic, studio-style SVG illustrations of the electrical products (no image downloads).
// Each kind draws on a soft backdrop with a floor shadow, shaded like a product photo.

const Backdrop = ({ id }) => (
  <>
    <defs>
      <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f5f6f7" />
        <stop offset="1" stopColor="#d2d5d8" />
      </linearGradient>
      <radialGradient id={`${id}-sh`} cx=".5" cy=".5" r=".5">
        <stop offset="0" stopColor="#1c1e21" stopOpacity=".38" />
        <stop offset="1" stopColor="#1c1e21" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#a3a8ad" />
        <stop offset=".18" stopColor="#e6e8ea" />
        <stop offset=".55" stopColor="#c8cbce" />
        <stop offset="1" stopColor="#8d9296" />
      </linearGradient>
      <linearGradient id={`${id}-dark`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2e3338" />
        <stop offset="1" stopColor="#12151a" />
      </linearGradient>
      <linearGradient id={`${id}-screen`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#9be8f2" />
        <stop offset="1" stopColor="#2aa3b8" />
      </linearGradient>
      <linearGradient id={`${id}-copper`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#8a4a1c" />
        <stop offset=".35" stopColor="#e6955a" />
        <stop offset="1" stopColor="#7a3f17" />
      </linearGradient>
      <linearGradient id={`${id}-resin`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#a8651f" />
        <stop offset=".3" stopColor="#f0b25c" />
        <stop offset="1" stopColor="#97561a" />
      </linearGradient>
      <linearGradient id={`${id}-blue`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#b8701a" />
        <stop offset=".35" stopColor="#f7b955" />
        <stop offset="1" stopColor="#a2620f" />
      </linearGradient>
    </defs>
    <ellipse cx="200" cy="290" rx="130" ry="14" fill={`url(#${id}-sh)`} />
  </>
)

// Variable speed drive: wall-mount metal body, display, keypad, vents, cable glands.
function Drive({ id }) {
  return (
    <>
      <rect x="135" y="38" width="130" height="232" rx="8" fill={`url(#${id}-metal)`} stroke="#6f7478" />
      <g fill="#6f7478">
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="150" y={50 + i * 6} width="100" height="2.500" rx="1" />)}
      </g>
      <rect x="148" y="86" width="104" height="118" rx="6" fill={`url(#${id}-dark)`} />
      <rect x="158" y="96" width="84" height="40" rx="3" fill={`url(#${id}-screen)`} stroke="#1c1e21" />
      <text x="200" y="122" textAnchor="middle" fontFamily="ui-monospace,Consolas,monospace" fontSize="20" fontWeight="700" fill="#0b3a48">50.0 Hz</text>
      <circle cx="170" cy="160" r="8" fill="#22a05b" stroke="#0e5a33" />
      <circle cx="200" cy="160" r="8" fill="#d4372f" stroke="#7d1812" />
      <circle cx="230" cy="160" r="8" fill="#5b6b80" stroke="#2e3338" />
      <rect x="160" y="178" width="80" height="14" rx="3" fill="#3c4044" />
      <rect x="156" y="212" width="88" height="14" rx="2" fill="#1c1e21" />
      <text x="200" y="223" textAnchor="middle" fontFamily="ui-sans-serif,Arial" fontSize="9" fontWeight="800" letterSpacing="2" fill="#67e8f9">MDS DRIVE</text>
      <rect x="148" y="236" width="104" height="26" rx="3" fill="#8d9296" />
      <g fill="#2e3338">
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={166 + i * 22} cy="256" r="6" />)}
      </g>
      <g stroke="#14171a" strokeWidth="5" strokeLinecap="round">
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${166 + i * 22} 262v22`} />)}
      </g>
    </>
  )
}

// Soft starter: wide blue-grey housing with display, dials and terminal rows.
function SoftStarter({ id }) {
  return (
    <>
      <rect x="110" y="50" width="180" height="210" rx="10" fill={`url(#${id}-blue)`} stroke="#7a4a0c" />
      <rect x="122" y="62" width="156" height="22" rx="3" fill="#1c1e21" />
      <g fill="#c8cbce" stroke="#6f7478">
        {[0, 1, 2].map((i) => <circle key={i} cx={150 + i * 50} cy="73" r="6" />)}
      </g>
      <g stroke="#6f7478" strokeWidth="1.500">
        {[0, 1, 2].map((i) => <path key={i} d={`M${146 + i * 50} 73h8`} />)}
      </g>
      <rect x="130" y="100" width="140" height="62" rx="5" fill={`url(#${id}-dark)`} />
      <rect x="140" y="108" width="72" height="30" rx="3" fill={`url(#${id}-screen)`} />
      <text x="176" y="130" textAnchor="middle" fontFamily="ui-monospace,Consolas,monospace" fontSize="15" fontWeight="700" fill="#0b3a48">RUN 62A</text>
      <circle cx="238" cy="124" r="14" fill={`url(#${id}-metal)`} stroke="#474b50" />
      <path d="M238 112v10" stroke="#25292d" strokeWidth="3" strokeLinecap="round" />
      <g>
        <circle cx="146" cy="150" r="4" fill="#22a05b" />
        <circle cx="162" cy="150" r="4" fill="#f2b233" />
        <circle cx="178" cy="150" r="4" fill="#d4372f" />
      </g>
      <rect x="130" y="176" width="140" height="22" rx="3" fill="#e6e8ea" />
      <text x="200" y="191" textAnchor="middle" fontFamily="ui-sans-serif,Arial" fontSize="10" fontWeight="800" letterSpacing="2.500" fill="#1c1e21">SS SOFT STARTER</text>
      <rect x="122" y="224" width="156" height="22" rx="3" fill="#1c1e21" />
      <g fill="#c8cbce" stroke="#6f7478">
        {[0, 1, 2].map((i) => <circle key={i} cx={150 + i * 50} cy="235" r="6" />)}
      </g>
      <g stroke="#14171a" strokeWidth="5" strokeLinecap="round">
        {[0, 1, 2].map((i) => <path key={i} d={`M${150 + i * 50} 246v32`} />)}
      </g>
    </>
  )
}

// Cast-resin dry-type transformer: laminated core, three resin coils, steel base.
function Transformer({ id }) {
  return (
    <>
      <rect x="70" y="250" width="260" height="14" rx="2" fill={`url(#${id}-dark)`} />
      <circle cx="92" cy="272" r="8" fill="#25292d" stroke="#14171a" />
      <circle cx="308" cy="272" r="8" fill="#25292d" stroke="#14171a" />
      <rect x="82" y="62" width="236" height="22" rx="3" fill={`url(#${id}-metal)`} stroke="#6f7478" />
      <rect x="82" y="228" width="236" height="22" rx="3" fill={`url(#${id}-metal)`} stroke="#6f7478" />
      <g stroke="#6f7478" strokeWidth="1">
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M82 ${68 + i * 4}h236M82 ${234 + i * 4}h236`} />)}
      </g>
      {[0, 1, 2].map((i) => {
        const x = 98 + i * 76
        return (
          <g key={i}>
            <rect x={x} y="84" width="56" height="144" rx="10" fill={`url(#${id}-resin)`} stroke="#7a4410" />
            <g stroke="#7a4410" strokeOpacity=".5">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <path key={k} d={`M${x + 3} ${100 + k * 16}h50`} />)}
            </g>
            <rect x={x + 18} y="40" width="20" height="24" rx="3" fill={`url(#${id}-copper)`} stroke="#5d2f0e" />
            <circle cx={x + 28} cy="50" r="4" fill="#3a2410" />
            <rect x={x + 22} y="64" width="12" height="20" fill="#8d9296" />
          </g>
        )
      })}
    </>
  )
}

// Oil-filled transformer: finned steel tank, conservator and porcelain bushings.
function OilTransformer({ id }) {
  return (
    <>
      <rect x="84" y="262" width="232" height="14" rx="2" fill={`url(#${id}-dark)`} />
      <g fill={`url(#${id}-metal)`} stroke="#6f7478">
        {[0, 1, 2, 3].map((i) => <rect key={i} x={70 + i * 11} y="128" width="8" height="120" rx="4" />)}
        {[0, 1, 2, 3].map((i) => <rect key={i} x={289 + i * 11} y="128" width="8" height="120" rx="4" />)}
      </g>
      <rect x="114" y="112" width="172" height="150" rx="4" fill={`url(#${id}-metal)`} stroke="#6f7478" strokeWidth="1.500" />
      <rect x="106" y="100" width="188" height="14" rx="3" fill={`url(#${id}-metal)`} stroke="#6f7478" />
      {[0, 1, 2].map((i) => {
        const x = 140 + i * 42
        return (
          <g key={i}>
            <rect x={x - 3} y="52" width="6" height="48" fill="#8d9296" />
            {[0, 1, 2, 3].map((k) => <ellipse key={k} cx={x} cy={62 + k * 10} rx="11" ry="4" fill={`url(#${id}-resin)`} stroke="#7a4410" />)}
            <circle cx={x} cy="50" r="5" fill={`url(#${id}-copper)`} stroke="#5d2f0e" />
          </g>
        )
      })}
      <path d="M270 100V70" stroke="#6f7478" strokeWidth="5" />
      <rect x="246" y="40" width="82" height="32" rx="16" fill={`url(#${id}-metal)`} stroke="#6f7478" />
      <rect x="150" y="150" width="100" height="40" rx="3" fill="#e6e8ea" stroke="#8d9296" />
      <text x="200" y="174" textAnchor="middle" fontFamily="ui-sans-serif,Arial" fontSize="10" fontWeight="800" letterSpacing="2" fill="#1c1e21">ONAN</text>
      <circle cx="144" cy="226" r="11" fill="#e6e8ea" stroke="#474b50" strokeWidth="2" />
      <path d="M144 226l5-6" stroke="#d4372f" strokeWidth="2" strokeLinecap="round" />
      <rect x="236" y="232" width="30" height="12" rx="3" fill="#25292d" />
    </>
  )
}

// Control panel / MCC: tall cabinet with double doors, meters, lamps and louvres.
function Panel({ id }) {
  return (
    <>
      <rect x="100" y="270" width="200" height="12" rx="2" fill={`url(#${id}-dark)`} />
      <rect x="104" y="22" width="192" height="248" rx="6" fill={`url(#${id}-metal)`} stroke="#6f7478" strokeWidth="1.500" />
      <path d="M200 30v232" stroke="#6f7478" strokeWidth="2" />
      <rect x="116" y="38" width="76" height="56" rx="3" fill={`url(#${id}-dark)`} stroke="#1c1e21" />
      <rect x="122" y="44" width="64" height="44" rx="2" fill={`url(#${id}-screen)`} />
      <path d="M130 78l12-14 10 8 12-18 10 12" stroke="#0b3a48" strokeWidth="2.500" fill="none" strokeLinejoin="round" />
      <g>
        <circle cx="232" cy="52" r="8" fill="#22a05b" stroke="#0e5a33" />
        <circle cx="258" cy="52" r="8" fill="#f2b233" stroke="#8a6212" />
        <circle cx="284" cy="52" r="8" fill="#d4372f" stroke="#7d1812" />
      </g>
      <g fill="#1c1e21">
        <circle cx="232" cy="92" r="9" fill={`url(#${id}-dark)`} stroke="#c8cbce" />
        <circle cx="262" cy="92" r="9" fill={`url(#${id}-dark)`} stroke="#c8cbce" />
      </g>
      <rect x="226" y="114" width="60" height="36" rx="3" fill="#e6e8ea" stroke="#8d9296" />
      <text x="256" y="137" textAnchor="middle" fontFamily="ui-sans-serif,Arial" fontSize="9" fontWeight="800" letterSpacing="2" fill="#1c1e21">MDS</text>
      <rect x="180" y="150" width="6" height="40" rx="3" fill="#25292d" />
      <rect x="214" y="150" width="6" height="40" rx="3" fill="#25292d" />
      <rect x="116" y="110" width="76" height="130" rx="3" fill="none" stroke="#8d9296" />
      <rect x="208" y="160" width="76" height="80" rx="3" fill="none" stroke="#8d9296" />
      <g stroke="#6f7478" strokeWidth="2">
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M124 ${204 + i * 7}h60M216 ${212 + i * 5}h60`} />)}
      </g>
    </>
  )
}

// Line reactor: laminated three-leg core with copper coils and terminals.
function Option({ id }) {
  return (
    <>
      <rect x="86" y="236" width="228" height="14" rx="2" fill={`url(#${id}-dark)`} />
      <rect x="96" y="70" width="208" height="166" rx="6" fill={`url(#${id}-metal)`} stroke="#6f7478" />
      <g stroke="#6f7478" strokeWidth="1" strokeOpacity=".8">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M96 ${78 + i * 4}h208`} />)}
      </g>
      {[0, 1, 2].map((i) => {
        const x = 112 + i * 62
        return (
          <g key={i}>
            <rect x={x} y="104" width="52" height="102" rx="8" fill={`url(#${id}-copper)`} stroke="#5d2f0e" />
            <g stroke="#5d2f0e" strokeOpacity=".55">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => <path key={k} d={`M${x + 2} ${110 + k * 9.500}h48`} />)}
            </g>
            <rect x={x + 18} y="206" width="16" height="22" fill="#8d9296" />
            <circle cx={x + 26} cy="222" r="5" fill="#c8cbce" stroke="#6f7478" />
          </g>
        )
      })}
      <rect x="150" y="48" width="100" height="22" rx="3" fill="#e6e8ea" stroke="#8d9296" />
      <text x="200" y="63" textAnchor="middle" fontFamily="ui-sans-serif,Arial" fontSize="10" fontWeight="800" letterSpacing="2" fill="#1c1e21">3% REACTOR</text>
    </>
  )
}

const kinds = { drive: Drive, softstarter: SoftStarter, transformer: Transformer, oiltransformer: OilTransformer, panel: Panel, option: Option }

export default function ProductImage({ kind = 'drive', className = '' }) {
  const Art = kinds[kind] ?? Drive
  const id = `pi-${kind}`
  return (
    <svg className={className} viewBox="0 0 400 320" aria-hidden="true">
      <Backdrop id={id} />
      <Art id={id} />
    </svg>
  )
}
