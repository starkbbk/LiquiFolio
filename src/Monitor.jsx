import { useId } from 'react'
import './Monitor.css'

const titles = ['FlowCron', 'Multiset Descent', 'ToolBoxHub']
const views = ['Workflow', 'Lean 4', 'Audio']
const colors = ['#afa4ff', '#ffae64', '#63e6d5']

function TitleBar({ index }) {
  return (
    <>
      <rect width="720" height="59" fill="#182136" />
      <path d="M0 59H720" stroke="#36445d" />
      <circle cx="29" cy="30" r="7" fill="#ff796b" />
      <circle cx="52" cy="30" r="7" fill="#ffc165" />
      <circle cx="75" cy="30" r="7" fill="#65d3a1" />
      <text x="360" y="39" textAnchor="middle" fontSize="26" fontWeight="750">{titles[index]}</text>
      <text x="693" y="37" textAnchor="end" className="monitor-mono" fill={colors[index]}>{views[index]}</text>
    </>
  )
}

function ActionNode({ x, y, name, tint, children }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-56" y="-44" width="112" height="98" rx="23" fill={tint} opacity=".48"/>
      <rect x="-56" y="-49" width="112" height="98" rx="23" fill="#121930" />
      <rect x="-56" y="-49" width="112" height="98" rx="23" fill={tint} fillOpacity=".13" stroke={tint} strokeWidth="2.5" />
      <g className="monitor-icon" style={{animationDelay: (x+y)/1800+'s'}} fill="none" stroke={tint} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </g>
      <text className="monitor-label" y="83" fontSize="24" textAnchor="middle" fontWeight="700">{name}</text>
    </g>
  )
}

function Wire({ d, tint, delay }) {
  return (
    <g fill="none" stroke={tint}>
      <path d={d} opacity=".13" strokeWidth="11" />
      <path d={d} opacity=".76" strokeWidth="3" />
      <path d={d} pathLength="100" className="monitor-signal" style={{ animationDelay: delay }} />
    </g>
  )
}

function Workflow({ id }) {
  return (
    <>
      <defs>
        <pattern id={id} width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r="1.7" fill="#546382" opacity=".48" />
        </pattern>
      </defs>
      <rect y="60" width="720" height="336" fill={`url(#${id})`} />
      <Wire d="M164 210H273" tint="#a597ff" delay="-1.6s" />
      <Wire d="M385 193C466 193 453 133 538 133" tint="#76adff" delay="-.44s" />
      <Wire d="M385 227C466 227 453 286 538 286" tint="#56e0d5" delay="-.44s" />
      <ActionNode x={108} y={210} name="Webhook" tint="#ff9e57">
        <path d="M-9 -4a14 14 0 1 1 23 -6M-21 0a14 14 0 1 0 17 15M7 24a14 14 0 1 0 4 -21" />
        <path d="M0 -13L-17 14M-17 14H17M17 14L5 -6" />
        <circle cy="-13" r="2" /><circle cx="-17" cy="14" r="2" /><circle cx="17" cy="14" r="2" />
      </ActionNode>
      <ActionNode x={329} y={210} name="If / Else" tint="#bd99ff">
        <path d="M-24 0H-11C1 0 -4 -19 10 -19H24M-11 0C1 0 -4 19 10 19H24M16 -27L24 -19L16 -11M16 11L24 19L16 27" />
      </ActionNode>
      <ActionNode x={594} y={133} name="Email" tint="#75aeff">
        <rect x="-25" y="-19" width="50" height="38" rx="6" />
        <path d="M-22 -14L0 2L22 -14" />
      </ActionNode>
      <ActionNode x={594} y={286} name="Database" tint="#57dec9">
        <ellipse cy="-17" rx="22" ry="9" />
        <path d="M-22 -17V17A22 9 0 0 0 22 17V-17M-22 0A22 9 0 0 0 22 0" />
      </ActionNode>
      <g fill="#13192e" strokeWidth="3">
        <circle cx="164" cy="210" r="6" stroke="#ff9e57" />
        <circle cx="273" cy="210" r="6" stroke="#bd99ff" />
        <circle cx="385" cy="193" r="6" stroke="#bd99ff" />
        <circle cx="385" cy="227" r="6" stroke="#bd99ff" />
        <circle cx="538" cy="133" r="6" stroke="#75aeff" />
        <circle cx="538" cy="286" r="6" stroke="#57dec9" />
      </g>
    </>
  )
}

const points = [4, 26, 41, 60, 83, 109].map((n, i) => ({
  x: 64 + i * 118,
  y: 326 - n * 1.94,
  n,
}))
const line = 'M' + points.map(({ x, y }) => `${x} ${y}`).join('L')

