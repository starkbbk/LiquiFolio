import { useEffect, useRef, useState } from 'react'
import Story from './Story'
import { chapters } from './chapters'
import { Nav, Icon, Socials } from './Controls'

const email = 'starkbbk@gmail.com'
const archive = [
  ['Lean Quorum', 'Proofs of voting safety under Byzantine faults, including weighted votes and an executable collector.', 'Lean 4', 'lean-quorum'],
  ['ShopAssist', 'A cost study comparing a single model call with a multi-step agent on five support tickets.', 'Python', 'intern-assignment-llm-cost-optimization'],
  ['AI Tutor Screener', 'A voice interview prototype with spoken questions and browser speech fallback.', 'Next.js', 'AI-Tutor-Screener'],
  ['EdgeViewer', 'An Android camera viewer that detects edges in C++ and renders them with OpenGL ES.', 'OpenCV', 'EdgeViewer'],
]

function About() {
  return <section id="about" className="about wrap" aria-labelledby="about-title">
    <div className="bio">
      <figure className="portrait reveal">
        <img src="/shivanand.webp" width="720" height="720" loading="lazy" alt="Shivanand Verma"/>
        <figcaption className="micro"><span className="pin"/> Kanpur, India</figcaption>
      </figure>
      <div className="bio-copy reveal">
        <p className="kicker">About me</p>
        <h2 id="about-title">Hi, I’m Shivanand<span>.</span></h2>
        <p>I study Computer Science and Engineering at PSIT Kanpur, with a focus on AI and machine learning.</p>
        <p>Two questions keep me busy. Can I make a repetitive task easier? And how do I know the code will behave as intended? The first led me to automation. The second got me writing proofs in Lean.</p>
        <div id="achievements" className="studies">
          <div><strong>Amazon ML Summer School</strong><span>2025</span></div>
          <div><strong>Unsupervised Learning, Recommenders, Reinforcement Learning</strong><span>Coursera</span></div>
        </div>
      </div>
    </div>
    <section className="archive" aria-labelledby="more">
      <div className="row-heading">
        <h2 id="more">More work<span>.</span></h2>
        <a href="https://github.com/starkbbk?tab=repositories" target="_blank" rel="noreferrer">All repositories <Icon name="out" size={16}/></a>
      </div>
      {archive.map(([title,description,stack,repo],i)=>
        <a key={repo} className="archive-item reveal" target="_blank" rel="noreferrer" href={'https://github.com/starkbbk/'+repo}>
          <span className="micro">0{i+1}</span><h3>{title}</h3><span className="detail">{description}</span>
          <span className="stack micro">{stack}</span><Icon name="out" size={23}/>
        </a>
      )}
      <p className="credit">Both Lean projects were built with AI assistance. Each repository includes a reproducible proof audit.</p>
    </section>
  </section>
}

function Contact() {
  const [status, setStatus] = useState('')
  useEffect(() => {
    if (!status) return
    const timer = setTimeout(()=>setStatus(''),2800)
    return () => clearTimeout(timer)
  },[status])
  async function copy() {
    try { await navigator.clipboard.writeText(email); setStatus('Email copied') }
    catch { setStatus('Select the address to copy it') }
  }
  return <footer id="contact" aria-labelledby="end-title">
    <div className="station" aria-hidden="true">
      <img loading="lazy" src="/night.webp" width="1921" height="819" alt=""/>
      <i className="meteor"/><i className="station-light"/>
    </div>
    <div className="wrap contact-inner">
      <div className="reveal">
        <p className="kicker">Get in touch</p>
        <h2 id="end-title">Let’s talk<span>.</span></h2>
        <div className="email">
          <a href={'mailto:'+email}>{email}<Icon name="out" size={23}/></a>
          <button className="circle" type="button" onClick={copy} aria-label="Copy email address" title="Copy email address"><Icon name={status==='Email copied'?'check':'copy'} size={17}/></button>
          <span className="copied" role="status">{status}</span>
        </div>
        <Socials labels/>
      </div>
      <div className="credits">
        <span>© {new Date().getFullYear()} Shivanand Verma</span>
        <a href="#home">Back to top <Icon name="up" size={16}/></a>
      </div>
    </div>
  </footer>
}

function App() {
  const root = useRef(null)
  const [chapter,setChapter] = useState(0)
  const [reduced,setReduced] = useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(()=>{
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    media.addEventListener('change',update)
    const reveal = new IntersectionObserver(entries=>{
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('shown')
          reveal.unobserve(entry.target)
        }
      }
    },{threshold:.08})
    root.current.querySelectorAll('.reveal').forEach(el=>reveal.observe(el))
    return () => { reveal.disconnect(); media.removeEventListener('change',update) }
  },[])
  return <div ref={root} className={reduced?'page reduced':'page'} data-chapter={chapter}>
    <a href="#projects" className="skip">Skip to work</a>
    <Nav active={chapter}/>
    <main>
      <Story root={root} chapter={chapter} setChapter={setChapter} reduced={reduced}/>
      <About/>
    </main>
    <Contact/>
    <aside className="scene-tools" aria-label="Animation controls">
      <div className="segments">
        <span>0{chapter+1}</span>
        {chapters.map(([id,label],i)=><a key={id} href={'#'+id} aria-label={label} aria-current={i===chapter?'location':undefined}/>)}
        <span>04</span>
      </div>
      <button type="button" className="circle motion" aria-label={reduced?'Enable motion':'Reduce motion'} title={reduced?'Enable motion':'Reduce motion'} onClick={()=>setReduced(!reduced)}>
        <Icon name={reduced?'play':'pause'} size={14}/>
      </button>
    </aside>
  </div>
}

export default App
