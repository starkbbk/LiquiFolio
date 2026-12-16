import Monitor from './Monitor'
import './Mac.css'

// Proportions are relative to the desk in studio.webp. The stand sits behind
// the display so the glass can tilt a little without moving the foot.
export default function Mac({index}) {
  return <div className="imac" aria-hidden="true">
    <div className="mac-base"/>
    <div className="mac-neck"/>
    <div className="mac-case">
      <div className="mac-glass">
        <i className="mac-camera"/>
        <div className="screen"><div key={index}><Monitor index={index}/></div></div>
      </div>
      <svg className="mac-mark" viewBox="0 0 40 48">
        <path d="M27.8 1c.2 2.8-1.1 5.5-2.7 7.3-1.5 1.8-4.3 3.2-6.6 3 .1-2.6 1.2-5 2.9-6.9C23 2.7 25.8 1.2 27.8 1ZM37 16.4c-2.2 1.4-5.4 4.3-5.4 9.1 0 5.5 3.7 8.8 6.4 9.9-.8 2.4-2.5 5.2-4.2 7.5-1.9 2.5-3.7 4.1-6.2 4.1-2.9 0-4.3-1.9-7.8-1.9-3.2 0-5.3 1.9-7.5 1.9-2.5 0-4.7-2.4-6.6-5.1C2.8 37.7.9 32.3.9 26.8c0-8.9 5.3-14.6 11.9-14.6 2.8 0 5.6 2.1 7.1 2.1 1.6 0 5.1-2.3 8.4-2.3 3.5 0 6.8 1.5 8.7 4.4Z"/>
      </svg>
    </div>
  </div>
}
