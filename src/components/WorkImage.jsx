// Detailed CAD illustrations for the "our work" case studies, styled like an AutoCAD model-space
// window (dark canvas, layer colours, UCS icon, crosshair, tabs, command line). Pure SVG.

// AutoCAD-style layer colours
const CY = '#e8e8e8' // white: primary object lines and text
const AM = '#ffe14d' // yellow
const TX = '#ffffff'
const GR = '#3ddc6a' // green: dimensions / motors
const RD = '#ff4d4d' // red: centre lines
const CN = '#2fd8ff' // cyan: equipment

const T = ({ x, y, size = 8, anchor = 'start', fill = TX, weight = 400, children }) => (
  <text x={x} y={y} stroke="none" fontSize={size} textAnchor={anchor} fill={fill} fontWeight={weight} fontFamily="ui-monospace,Consolas,monospace">
    {children}
  </text>
)

// Sheet frame: grid, border, title block.
function Sheet({ id, title, sheet, scale = 'NTS', cx = 600, cy = 322, children }) {
  return (
    <>
      <defs>
        <pattern id={`${id}-g`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" stroke="#ffffff" strokeOpacity=".035" />
        </pattern>
        <marker id={`${id}-a`} markerWidth="7" markerHeight="7" refX="3.500" refY="3.500" orient="auto-start-reverse">
          <path d="M0 3.500l7-2.500v5z" fill={GR} />
        </marker>
      </defs>
      <rect width="640" height="480" fill="#1f2124" />
      <rect width="640" height="434" fill={`url(#${id}-g)`} />
      <rect x="10" y="10" width="620" height="420" stroke={CY} strokeOpacity=".7" />
      <rect x="16" y="16" width="608" height="408" stroke={CY} strokeOpacity=".35" />
      <g stroke={CY} strokeOpacity=".6">
        <rect x="396" y="378" width="228" height="46" />
        <path d="M396 394h228M396 410h228M510 378v46M570 394v30" />
      </g>
      <T x="402" y="389" size="7" fill={CY}>PROJECT: ELECTRICAL</T>
      <T x="402" y="405" size="8" weight={700}>{title}</T>
      <T x="402" y="420" size="6.500" fill={CY}>DRAWN: MDS</T>
      <T x="516" y="405" size="6.500" fill={CY}>SCALE: {scale}</T>
      <T x="516" y="420" size="6.500" fill={CY}>REV: C</T>
      <T x="576" y="420" size="7" weight={700}>{sheet}</T>
      {children}
      {/* crosshair cursor with pickbox */}
      <path d={`M16 ${cy}H624M${cx} 16V424`} stroke="#fff" strokeOpacity=".3" strokeWidth=".7" />
      <rect x={cx - 3} y={cy - 3} width="6" height="6" stroke="#fff" strokeOpacity=".7" />
      {/* UCS icon */}
      <g strokeWidth="1.400">
        <path d="M28 418h28" stroke={RD} />
        <path d="M28 418V390" stroke={GR} />
        <path d="M56 418l-5-2.500v5z" fill={RD} stroke="none" />
        <path d="M28 390l-2.500 5h5z" fill={GR} stroke="none" />
        <rect x="26" y="416" width="4" height="4" stroke="#fff" />
      </g>
      <T x="60" y="421" size="7" fill={RD}>X</T>
      <T x="25" y="386" size="7" fill={GR}>Y</T>
      {/* model/layout tabs + command line */}
      <rect y="434" width="640" height="46" fill="#1b1d20" />
      <path d="M0 434.500H640" stroke="#3c4044" />
      <rect x="8" y="438" width="46" height="14" fill="#33373b" />
      <T x="31" y="448" size="7.500" anchor="middle">Model</T>
      <T x="72" y="448" size="7.500" fill="#8f949a">Layout1</T>
      <T x="116" y="448" size="9" fill="#8f949a">+</T>
      <T x="632" y="448" size="7" anchor="end" fill="#8f949a">2418.5342, 1297.2201, 0.0000    MODEL</T>
      <rect x="8" y="456" width="624" height="18" fill="#111315" stroke="#3c4044" />
      <T x="14" y="468" size="7.500" fill="#bfc3c8">Command: _REGEN   Regenerating model.   Command:</T>
    </>
  )
}

// 1) Substation single-line diagram
function Sld({ id }) {
  const feeders = [70, 150, 210, 390, 450, 560]
  const drives = new Set([210, 390])
  return (
    <Sheet id={id} title="SUBSTATION SINGLE-LINE" sheet="E-001">
      <g stroke={CY} strokeWidth="1.600" fill="none">
        {[120, 480].map((x) => (
          <g key={x}>
            <path d={`M${x} 40v30M${x} 82v22M${x} 156v34`} />
            <rect x={x - 6} y="70" width="12" height="12" />
            <circle cx={x} cy="116" r="13" stroke={CN} />
            <circle cx={x} cy="132" r="13" stroke={CN} />
            <path d={`M${x - 20} 40h40`} strokeWidth="2.500" />
          </g>
        ))}
        {feeders.map((x) => (
          <g key={x}>
            <path d={`M${x} 190v24M${x} 226v${drives.has(x) ? 8 : 34}`} />
            <rect x={x - 6} y="214" width="12" height="12" />
            {drives.has(x) ? (
              <>
                <rect x={x - 14} y="234" width="28" height="22" stroke={CN} />
                <path d={`M${x - 8} 247q4-8 8 0t8 0`} stroke={AM} />
                <path d={`M${x} 256v14`} />
                <circle cx={x} cy="284" r="14" stroke={GR} />
              </>
            ) : (
              <circle cx={x} cy="284" r="14" stroke={GR} />
            )}
          </g>
        ))}
        <path d="M44 190H590" stroke={AM} strokeWidth="4" />
        <rect x="294" y="184" width="12" height="12" fill="#1c1e21" />
        <path d="M300 196v14M300 210l5 5-5 5" strokeWidth="1.200" />
      </g>
      <g>
        {feeders.map((x, i) => (
          <T key={x} x={x} y="236" size="7" anchor="middle" fill={CY}>{drives.has(x) ? '' : `F${i + 1}`}</T>
        ))}
        {feeders.map((x) => <T key={`m${x}`} x={x} y="287" size="9" anchor="middle" weight={700}>M</T>)}
        {feeders.map((x, i) => <T key={`l${x}`} x={x} y="312" size="7" anchor="middle">{`PUMP ${i + 1}`}</T>)}
        <T x="130" y="48" size="8" weight={700}>11 kV INCOMER 1</T>
        <T x="490" y="48" size="8" weight={700}>11 kV INCOMER 2</T>
        <T x="138" y="112" size="7">T1</T>
        <T x="138" y="124" size="6.500" fill={CY}>1600 kVA</T>
        <T x="498" y="112" size="7">T2</T>
        <T x="498" y="124" size="6.500" fill={CY}>1600 kVA</T>
        <T x="46" y="182" size="8" fill={AM} weight={700}>415 V MAIN BUSBAR – 3200 A</T>
        <T x="300" y="240" size="6.500" anchor="middle" fill={CY}>BUS COUPLER</T>
        <T x="210" y="268" size="6.500" anchor="middle" fill={AM}>VSD</T>
        <T x="390" y="268" size="6.500" anchor="middle" fill={AM}>VSD</T>
      </g>
      {/* legend */}
      <g transform="translate(36 0)">
      <g stroke={CY} strokeWidth="1.200" fill="none">
        <rect x="32" y="352" width="196" height="64" strokeOpacity=".5" />
        <rect x="42" y="364" width="9" height="9" />
        <circle cx="47" cy="388" r="6" />
        <circle cx="47" cy="400" r="6" />
        <rect x="122" y="362" width="18" height="12" />
        <circle cx="131" cy="394" r="7" />
      </g>
      <T x="58" y="372" size="7">CIRCUIT BREAKER</T>
      <T x="58" y="396" size="7">TRANSFORMER</T>
      <T x="148" y="372" size="7">VSD</T>
      <T x="148" y="397" size="7">MOTOR</T>
      </g>
    </Sheet>
  )
}

// 2) VSD pump-circuit schematic
function Schematic({ id }) {
  const ph = [80, 112, 144]
  const rungs = [70, 118, 166, 214, 262]
  return (
    <Sheet id={id} title="PUMP VSD SCHEMATIC" sheet="E-014">
      <g stroke={CY} strokeWidth="1.500" fill="none">
        {ph.map((x, i) => (
          <g key={x}>
            <path d={`M${x} 52V78M${x} 92V120M${x} 134V168M${x} 190V214M${x} 266V300`} />
            <rect x={x - 5} y="78" width="10" height="14" />
            <path d={`M${x - 5} 92l10-14`} strokeWidth="1" />
            <path d={`M${x} 120l-6 8M${x} 134v-6`} />
            <path d={`M${x} 168q5 3 0 6t0 6t0 6t0 4`} stroke={AM} />
            <T x={x} y="46" size="8" anchor="middle" weight={700}>{`L${i + 1}`}</T>
            <T x={x + 9} y="296" size="7" fill={AM}>{['U', 'V', 'W'][i]}</T>
          </g>
        ))}
        <rect x="62" y="214" width="100" height="52" strokeWidth="2" stroke={CN} />
        <path d="M70 250q8-14 16 0t16 0t16 0" stroke={AM} />
        <circle cx="112" cy="336" r="22" strokeWidth="2" stroke={GR} />
        <path d="M112 300v14" />
        <path d="M60 140H168" strokeDasharray="3 3" strokeOpacity=".6" />
        <path d="M60 106H168" strokeDasharray="3 3" strokeOpacity=".6" />
      </g>
      <T x="112" y="233" size="9" anchor="middle" weight={700}>VSD</T>
      <T x="112" y="260" size="6.500" anchor="middle" fill={CY}>Q1  55 kW</T>
      <T x="112" y="340" size="9" anchor="middle" weight={700}>M 3~</T>
      <T x="174" y="88" size="7">MCCB</T>
      <T x="174" y="126" size="7">K1</T>
      <T x="174" y="180" size="7" fill={AM}>LINE REACTOR</T>
      <T x="174" y="312" size="7" fill={CY}>MOTOR 55 kW</T>

      {/* control ladder */}
      <g stroke={CY} strokeWidth="1.500" fill="none">
        <path d="M250 50V320M560 50V320" strokeWidth="2" />
        {rungs.map((y) => <path key={y} d={`M250 ${y}H560`} />)}
        {/* rung 1: start/stop/coil */}
        <path d="M292 62v16M300 62v16M293 62l8 16" />
        <path d="M352 62v16M360 62v16" />
        <rect x="480" y="62" width="26" height="16" />
        {/* rung 2: selector / contact */}
        <path d="M300 110v16M308 110v16" />
        <path d="M400 110v16M408 110v16" />
        <circle cx="500" cy="118" r="10" />
        {/* rung 3: fault relay + lamp */}
        <path d="M300 158v16M308 158v16M301 174l8-16" />
        <circle cx="500" cy="166" r="10" />
        <path d="M494 160l12 12M506 160l-12 12" />
        {/* rung 4: analogue signal */}
        <rect x="300" y="206" width="48" height="16" />
        <path d="M348 214H470" strokeDasharray="4 3" stroke={AM} />
        <rect x="470" y="206" width="52" height="16" stroke={AM} />
        {/* rung 5: run output */}
        <path d="M300 254v16M308 254v16M300 270l8-16" />
        <rect x="480" y="254" width="26" height="16" />
      </g>
      <T x="320" y="60" size="7" fill={CY}>S1 START</T>
      <T x="372" y="60" size="7" fill={CY}>S2 STOP</T>
      <T x="484" y="58" size="7" fill={AM}>K1 COIL</T>
      <T x="304" y="108" size="7" fill={CY}>HAND/AUTO</T>
      <T x="404" y="108" size="7" fill={CY}>PS1</T>
      <T x="466" y="100" size="7">DRIVE READY</T>
      <T x="304" y="156" size="7" fill={CY}>K1.1</T>
      <T x="466" y="148" size="7">H1 FAULT</T>
      <T x="304" y="204" size="7" fill={CY}>PT1 4–20 mA</T>
      <T x="474" y="203" size="7" fill={AM}>VSD AI1</T>
      <T x="304" y="252" size="7" fill={CY}>RUN</T>
      <T x="484" y="250" size="7" fill={AM}>K2</T>
      <T x="256" y="334" size="7" fill={CY}>CONTROL: 24 V DC</T>
      <T x="256" y="346" size="7" fill={CY}>REF: E-013 / E-015</T>
    </Sheet>
  )
}

// 3) MCC general-arrangement elevation
function Ga({ id }) {
  const cols = [0, 1, 2, 3]
  const rows = [0, 1, 2, 3, 4, 5]
  return (
    <Sheet id={id} title="MCC GENERAL ARRANGEMENT" sheet="E-021" scale="1:20">
      <g stroke={CY} strokeWidth="1.500" fill="none">
        <rect x="56" y="54" width="328" height="296" strokeWidth="2.200" stroke={CN} />
        <path d="M220 44V362" stroke={RD} strokeDasharray="10 3 2 3" strokeWidth="1" />
        <rect x="52" y="350" width="336" height="10" fill="#2a2d30" />
        {cols.map((c) =>
          rows.map((r) => {
            const x = 60 + c * 80
            const y = 58 + r * 48
            const n = r * 4 + c + 1
            return (
              <g key={`${c}-${r}`}>
                <rect x={x} y={y} width="76" height="44" strokeOpacity=".8" />
                <rect x={x + 6} y={y + 6} width="10" height="10" stroke={AM} />
                <circle cx={x + 62} cy={y + 12} r="4" fill={r % 2 ? '#22a05b' : '#d4372f'} stroke="none" />
                <path d={`M${x + 56} ${y + 24}v12`} strokeWidth="3" />
                <path d={`M${x + 6} ${y + 26}h36M${x + 6} ${y + 33}h28`} strokeOpacity=".5" />
                <T x={x + 20} y={y + 14} size="7" fill={CY}>{`F${String(n).padStart(2, '0')}`}</T>
              </g>
            )
          })
        )}
        {/* dimensions */}
        <g stroke={GR} strokeWidth="1" markerStart={`url(#${id}-a)`} markerEnd={`url(#${id}-a)`}>
          <path d="M56 38H384" />
          <path d="M408 54V350" />
          <path d="M420 350V54" opacity="0" />
        </g>
        <path d="M56 32v-6M384 32v-6M402 54h12M402 350h12" strokeWidth="1" stroke={GR} />
      </g>
      <T x="220" y="34" size="8" anchor="middle" fill={GR}>1600</T>
      <T x="418" y="205" size="8" fill={GR}>2200</T>

      {/* side view */}
      <g stroke={CY} strokeWidth="1.500" fill="none">
        <rect x="470" y="54" width="70" height="296" strokeWidth="2.200" stroke={CN} />
        <path d="M470 90h70M470 130h70M470 170h70M470 210h70M470 250h70M470 290h70" strokeOpacity=".5" />
        <rect x="466" y="350" width="78" height="10" fill="#2a2d30" />
        <path d="M470 38H540" markerStart={`url(#${id}-a)`} markerEnd={`url(#${id}-a)`} strokeWidth="1" stroke={GR} />
        <circle cx="570" cy="80" r="11" stroke={AM} />
        <path d="M570 69v22M559 80h22" stroke={AM} strokeWidth="1" />
      </g>
      <T x="505" y="34" size="8" anchor="middle" fill={GR}>800</T>
      <T x="505" y="372" size="7" anchor="middle" fill={CY}>SIDE ELEVATION</T>
      <T x="570" y="104" size="7" anchor="middle" fill={AM}>SECTION A–A</T>

      {/* notes */}
      <g transform="translate(36 0)">
      <T x="32" y="378" size="7" fill={AM} weight={700}>NOTES</T>
      <T x="32" y="390" size="6.500">1. FORM 4B SEGREGATION</T>
      <T x="32" y="400" size="6.500">2. BUSBAR 3200 A, 50 kA / 1 s</T>
      <T x="32" y="410" size="6.500">3. TOP CABLE ENTRY</T>
      <T x="200" y="390" size="6.500">24 × FEEDER COMPARTMENTS</T>
      <T x="200" y="400" size="6.500">STARTERS: DOL / STAR-DELTA / SOFT / VSD</T>
      </g>
    </Sheet>
  )
}

const kinds = { sld: Sld, schematic: Schematic, ga: Ga }

export default function WorkImage({ kind = 'sld', className = '' }) {
  const Art = kinds[kind] ?? Sld
  return (
    <svg className={className} viewBox="0 0 640 480" aria-hidden="true" fill="none">
      <Art id={`wi-${kind}`} />
    </svg>
  )
}
