import { loadFilm } from './film'
import { useEffect, useState } from 'react'
import { Icon, Socials } from './Controls'
import Crossing from './Crossing'
import { makeWalk } from './walk'
import Mac from './Mac'

const featured = [
  {
    title: 'FlowCron', repo: 'FlowCron', type: 'Workflow automation',
    text: 'A visual editor for scheduled jobs. Connect steps, trigger a run with a webhook, and follow the output of each step as it happens.',
    tech: ['React Flow', 'FastAPI', 'APScheduler'],
    demo: 'https://flowcron.starkbbk.com/',
  },
  {
    title: 'Multiset Descent', repo: 'lean-multiset-descent', type: 'Formal verification',
    text: 'A sequence starts at 4 and climbs to 109 in five steps. How can it ever reach zero? I formalized the proof for every starting value in Lean.',
    tech: ['Lean 4', 'Mathlib', '135 theorems'],
    demo: 'https://github.com/starkbbk/lean-multiset-descent/blob/main/docs/REVIEWER_GUIDE.md',
    link: 'Proof guide',
  },
  {
    title: 'ToolBoxHub', repo: 'ToolBoxHub', type: 'Applied AI',
    text: 'A workspace for turning recordings and documents into usable text. Transcribe audio, pull highlights from video and extract words from scans.',
    tech: ['Next.js', 'Whisper', 'EasyOCR'],
    demo: 'https://toolboxhub.starkbbk.com/',
  },
]
const limit = x => Math.max(0, Math.min(1, x))
const smooth = x => limit(x)**2 * (3-2*limit(x))
const round = n => n.toFixed(4)

// Only sample the native scroll position when it changes. The story stays
// reversible and never intercepts the wheel, touch gestures or keyboard.
function useTimeline(stage, reduced, setChapter, setIndex) {
  useEffect(() => {
    const view = stage.current
    const byId = id => document.getElementById(id)
    const [work, second, about, end] = ['projects','descent','about','contact'].map(byId)
    const [sky, birds, sun, intro, studio, desk, copy, station, flare] =
      ['sky','birds','sun','intro','studio','desk','copy','station','flare'].map(key=>view.querySelector('.'+key).style)
    const movie = view.querySelector('.cut video')
    const cut = movie.parentElement
    const walk = makeWalk(view)
    const mac = view.querySelector('.mac-case').style
    const title = view.querySelector('h1').style
    const summary = view.querySelector('.summary').style
    let cycles
    let tick = 0, height, first, stride, aboutY, githubY, endY, previous, lastIndex, lastIntro, lastContact
    function update() {
      tick = 0
      const y = window.scrollY
      const trip = Math.min(1,Math.max(0,y/first))
      const leaving = smooth(trip/.23)
      const approaching = smooth((trip-.84)/.16)
      const slide = (y-first)/stride
      const idx = Math.max(0, Math.min(2, Math.floor(slide + .5)))
      const chapter = y>=endY-height*.42?3:y>=aboutY-height*.41?2:y>=githubY-height*.45?4:trip>=.88?1:0
      if (chapter!==previous) {
        setChapter(chapter)
        previous = chapter
      }
      if (idx!==lastIndex) {
        setIndex(idx)
        lastIndex = idx
      }
      const t = reduced ? +(trip>=.88) : trip
      if (lastIntro!==t) {
        lastIntro = t
        const p = reduced ? 0 : leaving
        const visibility = smooth((trip-.108)/.106)*(1-smooth((trip-.49)/.11))
        walk(limit((trip-.1)/.50), reduced ? 0 : visibility,cycles)
        const movieTime = limit((trip-.49)/.42)
        const zoom = smooth((trip-.63)/.29)
        cut.style.opacity = reduced?0:smooth((trip-.48)/.095)*(1-smooth((trip-.82)/.14))
        cut.style.transform = 'scale('+(1+zoom*1.65)+')'
        if (!reduced && trip>.2 && trip<.98) {
          loadFilm(movie)
          if (movie.readyState>0 && Math.abs(movie.currentTime-movieTime*7.7)>.055) movie.currentTime=movieTime*7.7
        }
        title.transform = 'translateX('+(-p*24)+'%)'
        summary.transform = 'translateX('+(-p*45)+'%)'
        sky.transform = 'translate3d('+round(-p*14)+'%, '+round(4*p)+'%,0) scale('+round(1+1.12*p*p)+')'
        birds.transform = 'translate3d('+round(-p*39)+'%,'+round(-p*21)+'%,0) scale('+round(1+p*2.9)+')'
        sun.opacity = round(.4+p*.6)
        intro.transform = 'translate3d(0,'+round(-p*27)+'%,0)'
        intro.opacity = reduced ? 1-t : round(1-smooth(trip/.15))
        studio.opacity = reduced ? t : round(smooth((trip-.81)/.125))
        flare.opacity = reduced ? 0 : round(smooth((trip-.04)/.12)*(1-smooth((trip-.16)/.1)))
        const arrival = reduced ? t : smooth((trip-.89)/.11)
        copy.transform = reduced ? 'none' : 'translate3d(0,'+round((1-arrival)*19)+'%,0)'
        copy.opacity = round(arrival)
      }
      if (y<=aboutY) {
        const progress = limit(slide/2)
        desk.transform = reduced ? 'none' : 'scale('+round(1+(1-approaching)*.85+progress*.075)+')'
        const pitch = (1-approaching)*-7 + Math.sin(progress*2*Math.PI)*1.55
        const yaw = Math.sin(progress*4*Math.PI)*2.3
        mac.transform = reduced ? 'none' : 'rotateX('+round(pitch)+'deg) rotateY('+round(yaw)+'deg)'
      }
      const contact = reduced ? 1 : smooth((y-endY+height)/height)
      if (lastContact!==contact) {
        lastContact = contact
        station.transform = 'scale('+round(1+.17*(1-contact))+')'
      }
    }
    function queue() {
      if (!tick) tick = requestAnimationFrame(update)
    }
    function measure() {
      height = document.documentElement.clientHeight
      cycles = Math.max(2, innerWidth*.75/(view.querySelector('.walker').clientHeight*132/291))
      first = work.offsetTop
      stride = second.offsetTop-first
      githubY = byId('github').getBoundingClientRect().top + window.scrollY
      aboutY = about.getBoundingClientRect().top + window.scrollY
      endY = end.getBoundingClientRect().top + window.scrollY
      lastIntro = -1
      queue()
    }
    movie.addEventListener("loadedmetadata", measure)
    const observer = new ResizeObserver(measure)
    observer.observe(view)
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', queue, {passive:true})
    measure()
    if (location.hash) {
      const target = byId(location.hash.slice(1))
      if (target && window.scrollY===0) target.scrollIntoView({behavior:'instant'})
    }
    return () => {
      movie.removeEventListener("loadedmetadata", measure)
      observer.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', queue)
      cancelAnimationFrame(tick)
    }
  },[stage, reduced, setChapter, setIndex])
}

