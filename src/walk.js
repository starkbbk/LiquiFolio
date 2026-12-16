// Two-link inverse kinematics. Keep the stance foot on the ground while
// the other foot lifts, then alternate. All poses depend only on scroll.
export function makeWalk(root) {
  const layer = root.querySelector('.crossing')
  const walker = layer.querySelector('.walker')
  const rig = layer.querySelector('.body-rig')
  const text = layer.querySelector('.walk-title')
  const rotate = (el,a)=>el.setAttribute('transform','rotate('+a*180/Math.PI+')')
  const joints = ['thigh','shin','shoe','arm','wrist'].map(k=>layer.querySelectorAll('.'+k))
  const [thigh,shin,shoe,arm,wrist] = joints
  return (progress,opacity,cycles)=>{
    layer.style.opacity=opacity
    if (!opacity) return
    const phase = progress * cycles
    const bob = 4 + 6 * Math.cos(phase*4*Math.PI)
    rig.setAttribute('transform','translate(0 '+bob+')')
    walker.style.left=(13+75*progress)+'%'
    text.style.transform='translate3d(0,'+(47-95*progress)+'px,0)'
    text.style.opacity=Math.min(1,progress*6,(1-progress)*5)
    for(let n=0;n<2;n++){
      const s=(phase+n*.5)%1
      const swing=Math.max(0,Math.sin((s-.5)*Math.PI*2))
      const x=s<.5?33-132*s:-33*Math.cos((s-.5)*2*Math.PI)
      const y=117-bob-swing*26
      const d=Math.min(117.99,Math.hypot(x,y))
      const a=-Math.atan2(x,y)-Math.acos((d*d+61**2-57**2)/(122*d))
      const knee=Math.acos((d*d-61**2-57**2)/(2*61*57))
      rotate(thigh[n],a)
      rotate(shin[n],knee)
      rotate(shoe[n],-a-knee+swing*.48)
      rotate(arm[n],.48*Math.cos(s*2*Math.PI)+.18)
      rotate(wrist[n],-.37-swing*.36)
    }
  }
}
