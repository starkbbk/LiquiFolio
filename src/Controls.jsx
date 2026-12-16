import { useEffect, useRef, useState } from 'react'
import { createMusic } from './music'

import { chapters } from './chapters'

export function Icon({ name, size = 20 }) {
  const icons = {
    arrow: <path d="M5 12h14m-6-6 6 6-6 6"/>,
    down: <path d="M12 3v17m-7-7 7 7 7-7"/>,
    up: <path d="M12 21V4m-7 7 7-7 7 7"/>,
    out: <path d="M5 19 19 5M6 5h13v13"/>,
    menu: <path d="M2 8h20M2 16h20"/>,
    close: <path d="M4 4l16 16M4 20 20 4"/>,
    pause: <path strokeWidth="3.6" d="M8 5v14M16 5v14"/>,
    play: <path d="M6 4v16l13-8Z" fill="currentColor"/>,
    copy: <><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 15H3V3h12v1"/></>,
    check: <path d="m4 12 5 5L20 6"/>,
    github: <path stroke="none" fill="currentColor" d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.79-.25.79-.56v-2.16c-3.22.7-3.9-1.36-3.9-1.36-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.97.1-.75.4-1.26.74-1.55-2.57-.3-5.28-1.3-5.28-5.74 0-1.27.46-2.3 1.2-3.12-.12-.3-.52-1.48.12-3.08 0 0 .98-.31 3.19 1.19a11.07 11.07 0 0 1 5.8 0c2.21-1.5 3.19-1.19 3.19-1.19.64 1.6.24 2.78.12 3.08.75.82 1.2 1.85 1.2 3.12 0 4.46-2.72 5.44-5.3 5.73.42.36.79 1.07.79 2.15v3.17c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/>,
    linkedin: <path fill="currentColor" stroke="none" fillRule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm1.3 8.2v10.6h3.3V9.2ZM6 4a1.9 1.9 0 1 0 0 3.8A1.9 1.9 0 0 0 6 4Zm4 5.2v10.6h3.3v-5.3c0-1.42.26-2.77 2-2.77 1.7 0 1.73 1.6 1.73 2.87v5.2h3.28V14c0-2.84-.6-5-3.92-5-1.6 0-2.68.86-3.12 1.7h-.05V9.2Z"/>,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>
}

function Sound() {
  const player = useRef()
  const [on, setOn] = useState(false)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    function silence() {
      if (document.hidden) {
        player.current?.pause()
        setOn(false)
      }
    }
    document.addEventListener('visibilitychange', silence)
    return () => {
      document.removeEventListener('visibilitychange', silence)
      player.current?.destroy()
    }
  }, [])
  async function toggle() {
    try {
      if (on) player.current.pause()
      else {
        player.current ??= createMusic()
        await player.current.start()
      }
      setOn(!on)
    } catch { setFailed(true) }
  }
  if (failed) return <span className="audio-error" role="status">Audio unavailable</span>
  return <button type="button" className="sound" onClick={toggle} aria-pressed={on} aria-label="Ambient music">
    <span className="wave" aria-hidden="true"><i/><i/><i/><i/><i/></span>Sound {on ? 'on' : 'off'}
  </button>
}

export function Nav({ active }) {
  const [open, setOpen] = useState(false)
  const menu = useRef(null)
  useEffect(() => {
    if (!open) return
    function close(e) {
      if (e.key === 'Escape') {
        setOpen(false)
        menu.current.focus()
      }
    }
    const media = matchMedia('(min-width: 761px)')
    const resize = () => setOpen(false)
    media.addEventListener('change', resize)
    document.addEventListener('keydown', close)
    return () => {
      media.removeEventListener('change', resize)
      document.removeEventListener('keydown', close)
    }
  }, [open])
  return <header className={'nav' + (open ? ' opened' : '')} onBlur={e => {
    if (open && !e.currentTarget.contains(e.relatedTarget)) setOpen(false)
  }}>
    <a className="logo" href="#home" aria-label="Shivanand Verma, home" onClick={() => setOpen(false)}>
      <svg viewBox="0 0 68 36" width="66" fill="currentColor" aria-hidden="true">
        <path d="M13 1H33L29 8H13Q9 8 9 11Q9 13 13 13H19C35 13 34 34 18 34H0L4 27H18Q24 27 24 24Q24 21 19 21H12C-2 21 -2 1 13 1Z"/>
        <path d="M29 11L34 1H37L43 22L54 1H63L45 34H38Z"/>
        <circle cx="61" cy="30" r="4.4" fill="var(--accent)"/>
      </svg>
    </a>
    <div className="toggles">
      <Sound/>
      <button className="menu-toggle" ref={menu} aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="links" onClick={()=>setOpen(!open)}>
        <Icon name={open?'close':'menu'} size={24}/>
      </button>
    </div>
    <nav id="links" aria-label="Sections">
      {chapters.map(([id,name],i)=><a key={id} href={'#'+id} aria-current={active===i?'location':undefined} onClick={()=>setOpen(false)}>{name}</a>)}
    </nav>
    {open && <button className="scrim" tabIndex={-1} aria-label="Dismiss" onClick={()=>setOpen(false)}/>}
  </header>
}

export function Socials({labels=false}) {
  return <div className="socials">
    {['GitHub', 'LinkedIn'].map(name => <a key={name} aria-label={name} title={name} target="_blank" rel="noreferrer"
      href={name==='GitHub'?'https://github.com/starkbbk':'https://www.linkedin.com/in/starkbbk/'}>
      <Icon size={labels?20:23} name={name.toLowerCase()}/>{labels && name}
    </a>)}
  </div>
}