function Atmosphere() {
  return <>
    <div className="sun"/>
    <div className="birds">
      <svg viewBox="0 0 200 100" fill="#281c29">
        {[[15,60,1],[48,35,.75],[83,49,.8],[97,13,.5],[121,53,.5],[154,32,.65],[175,39,.4]].map(([x,y,s],i)=>
          <g key={i} transform={'translate('+x+' '+y+') scale('+s+')'}>
            <path style={{animationDelay:-i*.33+'s'}} d="M-13 -6Q-6 -6 0 0Q4 -7 12 -8Q4 -4 0 4Q-4 -2 -13 -6"/>
          </g>)}
      </svg>
    </div>
    <div className="embers">
      {Array.from({length:20},(_,i)=><b key={i} style={{left:(i*37%99)+'%',bottom:(i*13%36)+'%',animationDelay:-(i*2.46)+'s',animationDuration:(7+i%6)+'s'}}/>)}
    </div>
    <i className="meteor"/>
  </>
}

function Intro({hidden}) {
  return <section className="intro" aria-labelledby="name" inert={hidden}>
    <div className="lead wrap">
      <p className="kicker">Software engineer</p>
      <h1 id="name">Shivanand<br/>Verma<span>.</span></h1>
      <p className="summary">I build AI tools, automate workflows, and prove software properties in Lean 4.</p>
      <div className="actions">
        <a className="primary" href="#projects">Explore work <Icon name="down" size={18}/></a>
        <Socials/>
      </div>
    </div>
    <a className="hint micro" href="#projects"><span className="mouse"/>Scroll to explore</a>
  </section>
}

function Projects({index,hidden}) {
  const project = featured[index]
  const select = i => {
    const anchors = ['projects','descent','tools']
    const id = anchors[(i+3)%3]
    document.getElementById(id).scrollIntoView()
  }
  return <section className="studio" inert={hidden} aria-label="Selected work">
    <div className="desk" aria-hidden="true">
      <div className="desk-plane">
        <img src="/studio.webp" alt="" width="1920" height="819" fetchPriority="low"/>
        <Mac index={index}/>
        <div className="lamp"/>
        <div className="steam"><i/><i/><i/></div>
      </div>
    </div>
    <div className="copy">
      <div className="wrap">
        <h2 className="kicker">Selected work <span>0{index+1} / 03</span></h2>
        <div className="project-info" aria-live="polite" aria-atomic="true">
          <div key={index}>
            <h3>{project.title}<span>.</span></h3>
            <p className="description">{project.text}</p>
            <ul className="tech">{project.tech.map(t=><li key={t}>{t}</li>)}</ul>
            <div className="actions">
              <a className="primary" href={project.demo} target="_blank" rel="noreferrer">{project.link || 'Live demo'} <Icon name="out" size={17}/></a>
              <a className="source" href={'https://github.com/starkbbk/'+project.repo} target="_blank" rel="noreferrer"><Icon name="github"/>Source</a>
            </div>
          </div>
        </div>
        <div className="switch">
          <button className="circle back" onClick={()=>select(index-1)} aria-label="Previous project"><Icon name="arrow"/></button>
          <button className="circle" onClick={()=>select(index+1)} aria-label="Next project"><Icon name="arrow"/></button>
          <a className="studio-link micro" href="/studio">Project studio ↗</a>
        </div>
      </div>
    </div>
  </section>
}

export default function Story({root, chapter, setChapter, reduced}) {
  const [index,setIndex] = useState(0)
  useTimeline(root,reduced,setChapter,setIndex)
  return <div id="home" className="story">
    <div id="projects" className="anchor"/>
    <div id="descent" className="anchor"/>
    <div id="tools" className="anchor"/>
    <div className="scene">
      <div className="opening" aria-hidden="true">
        <div className="sky">
          <picture>
            <source media="(max-aspect-ratio: 1/1)" srcSet="/portrait.webp"/>
            <img src="/sunset.webp" width="1921" height="819" alt="" fetchPriority="high"/>
          </picture>
          <Atmosphere/>
        </div>
      </div>
      <Crossing/>
      <div className="cut" aria-hidden="true"><video muted playsInline preload="none"/></div>
      <Intro hidden={chapter!==0}/>
      <Projects index={index} hidden={chapter===0 || chapter===3}/>
      <div className="flare" aria-hidden="true"/>
    </div>
  </div>
}
