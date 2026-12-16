import {
  CanvasTexture, CatmullRomCurve3, CircleGeometry, CylinderGeometry,
  ExtrudeGeometry, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  Shape, SphereGeometry, SRGBColorSpace, TorusGeometry, TubeGeometry, Vector3,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

const pi = Math.PI
const metal = (color, roughness = .27, metalness = .74) =>
  new MeshStandardMaterial({ color, metalness, roughness })
const light = color => new MeshBasicMaterial({ color })
function add(parent, object, x=0, y=0, z=0) {
  object.position.set(x,y,z)
  parent.add(object)
  return object
}
const group = (parent,...pos) => add(parent, new Group(), ...pos)
const mesh = (parent,geometry,material,...pos) => add(parent,new Mesh(geometry,material),...pos)
const box = (parent,material,w,h,d,r,...pos) => mesh(parent,new RoundedBoxGeometry(w,h,d,3,r),material,...pos)
const ball = (parent,material,r,...pos) => mesh(parent,new SphereGeometry(r,24,16),material,...pos)
const ring = (parent,material,r,t,...pos) => mesh(parent,new TorusGeometry(r,t,10,72),material,...pos)
function disc(parent,material,r,d,...pos){
  const body = mesh(parent,new CylinderGeometry(r,r,d,72),material,...pos)
  body.rotation.x = pi/2
  return body
}
function pipe(parent, material, r, points) {
  const path = new CatmullRomCurve3(points.map(p=>new Vector3(...p)))
  return mesh(parent, new TubeGeometry(path,32,r,10,false), material)
}
function plate(parent,material,points,depth,bevel,...pos) {
  const shape = new Shape()
  points.forEach(([x,y],i)=>i ? shape.lineTo(x,y) : shape.moveTo(x,y))
  shape.closePath()
  return mesh(parent,new ExtrudeGeometry(shape,{
    depth, bevelThickness:bevel, bevelSize:bevel, bevelSegments:5,
  }),material,...pos)
}

function quorum(root) {
  const jade = metal(0x27c9a5), silver = metal(0xb5ffec,.17), face = metal(0x0a635e,.23,.55)
  const rim = light(0x6cffe4)
  const shield = group(root)
  const outline = [[0,1.05],[.9,.7],[.84,-.05],[.69,-.46],[.45,-.76],[0,-1.06],
    [-.45,-.76],[-.69,-.46],[-.84,-.05],[-.9,.7]]
  plate(shield,jade,outline,.24,.095,0,0,-.25)
  plate(shield,silver,outline,.04,.035,0,0,.06)
  plate(shield,face,outline,.09,.04,0,0,.1).scale.set(.9,.9,1)
  plate(shield,rim,outline,.02,.01,0,0,.224).scale.set(.78,.78,1)
  plate(shield,face,outline,.02,.012,0,0,.243).scale.set(.76,.76,1)
  const tick = plate(shield,silver,[[-.43,.01],[-.32,.13],[-.12,-.06],[.36,.41],[.47,.28],[-.12,-.29]],.06,.025,0,0,.3)
  shield.rotation.z = -.09
  const track = group(root)
  track.rotation.set(1.16,.12,.24,'ZXY')
  const satellites = group(track)
  ring(track,jade,1.59,.014)
  ring(track,silver,1.67,.005)
  for(let i=0;i<5;i++) {
    const a = i*2*pi/5
    const node = group(satellites,Math.cos(a)*1.59,Math.sin(a)*1.59)
    ball(node,i%2?jade:silver,.105)
    ring(node,rim,.142,.012).rotation.x = pi/2
  }
  return t=>{
    shield.rotation.y = -.42 + .3*Math.sin(t*.78)
    tick.position.z = .34 + .06*Math.sin(t*1.7)
    track.rotation.z = .32 + .15*Math.cos(t*.65)
    satellites.rotation.z = t*.55
  }
}

function assist(root) {
  const lavender = metal(0xcb9fff,.22,.48), violet = metal(0x7a4ce6,.29,.52)
  const gold = metal(0xffbe60,.24), white=metal(0xfff6da,.21,.5)
  const stack = group(root,-.08,0,-.08)
  const rear = group(stack,-.03,.16,-.43)
  box(rear,violet,2.4,1.51,.125,.06)
  box(rear,lavender,2.34,.24,.035,.01,0,.43,.069)
  const card = group(stack,0,-.12,.06)
  box(card,lavender,2.42,1.53,.14,.068)
  box(card,violet,2.35,1.46,.045,.02,0,0,.071)
  box(card,gold,.45,.34,.07,.03,-.72,.24,.11)
  const engraving=metal(0x89532b)
  for(let i=-1;i<=1;i++) box(card,engraving,.44,.012,.01,.003,-.72,.24+i*.073,.146)
  box(card,engraving,.218,.22,.025,.01,-.72,.24,.15)
  box(card,gold,.193,.2,.025,.01,-.72,.24,.16)
  for(let i=0;i<12;i++) ball(card,white,.026,-.93+i*.102+Math.floor(i/4)*.12,-.205,.107)
  box(card,lavender,.69,.055,.04,.02,-.62,-.46,.106)
  for(let i=0;i<3;i++){
    const r=.14+i*.09
    const signal=mesh(card,new TorusGeometry(r,.017,8,16,1.45),white,.63,.34,.11)
    signal.rotation.z=-.725
  }
  const coin=group(root,.86,-.57,.66)
  disc(coin,gold,.54,.13)
  ring(coin,white,.5,.045,0,0,.067)
  ring(coin,gold,.527,.018,0,0,-.056)
  ring(coin,white,.42,.011,0,0,.069)
  pipe(coin,white,.047,[[.155,.17,.1],[0,.24,.1],[-.16,.15,.1],[-.11,.05,.1],[.11,-.03,.1],[.16,-.15,.1],[0,-.23,.1],[-.16,-.17,.1]])
  box(coin,white,.04,.63,.04,.02,0,0,.105)
  return t=>{
    stack.rotation.set(.26,-.46+.15*Math.cos(t*.85),.27)
    rear.rotation.z = .13 + .09*Math.sin(t)
    rear.position.y=.16+.1*Math.cos(t*1.28)
    coin.position.y = -.57 + .12*Math.sin(t*1.65)
    coin.rotation.set(-.14,.29+Math.sin(t*1.1)*.5,-.18)
  }
}

function tutor(root) {
  const copper = metal(0xff8844,.27,.59), rim = metal(0xffc59b,.24)
  const dark=metal(0x321c29,.38,.53), amber=light(0xffac5a)
  const stand = group(root)
  const head = group(stand,0,.28)
  box(head,copper,1.04,1.72,.86,.427)
  box(head,dark,.76,1.07,.18,.089,0,.11,.335)
  for(let i=0;i<7;i++) {
    box(head,rim,.79,.07,.12,.035,0,.53-i*.14,.39)
  }
  box(head,copper,.092,1.09,.103,.04,0,.11,.43)
  disc(head,dark,.109,.08,0,-.585,.372)
  disc(head,amber,.057,.08,0,-.585,.393)
  for(const sign of [-1,1]){
    box(stand,copper,.123,.54,.18,.06,sign*.68,-.12)
    const bolt=group(stand,sign*.688,.073)
    bolt.rotation.y=sign*pi/2
    disc(bolt,rim,.156,.21)
    disc(bolt,dark,.096,.065,0,0,.089)
    box(bolt,copper,.114,.018,.024,.008,0,0,.125).rotation.z=-.64
  }
  const cradle = mesh(stand,new TorusGeometry(.68,.066,12,48,pi),copper,0,-.328)
  cradle.rotation.z=pi
  box(stand,rim,.155,.32,.16,.075,0,-1.139)
  const foot=group(stand,0,-1.31)
  foot.rotation.x=-pi/2
  disc(foot,copper,.579,.11)
  ring(foot,rim,.553,.035,0,0,.059)
  const levels=[]
  for(const side of [-1,1]){
    for(let i=0;i<5;i++) levels.push(box(root,i%2?copper:amber,.055,.45,.055,.026,side*(1+i*.14),.02,-.24))
  }
  return t=>{
    head.rotation.x=-.23+.17*Math.sin(t*1.43)
    stand.rotation.set(.14,-.4+.22*Math.sin(t*.95),-.1)
    levels.forEach((bar,i)=>bar.scale.y=.24 + (1.31+.9*Math.cos(i*2.6)) * Math.abs(Math.sin(t*3.6+i*2.23)))
  }
}

// Concentric glass, reflections and iris blades inside the rotating focus ring.
function glass() {
  const texture=document.createElement('canvas')
  texture.width=texture.height=512
  const ctx=texture.getContext('2d')
  const fill=ctx.createRadialGradient(256,256,40,256,256,256)
  ;['#040c20','#112669','#326dd1','#05132b','#302486','#0b1a31'].forEach((color,i)=>fill.addColorStop(i/5,color))
  ctx.fillStyle=fill
  ctx.fillRect(0,0,512,512)
  for(let i=0;i<9;i++){
    ctx.save()
    ctx.translate(256,256)
    ctx.rotate(i*2*pi/9)
    ctx.fillStyle='#0107209c'
    ctx.strokeStyle='#90ccff9e'
    ctx.beginPath()
    ctx.moveTo(72,0)
    ctx.lineTo(123,128)
    ctx.lineTo(72,168)
    ctx.lineTo(55,46)
    ctx.closePath()
    ctx.fill()
    ctx.stroke()
    ctx.restore()
  }
  for (const [x,y,r,color] of [[157,136,109,'#92edff'],[325,392,80,'#9968ff'],[214,206,34,'#72adfc']]){
    const glow = ctx.createRadialGradient(x,y,1,x,y,r)
    glow.addColorStop(0,color)
    glow.addColorStop(1,color+'00')
    ctx.fillStyle=glow
    ctx.fillRect(0,0,512,512)
  }
  const map = new CanvasTexture(texture)
  map.colorSpace = SRGBColorSpace
  return new MeshBasicMaterial({map})
}
function viewer(root) {
  const blue=metal(0x3c8efe,.2), chrome=metal(0x87caff,.19)
  const dark=metal(0x162743,.32), cyan=light(0x54dbff)
  const barrel=group(root)
  for (const [r,d,z,m] of [[.87,.29,-.68,dark],[.92,.07,-.59,chrome],[1,.38,-.36,dark],
    [1.03,.08,-.177,blue],[.96,.5,.09,dark],[1.065,.27,.42,dark],[1.04,.06,.553,chrome],[1.01,.08,.61,dark]]){
    disc(barrel,m,r,d,0,0,z)
  }
  for (const [r,z,m] of [[.92,-.66,blue],[1,-.52,chrome],[1,-.24,blue],[.96,.16,cyan],[1.07,.31,blue],[.976,.654,blue],[.85,.662,chrome],[.76,.67,cyan]]){
    ring(barrel,m,r,.019,0,0,z)
  }
  const focus = group(barrel)
  for(let i=0;i<60;i++){
    const a=i*2*pi/60
    box(focus,i%5===0?chrome:blue,.028,.02,i%5===0?.247:.148,.007,Math.sin(a)*1.065,Math.cos(a)*1.065,.438).rotation.z=-a
  }
  mesh(barrel,new CircleGeometry(.76,72),glass(),0,0,.664)
  const brackets = group(root,0,0,1)
  for(const x of [-1,1])for(const y of [-1,1]){
    box(brackets,cyan,.31,.035,.035,.01,x*1.17,y*1.09)
    box(brackets,cyan,.035,.31,.035,.01,x*1.31,y*.95)
  }
  const scan = box(brackets,cyan,2.63,.018,.02,.007)
  return t=>{
    barrel.rotation.set(-.29+.1*Math.sin(t),.57+.21*Math.cos(t*.7),.15)
    focus.rotation.z=t*.34
    scan.position.y=1.07*Math.sin(t*1.38+.62)
  }
}

export const models = [quorum,assist,tutor,viewer]
