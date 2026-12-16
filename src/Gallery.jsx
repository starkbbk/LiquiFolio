import { useEffect, useRef } from 'react'
import { Icon } from './Controls'
import './Gallery.css'

const projects = [
  ['Lean Quorum', 'Lean 4', 'Lean proofs of voting safety under Byzantine faults, with weighted votes and a verified checker.', 'lean-quorum', '#64efce'],
  ['ShopAssist', 'Python', 'What does a support ticket cost? I compared one model call with a multi-step agent on five tickets.', 'intern-assignment-llm-cost-optimization', '#bd98ff'],
  ['AI Tutor Screener', 'Next.js', 'A voice interview prototype that asks questions aloud and can switch to browser speech.', 'AI-Tutor-Screener', '#ff9d62'],
  ['EdgeViewer', 'OpenCV', 'An Android camera that detects edges in C++ and draws them live with OpenGL ES.', 'EdgeViewer', '#75c1ff'],
]

function useExhibits(grid, reduced) {
  useEffect(()=>{
    const wall=grid.current
    const canvas=wall.querySelector('canvas')
    let cancelled=false, dispose
    const reveal=new IntersectionObserver(entries=>{
      for(const entry of entries) if(entry.isIntersecting) {
        entry.target.classList.add('on-view')
        reveal.unobserve(entry.target)
      }
    })
    for(const card of wall.querySelectorAll('.exhibit')) reveal.observe(card)
    const near=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting || reduced) return
      near.disconnect()
      import('./galleryRenderer').then(({mountGallery})=>{
        if(!cancelled) dispose=mountGallery(wall,canvas)
      }).catch(()=>{ /* The rendered stills stay available offline or without WebGL. */ })
    },{rootMargin:'480px'})
    near.observe(wall)
    return ()=>{
      cancelled=true
      near.disconnect()
      reveal.disconnect()
      dispose?.()
    }
  },[grid,reduced])
}

export default function Gallery({reduced,full=false}) {
  const grid=useRef(null)
  useExhibits(grid,reduced)
  return <section className={full?'gallery':'gallery wrap'} id="more" aria-labelledby="gallery-title">
    <div className="gallery-head">
      <div>
        <p className="kicker">GitHub · @starkbbk</p>
        <h2 id="gallery-title">Project gallery<span>.</span></h2>
      </div>
      <a href="https://github.com/starkbbk?tab=repositories" target="_blank" rel="noreferrer">
        <Icon name="github"/>All repositories<Icon name="out" size={17}/>
      </a>
    </div>
    <div ref={grid} className="exhibits">
      {projects.map(([title,stack,description,repo,tone],i)=>
        <a className="exhibit" key={repo} style={{'--tone':tone,'--index':i}} href={'https://github.com/starkbbk/'+repo}
           target="_blank" rel="noreferrer">
          <div className="edition" aria-hidden="true">0{i+1}</div>
          <div className="model" aria-hidden="true">
            <img src={'/models/'+repo+'.webp'} width="640" height="640" loading="lazy" alt=""/>
          </div>
          <div className="caption">
            <div className="medium micro">{stack}</div>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
          <div className="visit"><span>View repository</span><Icon name="out" size={19}/></div>
        </a>
      )}
      {!reduced && <canvas className="sculptures" aria-hidden="true"/>}
    </div>
    <p className="credit">I used AI assistance for Lean Quorum and Multiset Descent. Both repositories include a reproducible proof audit.</p>
  </section>
}
