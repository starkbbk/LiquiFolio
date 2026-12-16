import { loadFilm } from './film'
import { useEffect, useRef, useState } from 'react'
import days from './year.json'
import { Icon } from './Controls'

const total = days.reduce((sum,n)=>sum+n,0)
const date = i => new Date(Date.UTC(2026,11,15-363+i)).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})

// Project each face from world space and draw the far columns first.
// The camera only redraws on input, resize or while the field is entering.
function Terrain({full}) {
  const ref = useRef(null)
  const [angle, setAngle] = useState(-28)
  const [chosen, choose] = useState(days.indexOf(Math.max(...days)))
  const gesture=useRef({start:null})
  useEffect(()=>{
    const canvas=ref.current, ctx=canvas.getContext('2d')
    const drag=gesture.current, pi=Math.PI
    let frame, targets=[], visible=false
    const draw=()=>{
      frame=0
      const w=canvas.width,h=canvas.height
      const pct=Math.max(0,Math.min(1,1-canvas.getBoundingClientRect().top/innerHeight))
      const still=matchMedia('(prefers-reduced-motion: reduce)').matches || document.querySelector('.reduced')
      const theta=(angle+(full||still?0:(pct-.65)*26))*pi/180
      const C=Math.cos(theta),S=Math.sin(theta)
      const length=full && w<h*1.65 ? 14 : 26
      const depth=364/length
      const scale=Math.min(w/(Math.abs(C)*length+Math.abs(S)*depth+4), h/(.5*(Math.abs(C)*depth+Math.abs(S)*length)+11))
      const project=(x,y,z)=>{
        const u=x*C-z*S,v=x*S+z*C
        const k=scale*88/(88-v*.88-y*.48)
        return [w*.5+u*k,h*.59+(v*.48-y*.88)*k]
      }
      const face=(points,color)=>{
        ctx.fillStyle=color;ctx.beginPath()
        for (const p of points) ctx.lineTo(...p)
        ctx.closePath();ctx.fill()
      }
      ctx.clearRect(0,0,w,h)
      targets=[]
      const cubes=days.map((n,i)=>{
        const x=i%length-length/2,z=Math.floor(i/length)-depth/2
        return {x,z,n,i,d:x*S+z*C}
      })
      cubes.sort((a,b)=>a.d-b.d)
      for(const {x,z,n,i} of cubes){
        const height=.22+Math.sqrt(n)*.98
        const corners=y=>[[x,z],[x+.86,z],[x+.86,z+.86],[x,z+.86]].map(([a,b])=>project(a,y,b))
        const top=corners(height), base=corners(0)
        const colors=i===chosen?['#fffcdf','#ff9765','#e26233']:n>15?['#ffad63','#ed6634','#ac3826']:n>4?['#69e5e7','#19999f','#196489']:n?['#6d9ac4','#28537d','#133354']:['#20364e','#0e2036','#122943']
        for(const [j,k] of [[C>0?2:0,C>0?3:1],[S>0?1:3,S>0?2:0]]){
          face([base[j],base[k],top[k],top[j]],colors[j%2+1])
        }
        face(top,colors[0])
        targets.push({i,p:top[0],q:top[2]})
      }
    }
    const schedule=()=>{if(visible&&!frame) frame=requestAnimationFrame(draw)}
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()})
    observer.observe(canvas)
    const size=new ResizeObserver(()=>{
      const scale=Math.min(2,devicePixelRatio)
      canvas.width=canvas.clientWidth*scale
      canvas.height=canvas.clientHeight*scale
      schedule()
    })
    size.observe(canvas)
    function start(e){drag.start=e.clientX;canvas.setPointerCapture(e.pointerId)}
    function move(e){
      if(drag.start===null)return
      const dx=e.clientX-drag.start
      if(Math.abs(dx)>2){drag.start=e.clientX;setAngle(t=>((t+dx*.45+540)%360)-180)}
    }
    function stop(){drag.start=null}
    function select(e){
      const scale=canvas.width/canvas.clientWidth
      let nearest=Infinity, day
      for(const {i,p,q} of targets){
        const distance=Math.hypot(e.offsetX*scale-(p[0]+q[0])/2,e.offsetY*scale-(p[1]+q[1])/2)
        if(distance<nearest){day=i;nearest=distance}
      }
      if(day!==undefined&&nearest<36*scale) choose(day)
    }
    canvas.onpointerdown=start;canvas.onpointermove=move;canvas.onpointerup=stop;canvas.onlostpointercapture=stop;canvas.onclick=select
    if(!full) window.addEventListener('scroll',schedule,{passive:true})
    return ()=>{
      observer.disconnect();size.disconnect();cancelAnimationFrame(frame)
      window.removeEventListener('scroll',schedule)
      canvas.onpointerdown=canvas.onpointermove=canvas.onpointerup=canvas.onlostpointercapture=canvas.onclick=null
    }
  },[angle,chosen,full])
  return <div className="field">
    <canvas ref={ref} aria-label="3D GitHub activity. Drag to rotate or select a column to inspect a day."/>
    <div className="rotation"><button className="circle" aria-label="Rotate left" onClick={()=>setAngle(a=>a-15)}>↶</button>
      <span>{date(chosen)} · {days[chosen]} {days[chosen]===1?'contribution':'contributions'}</span>
      <button className="circle" aria-label="Rotate right" onClick={()=>setAngle(a=>a+15)}>↷</button>
    </div>
    {full && <input aria-label="Inspect date" type="range" min="0" max="363" value={chosen} onChange={e=>choose(+e.target.value)}/>}
  </div>
}
export function Atlas({full=false}){
  return <section className={'atlas '+(full?'full':'wrap')} id="github">
    <div className="atlas-copy">
      <p className="kicker">GitHub · @starkbbk</p>
      <h2>Code city<span>.</span></h2>
      <p>Each tower is one day of my GitHub activity. Drag to rotate the city or tap a rooftop to inspect a date.</p>
      <div className="numbers"><b>{total.toLocaleString('en-US')}</b> contributions · 52 weeks</div>
      <small>17 Dec 2025 – 15 Dec 2026</small>
      <div className="atlas-actions">
        <a className="primary" href={full?'https://github.com/starkbbk':'/github'}>{full?'Visit GitHub':'Explore in 3D'}<Icon name="out"/></a>
        <a className="source" href="#more">Projects <Icon name="down" size={16}/></a>
      </div>
    </div>
    <Terrain full={full}/>
  </section>
}

export function Coding({reduced}) {
  const ref=useRef(null)
  useEffect(()=>{
    const el=ref.current
    const observe=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting && !el.poster) el.poster='/code.webp'
      if(entry.isIntersecting&&!reduced){
        if(!el.src) loadFilm(el)
        el.play().catch(()=>{})
      }else el.pause()
    })
    const resume = () => {
      if (!reduced && el.getBoundingClientRect().top < innerHeight && el.getBoundingClientRect().bottom > 0) el.play().catch(()=>{})
    }
    el.addEventListener('loadeddata',resume)
    observe.observe(el)
    return ()=>{observe.disconnect();el.removeEventListener('loadeddata',resume)}
  },[reduced])
  return <figure className="portrait reveal">
    <video ref={ref} loop muted playsInline preload="none" aria-label="Illustrated programmer writing a workflow in a rainy night studio"/>
    <figcaption className="micro"><span className="pin"/> Kanpur, India</figcaption>
  </figure>
}