function Goodstein({ id }) {
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#fb894a" stopOpacity=".43" />
          <stop offset="1" stopColor="#ff6d46" stopOpacity=".02" />
        </linearGradient>
      </defs>
      <g stroke="#54688b" strokeOpacity=".31">
        {[163, 217, 271, 325].map(y => <path key={y} d={`M38 ${y}H685`} />)}
        {points.map(({ x, y }) => <path key={x} d={`M${x} ${y}V329`} strokeDasharray="5 5" strokeWidth="2" />)}
      </g>
      <text x="47" y="107" fontSize="27" fontWeight="700">Goodstein sequence</text>
      <text x="47" y="144" className="monitor-mono" fill="#ffb17a" style={{ fontSize: 23 }}>4 = 2² → 3³ − 1 = 26</text>
      <path d={line + 'V329H64Z'} fill={`url(#${id})`} />
      <path d={line} pathLength="1" className="monitor-trend" fill="none" stroke="#ff9557" strokeWidth="5" strokeLinejoin="round" />
      {points.map(({ x, y, n }, i) => (
        <g key={n} transform={`translate(${x} ${y})`} textAnchor="middle">
          <circle r="21" fill="#ff974a" className="monitor-halo" style={{ animationDelay: `${i * .65 - 3}s` }} />
          <circle r="8" fill="#ffae60" stroke="#fff1ca" strokeWidth="3" />
          <text className="monitor-label" style={{animationDelay: i*.13+"s"}} y="-20" fontSize="28" fontWeight="780">{n}</text>
          <text y={365 - y} className="monitor-mono" fill="#abbcd9">{i}</text>
        </g>
      ))}
    </>
  )
}

const bars = Array.from({ length: 93 }, (_, i) => {
  const peak = (x, span) => Math.exp(-(((i - x) / span) ** 2))
  const amplitude = peak(10, 5) + peak(26, 7) + peak(46, 8) + peak(66, 4) + peak(81, 6)
  return 3 + amplitude * (26 + 38 * Math.abs(Math.sin(i * 12.71) * Math.cos(i * 1.1)))
})

function Transcript({ id }) {
  return (
    <>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="52" x2="668">
          <stop stopColor="#7fa3fe" />
          <stop offset=".44" stopColor="#55e3df" />
          <stop offset=".67" stopColor="#72f1bd" />
          <stop offset="1" stopColor="#7aaafa" />
        </linearGradient>
      </defs>
      <rect x="33" y="87" width="654" height="166" rx="18" fill="#111d34" stroke="#334b68" />
      <path d="M42 170H678" stroke="#6387b3" strokeOpacity=".35" />
      <g fill={`url(#${id})`}>
        {bars.map((h, i) => (
          <rect key={i} x={52 + i * 6.64} y={170 - h} width="4.9" height={h * 2} rx="2.45"
            className={i % 4 ? undefined : 'monitor-meter'} style={{ animationDelay: `${-i * .071}s` }} />
        ))}
      </g>
      <g className="monitor-playhead" fill="#e8fffd">
        <path d="M358 89H362V252H358ZM350 87H370L360 99Z" />
      </g>
      <g transform="translate(42 292)">
        <path d="M0 -12H22M0 -4H22M0 4H14" stroke="#66dec9" strokeWidth="3" strokeLinecap="round" />
        <text x="38" y="4" fill="#82e7d9" className="monitor-mono">Transcript</text>
        <text y="56" textLength="408" lengthAdjust="spacingAndGlyphs" fontSize="34" fontWeight="620">
          The sun sets over <tspan fill="#79eee1">Kanpur.</tspan>
        </text>
        <rect x="422" y="22" width="3" height="40" fill="#a5ece6" className="monitor-caret" />
      </g>
    </>
  )
}

export default function Monitor({ index }) {
  const id = useId()
  const Graphic = [Workflow, Goodstein, Transcript][index]
  return (
    <svg className="monitor-art" aria-hidden="true" viewBox="0 0 720 396" preserveAspectRatio="none" width="100%" height="100%">
      <defs>
        <radialGradient id={`${id}-light`} cx=".45" cy=".46" r=".73">
          <stop stopColor={['#232343', '#202d46', '#123143'][index]} />
          <stop offset="1" stopColor="#090f20" />
        </radialGradient>
      </defs>
      <rect width="720" height="396" fill={`url(#${id}-light)`} />
      <TitleBar index={index} />
      <Graphic id={`${id}-art`} />
    </svg>
  )
}
