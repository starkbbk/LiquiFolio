import {
  CanvasTexture, DirectionalLight, EquirectangularReflectionMapping,
  Group, HemisphereLight, OrthographicCamera, Scene, SRGBColorSpace, WebGLRenderer,
} from 'three'
import { models } from './objects'

// Softboxes painted into a small reflection map keep the metal readable as it turns.
function studioLight() {
  const canvas=document.createElement('canvas')
  canvas.width=512
  canvas.height=256
  const ctx=canvas.getContext('2d')
  const gradient=ctx.createLinearGradient(0,0,0,256)
  ;['#dee9ff','#526a92','#1e2740','#5c6585','#0a0e22'].forEach((color,i)=>gradient.addColorStop(i/4,color))
  ctx.fillStyle=gradient
  ctx.fillRect(0,0,512,256)
  ctx.fillStyle='white'
  for(const rect of [[0,46,512,19],[70,84,43,135],[172,78,6,124],[238,97,46,90],[394,92,96,35],[351,78,9,138]]) ctx.fillRect(...rect)
  const texture=new CanvasTexture(canvas)
  texture.mapping=EquirectangularReflectionMapping
  texture.colorSpace=SRGBColorSpace
  return texture
}

// All four exhibits share a single context. Only the visible viewports are lit.
export function mountGallery(grid, canvas) {
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})
  if(!gl) return
  const renderer=new WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
  renderer.autoClear=false
  const environment=studioLight()
  const scene=new Scene()
  scene.environment=environment
  scene.environmentIntensity=1.47
  const key=new DirectionalLight(0xfff8ee,2.2)
  key.position.set(-3,4,5)
  const rim=new DirectionalLight(0xc1daff,2.8)
  rim.position.set(4,2,-4)
  scene.add(key,rim,new HemisphereLight(0xfffaff,0x536184,1.4))
  const camera=new OrthographicCamera(-1,1,1,-1,.1,30)
  camera.position.z=7
  const items=Array.from(grid.querySelectorAll('.exhibit'),(card,index)=>{
    const object=new Group()
    const animate=models[index](object)
    scene.add(object)
    object.visible=false
    const item={card,object,animate,art:card.querySelector('.model'),x:0,y:0,hover:0}
    return item
  })

  let frame=0,prev=0,time=0,ratio=1
  function draw(ms) {
    frame=0
    if(gl.isContextLost() || !items.some(item=>item.visible) || document.hidden) return
    frame=requestAnimationFrame(draw)
    if(ms-prev<30) return
    const dt=Math.min(.055,(ms-prev)/1000)
    time+=dt
    prev=ms
    const scroll=grid.getBoundingClientRect().top
    renderer.clear()
    for(const item of items){
      const {card,object,animate,top,x,y,size,left,bottom}=item
      if(!item.visible || !size) continue
      const fraction=1-2*(scroll+top+size*.5)/innerHeight
      const focus=card.matches(':hover, :focus-visible')?1:0
      const follow=1-Math.exp(-dt*6)
      item.hover+=(focus-item.hover)*follow
      object.rotation.y+=(x*.52+fraction*.2-object.rotation.y)*follow
      object.rotation.x+=(-y*.44-object.rotation.x)*follow
      object.position.y=.064*Math.sin(time*1.38+left/90)
      object.scale.setScalar((1+item.hover*.078)/1.91)
      animate(time+item.hover*.48)
      renderer.setViewport(Math.round(left*ratio),Math.round(bottom*ratio),Math.round(size*ratio),Math.round(size*ratio))
      object.visible=true
      renderer.render(scene,camera)
      object.visible=false
      card.classList.add('rendered')
    }
  }
  function start(){
    if(!frame) frame=requestAnimationFrame(draw)
  }
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries) {
      const item=items.find(item=>item.art===entry.target)
      item.visible=entry.isIntersecting
      if(!item.visible) item.card.classList.remove('rendered')
    }
    start()
  },{rootMargin:'90px 0px'})
  const resize=new ResizeObserver(()=>{
    const bounds=grid.getBoundingClientRect()
    ratio=Math.min(Math.max(1.5,devicePixelRatio),1.85,4096/Math.max(bounds.width,bounds.height))
    renderer.setSize(Math.round(bounds.width*ratio),Math.round(bounds.height*ratio),false)
    for(const item of items){
      const rect=item.art.getBoundingClientRect()
      const size=Math.min(rect.height,rect.width)
      Object.assign(item,{size,left:rect.left-bounds.left+(rect.width-size)/2,
        top:rect.top-bounds.top,bottom:bounds.bottom-rect.bottom+(rect.height-size)/2})
    }
    start()
  })
  function aim(event){
    if(event.pointerType==='touch') return
    const item=items.find(item=>item.card===event.currentTarget)
    const rect=item.card.getBoundingClientRect()
    item.x=(event.clientX-rect.left)/rect.width-.5
    item.y=(event.clientY-rect.top)/rect.height-.5
  }
  function reset(event){
    const item=items.find(item=>item.card===event.currentTarget)
    item.x=item.y=0
  }
  function clear() {
    cancelAnimationFrame(frame)
    frame=0
    for(const {card} of items) card.classList.remove('rendered')
  }
  canvas.addEventListener('webglcontextlost',clear)
  canvas.addEventListener('webglcontextrestored',start)
  document.addEventListener('visibilitychange',start)
  resize.observe(grid)
  for(const {card,art} of items){
    card.addEventListener('pointermove',aim)
    card.addEventListener('pointerleave',reset)
    resize.observe(art)
    observer.observe(art)
  }
  return ()=>{
    clear()
    observer.disconnect()
    resize.disconnect()
    document.removeEventListener('visibilitychange',start)
    canvas.removeEventListener('webglcontextlost',clear)
    canvas.removeEventListener('webglcontextrestored',start)
    for(const {card} of items){
      card.removeEventListener('pointermove',aim)
      card.removeEventListener('pointerleave',reset)
    }
    scene.traverse(node=>{
      node.geometry?.dispose()
      node.material?.map?.dispose()
      node.material?.dispose()
    })
    environment.dispose()
    renderer.dispose()
  }
}
