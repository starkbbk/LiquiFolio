function Leg({far}) {
  return <g className="thigh" fill={far?'#12182c':'#242638'} stroke="#0b1020" strokeWidth="2">
    <path d="M-16-9Q-20 7-12 39L-11 62Q-1 74 11 62L16 24 15-9Z"/>
    <path fill="#39374a" stroke="none" d="M8 3L13 9 7 46 6 20 -3 11Z"/>
    <g transform="translate(0 61)"><g className="shin">
      <path d="M-11-3L-14 17 -9 58H8L11 32 10-3" strokeLinejoin="round"/>
      <path fill="#161929" stroke="none" d="M-12 5L8 1 -4 11 4 17 -9 14 -4 50 -9 49Z"/>
      <g transform="translate(0 57)"><g className="shoe">
        <path fill="#161627" d="M-10-3L6-4Q14 4 24 6L26 13H-11Z"/>
        <path fill="#f3b47e" stroke="none" d="M-11 9H26V13H-11Z"/>
        <path d="M5 2l6 4 4-2" fill="none" stroke="#a6a2a0"/>
      </g></g>
    </g></g>
  </g>
}

function Arm({far}){
  return <g transform="translate(5 -68)"><g className="arm" fill={far?'#9a3320':'#e55722'} stroke="#251626" strokeWidth="2">
    <path d="M-11 0Q-3-19 10-6L11 28 9 48H-10L-13 18Z"/>
    <path fill="#883126" stroke="none" d="M-9 2L-5 24 6 32 -5 29 3 40 -9 38Z"/>
    <g transform="translate(0 43)"><g className="wrist">
      <path fill="#d78959" d="M-6 33V48L-1 55 6 54 9 45 5 37Z"/>
      <path d="M-10-2L-11 11 -7 38H8L11 10 9-3"/>
      <path fill="#321f29" d="M-7 34H8V40H-7Z"/>
    </g></g>
  </g></g>
}

export default function Crossing(){
  return <div className="crossing" aria-hidden="true">
    <img src="/bridge.webp" fetchPriority="low" alt=""/>
    <div className="walk-title"><span className="kicker">Kanpur, India</span><p>From an idea<br/>to working code<span>.</span></p></div>
    <svg className="walker" viewBox="-100 -150 200 291">
      <ellipse cy="133" rx="74" ry="6" fill="#060819" opacity=".76"/>
      <g className="body-rig">
        <Arm far/><Leg far/><Leg/>
        <path d="M-16-74L6-91 24-66 22-22 17 1 -20 4 -27-27Z" fill="#ad361e" stroke="#181120" strokeWidth="2"/>
        <path d="M19-68L22-25 13-5 -2-5 8-16 -4-14 13-26Z" fill="#f57024"/>
        <path fill="#f8a449" d="M19-65L24-37 19-13 14-14 20-28 16-42Z"/>
        <path fill="#0c1326" d="M-20-5L18-8 17 2 -20 6Z"/>
        <path fill="#ad6245" stroke="#281629" strokeWidth="2" d="M-2-97L5-127 29-123 29-113 35-104 30-102 27-91 18-90 15-80 -7-80Z"/>
        <path fill="#181422" d="M22-111l7-2 -1 3 -4 1Z"/>
        <path fill="#101222" stroke="#ffa354" strokeWidth="1" d="M-6-88L-9-99 -15-104 -12-105 -17-113 -13-113 -17-125 -10-124 -13-134 -4-131 0-139 6-135 16-144 14-139 26-140 23-136 35-133 32-131 38-124 33-125 36-114 28-120 17-115 14-104 9-110 5-107 8-96Z"/>
        <path fill="#29283b" d="M-12-122Q-8-132 7-131L20-137 13-130 24-132 5-120 8-126Z"/>
        <path fill="#ec5e22" stroke="#6e251f" strokeWidth="2" d="M18-87L7-88Q-32-98-36-73L-22-56 3-73 21-79Z"/>
        <path d="M-31-81Q-23-95 15-87L-10-85Z" fill="#ffb347"/>
        <path d="M-16-69Q-49-82-50-49L-57-18Q-58-3-20-6L-12-25Z" fill="#101728" stroke="#110f1e" strokeWidth="3"/>
        <path d="M-49-48Q-48-70-30-65L-36-25 -50-20Z" fill="#20243a"/>
        <path d="M-50-39L-39-37 -40-19 -54-21ZM-38-69Q-9-82 4-71" fill="none" stroke="#ad5a36" strokeWidth="2"/>
        <path d="M-45-35l3 4 -4 4 -3-4Z" fill="#ff8b3a"/>
        <Arm/>
      </g>
    </svg>
  </div>
}
