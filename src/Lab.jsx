import { useState, useEffect } from 'react'
import { Icon } from './Controls'
import Mac from './Mac'
import { Atlas } from './Atlas'
import Gallery from './Gallery'

const examples = [
  ['FlowCron','A webhook starts the workflow. A condition decides whether to send an email or write a database record.','FlowCron','Trigger','Check condition','Run action'],
  ['Multiset Descent','The first few terms climb quickly. A different measure, based on nested multisets, decreases at every step.','lean-multiset-descent','Start at 4','Change base','Subtract one'],
  ['ToolBoxHub','Follow the path from an audio recording to a transcript you can search and reuse.','ToolBoxHub','Audio input','Transcribe','Read text'],
]
export default function Lab({city}){
  const [reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(()=>{
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(motion.matches)
    motion.addEventListener('change',update)
    if(location.hash==='#more') document.getElementById('more')?.scrollIntoView({behavior:'instant'})
    return ()=>motion.removeEventListener('change',update)
  },[])
  const [index,select]=useState(0)
  const [name,summary,repo,...steps]=examples[index]
  return <main className="lab">
    <header><a href="/#home">← Portfolio</a><a href={city?'/studio':'/github'}>{city?'Project studio':'Code city'} ↗</a></header>
    {city?<><Atlas full/><Gallery full reduced={reduced}/></>:<section>
      <p className="kicker">Project studio</p>
      <div className="tabs">{examples.map(([label],i)=><button key={label} aria-pressed={i===index} onClick={()=>select(i)}>{label}</button>)}</div>
      <div className="study" key={index}>
        <div><h1>{name}<span>.</span></h1><p>{summary}</p>
        <ol>{steps.map(item=><li key={item}>{item}</li>)}</ol>
        <a className="primary" href={'https://github.com/starkbbk/'+repo}>View source <Icon name="out"/></a></div>
        <div className="display"><Mac index={index}/></div>
      </div>
    </section>}
  </main>
}
