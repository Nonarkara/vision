// The live 3D view and its instrument overlay. The original painter remains the
// working fallback for unavailable/lost WebGL; it never blocks the lesson.
import { at } from './track.js?v=1.33.0'
import { FrameMesh } from './mesh.js?v=1.33.0'
import { createGpu, SKIES } from './gpu.js?v=1.33.0'
import { streetMesh, movingMesh } from './scene.js?v=1.33.0'
import { cameraState, screenPoint } from './vehicle.js?v=1.33.0'
import { createMarks, insight, lampsNear } from './marks.js?v=1.33.0'
import { drawWindshield } from './perspective.js?v=1.33.0'
import { labelName } from './draw.js?v=1.33.0'
import { ITEMS, offset } from './street.js?v=1.33.0'

// Exact segment/box intersection in each building's own horizontal frame.
// A long bus on a bend must not put its follow camera inside a shophouse.
function blocked(eye,target,world) {
  if(!world)return false
  return world.street.items.some(o=>{
    if(o.kind!=='building')return false
    const c=Math.cos(o.h),s=Math.sin(o.h),local=p=>[(p.x-o.x)*c+(p.y-o.y)*s,-(p.x-o.x)*s+(p.y-o.y)*c,p.z]
    const a=local(eye),b=local(target),mins=[-o.depth/2-.15,-o.width/2-.15,0],maxs=[o.depth/2+.15,o.width/2+.15,o.height+.3]
    let lo=0,hi=1
    for(let i=0;i<3;i++){
      const d=b[i]-a[i]
      if(Math.abs(d)<1e-9){if(a[i]<mins[i]||a[i]>maxs[i])return false;continue}
      const t0=(mins[i]-a[i])/d,t1=(maxs[i]-a[i])/d
      lo=Math.max(lo,Math.min(t0,t1));hi=Math.min(hi,Math.max(t0,t1))
      if(lo>hi)return false
    }
    return hi>0&&lo<1
  })
}
/** orbit: { yaw, lift, zoom } from dragging. Zero yaw and lift is the chase camera. */
export function viewState(car,mode='follow',world,orbit) {
  const view=cameraState(car)
  const turned=orbit&&(Math.abs(orbit.yaw)>.01||Math.abs(orbit.lift)>.01||orbit.zoom!==1)
  if(mode==='above'||(mode==='follow'&&turned)){
    const above=mode==='above',yaw=orbit?.yaw??0,zoom=orbit?.zoom??1
    const tilt=Math.max(.10,Math.min(1.35,(above?.80:.30)+(orbit?.lift??0)))
    const target={x:car.x+Math.cos(car.h)*(above?9:0),y:car.y+Math.sin(car.h)*(above?9:0),z:(car.dims?.H??1.5)*.55}
    const wanted=(above?38:Math.max(9.5,(car.dims?.L??4.4)*2))*zoom,angle=car.h+Math.PI+yaw
    // Come in closer rather than look through a shophouse.
    for(let distance=wanted;;distance*=.82){
      view.x=target.x+Math.cos(angle)*Math.cos(tilt)*distance
      view.y=target.y+Math.sin(angle)*Math.cos(tilt)*distance
      view.z=target.z+Math.sin(tilt)*distance
      if(distance<4||!blocked(view,target,world))break
    }
    view.h=Math.atan2(target.y-view.y,target.x-view.x)
    view.pitch=Math.atan2(target.z-view.z,Math.hypot(target.x-view.x,target.y-view.y))+(above?.06:.15)
    return view
  }
  if(mode==='follow'){
    const distance=Math.max(9,(car.dims?.L??4.4)*2),behind=at(car.route,car.s-distance)
    view.x=behind.x;view.y=behind.y
    view.h=Math.atan2(car.y-view.y,car.x-view.x)
    const target={x:car.x,y:car.y,z:(car.dims?.H??1.5)*.55},base=Math.max(4.1,(car.dims?.H??1.5)*1.6)
    view.z=base
    for(const height of [base,base+3,base+7,19]){
      view.z=height
      if(!blocked(view,target,world))break
    }
    if(blocked(view,target,world)){
      view.x=car.x-Math.cos(car.h)*2;view.y=car.y-Math.sin(car.h)*2;view.z=19
      view.h=car.h
    }
    view.pitch=Math.atan2(target.z-view.z,Math.hypot(car.x-view.x,car.y-view.y))+.18
  }
  return view
}

/** The world a fraction of a step later, for drawing only. The simulation runs
 *  at 30 steps a second; without this, motion is only as smooth as that. */
export function between(world,lead) {
  if(!(lead>0))return world
  const cars=world.cars.map(car=>{
    if(!(car.v>.05)||car.frozen>0)return car
    const s=car.s+car.v*lead,p=at(car.route,s)
    return {...car,s,x:p.x,y:p.y,h:p.h}
  })
  const walkers=world.walkers.map(o=>{
    if(o.rider){const p=at(o.route,o.s+o.v*lead);return {...o,...offset(p,o.laneOffset),h:p.h,travel:o.travel+o.v*lead}}
    return o.vx||o.vy?{...o,x:o.x+(o.vx||0)*lead,y:o.y+(o.vy||0)*lead}:o
  })
  return Object.assign(Object.create(world),{cars,walkers,t:world.t+lead})
}

function objectBounds(view,o,w,h) {
  const dims=o.dims??ITEMS[o.kind]?.dims??{L:.8,W:.6,H:1.7},pts=[]
  for(const x of [-.5,.5])for(const y of [-.5,.5])for(const z of [0,dims.H]){
    const a=x*dims.L,b=y*dims.W,heading=o.h??0
    const p=screenPoint(view,{x:o.x+Math.cos(heading)*a-Math.sin(heading)*b,y:o.y+Math.sin(heading)*a+Math.cos(heading)*b,z},w,h)
    if(p)pts.push(p)
  }
  if(!pts.length)return null
  return {left:Math.max(-w,Math.min(...pts.map(p=>p.x))),right:Math.min(w*2,Math.max(...pts.map(p=>p.x))),top:Math.max(-h,Math.min(...pts.map(p=>p.y))),bottom:Math.min(h*2,Math.max(...pts.map(p=>p.y)))}
}
function detections(g,view,car,world,w,h,language,occupied) {
  if(car.blind)return
  const labels = []
  for(const tr of car.tracks.values()){
    const o=tr.obj.kind==='car'?world.cars[tr.obj.id-1]??tr.obj:tr.obj,b=objectBounds(view,o,w,h)
    if(!b||b.right<0||b.left>w||b.bottom<0||b.top>h)continue
    const binding=car.decision.targetId===o.id
    g.strokeStyle=binding?'#eb5324':'#ebd3a2';g.lineWidth=binding?2:1
    g.setLineDash(world.t-tr.last>.2?[5,4]:[])
    // Corner brackets leave the physical shape legible inside its detection.
    const arm=Math.min(13,(b.right-b.left)/3,(b.bottom-b.top)/3)
    for(const [x,y,sx,sy]of[[b.left,b.top,1,1],[b.right,b.top,-1,1],[b.left,b.bottom,1,-1],[b.right,b.bottom,-1,-1]]){
      g.beginPath();g.moveTo(x,y+arm*sy);g.lineTo(x,y);g.lineTo(x+arm*sx,y);g.stroke()
    }
    g.setLineDash([])
    const distance = Math.hypot(o.x-car.x,o.y-car.y)
    const label = `${labelName(tr.label,language)} ${Math.round(tr.conf*100)}% · ${Math.round(distance)} m`
    labels.push({ label, b, distance, binding })
  }
  // Keep the cause of braking legible first. Less important objects keep
  // their brackets when there is no room for another readable label.
  labels.sort((a,b) => Number(b.binding)-Number(a.binding) || a.distance-b.distance)
  g.font = '11px "IBM Plex Mono", "IBM Plex Sans Thai", monospace'
  // In a crowd, name the cause and the nearest few. Brackets mark the rest.
  let room = w < 520 ? 4 : 7
  for (const { label, b, binding } of labels) {
    if (!room) break
    const tw = g.measureText(label).width+8
    const x = Math.max(4,Math.min(w-tw-4,b.left))
    for (const offset of [0,-18,18]) {
      const y = Math.max(3,Math.min(h-20,b.top-19+offset))
      const box = { x, y, right:x+tw, bottom:y+17 }
      if (occupied.some(o => o.x<box.right && o.right>x && o.y<box.bottom && o.bottom>y)) continue
      occupied.push(box)
      g.fillStyle='#051230';g.fillRect(x,y,tw,17);g.fillStyle=binding?'#eb5324':'#ebd3a2';g.fillText(label,x+4,y+12)
      room--
      break
    }
  }
}
const WORDS={
  wants:{th:m=>`อยากเว้น ${m} ม.`,en:m=>`wants ${m} m clear`,zh:m=>`希望留出 ${m} 米`},
  has:{th:m=>` · มี ${m} ม.`,en:m=>` · has ${m} m`,zh:m=>` · 现有 ${m} 米`},
  sight:{th:m=>`มองเห็นถึง ${m} ม.`,en:m=>`sees to ${m} m`,zh:m=>`能看到 ${m} 米`},
}
/** Words beside the strip and the sight line, so neither needs a legend. */
function explainRoad(g,view,car,world,w,h,language,occupied) {
  const info=insight(car,world),words=[]
  if(!info)return words
  const place=(s,side,text,colour)=>{
    const p=offset(at(car.route,s),side),q=screenPoint(view,{...p,z:.1},w,h)
    if(!q||q.x<0||q.x>w||q.y<0||q.y>h-22)return
    g.font='600 12px "IBM Plex Sans", "IBM Plex Sans Thai", sans-serif'
    const tw=g.measureText(text).width+12,x=Math.max(4,Math.min(w-tw-4,q.x+6)),y=Math.min(h-24,q.y-10),box={x,y,right:x+tw,bottom:y+20}
    if(occupied.some(o=>o.x<box.right&&o.right>x&&o.y<box.bottom&&o.bottom>y))return
    occupied.push(box)
    words.push(()=>{g.font='600 12px "IBM Plex Sans", "IBM Plex Sans Thai", sans-serif';g.fillStyle='#051230';g.fillRect(x,y,tw,20);g.fillStyle=colour;g.fillText(text,x+6,y+14)})
  }
  const wanted=Math.round(info.gap)
  place(info.start+info.wanted*.5,1.05,WORDS.wants[language](wanted)+(info.reacting&&info.has!=null?WORDS.has[language](Math.round(info.has)):''),info.signal?'#eb5324':'#ebd3a2')
  place(car.s+info.sight,2.7,WORDS.sight[language](Math.round(info.sight)),'#ebd3a2')
  return words
}
function cockpit(g,car,view,w,h) {
  // A right-hand-drive wheel and a real speed dial, not an invented dashboard.
  const top=h*.88
  g.fillStyle='#273438';g.beginPath();g.moveTo(0,h);g.lineTo(w*.06,top);g.quadraticCurveTo(w*.5,h*.82,w*.94,top);g.lineTo(w,h);g.closePath();g.fill()
  g.strokeStyle='#6c7c7e';g.lineWidth=1;g.beginPath();g.moveTo(w*.07,top+2);g.quadraticCurveTo(w*.5,h*.83,w*.93,top+2);g.stroke()
  // Slender A-pillars establish a vehicle interior without covering the road.
  for(const side of [0,1]){g.fillStyle='#344348';g.beginPath();g.moveTo(side*w,0);g.lineTo((side?.985:.015)*w,0);g.lineTo((side?.945:.055)*w,top);g.lineTo(side*w,h);g.closePath();g.fill()}
  const radius=h*.16,cx=w*.76,cy=h*1.035
  g.save();g.translate(cx,cy);g.rotate(view.rig.steering*3.1)
  g.strokeStyle='#152125';g.lineWidth=Math.max(7,h*.032);g.beginPath();g.arc(0,0,radius,0,Math.PI*2);g.stroke()
  g.strokeStyle='#7b8888';g.lineWidth=Math.max(2,h*.009)
  for(const angle of [0,Math.PI,Math.PI/2]){g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(angle)*radius*.88,Math.sin(angle)*radius*.88);g.stroke()}
  g.restore()
  const speed=Math.round(car.v*3.6)
  g.fillStyle='#b6bfc1';g.font=`600 ${Math.max(12,h*.05)}px "IBM Plex Mono", monospace`;g.textAlign='center'
  g.fillText(`${speed}`,w*.47,h*.968);g.textAlign='left'
}
function weatherGlass(g,world,w,h,mode,view) {
  if(world.weather==='sun'){
    // Veiling glare is a weather cue: it appears only when the camera faces the
    // sun, and it washes out the part of the picture the sun is in.
    const d=SKIES.sun.dir,p=screenPoint(view,{x:view.x+d[0]*500,y:view.y+d[1]*500,z:view.z+d[2]*500},w,h)
    if(p){
      const r=h*.95,glare=g.createRadialGradient(p.x,p.y,0,p.x,p.y,r)
      glare.addColorStop(0,'rgba(255,244,208,.78)');glare.addColorStop(.25,'rgba(255,240,200,.34)');glare.addColorStop(1,'rgba(255,240,200,0)')
      g.fillStyle=glare;g.fillRect(p.x-r,p.y-r,r*2,r*2)
    }
  }
  if(world.weather!=='rain')return
  const time=world.t
  g.strokeStyle='rgba(219,232,229,.42)';g.lineWidth=1
  for(let i=0;i<42;i++){
    const x=((i*137)%997)/997*w,y=((i*73+time*190)%(h*.88))
    g.beginPath();g.moveTo(x,y);g.lineTo(x-3,y+9);g.stroke()
  }
  if(mode!=='driver')return
  g.lineWidth=Math.max(3,h*.014);g.strokeStyle='#26373c'
  for(const x of [.24,.68]){
    const angle=-2.35+(Math.sin(time*3.4)*.5+.5)*1.45
    g.beginPath();g.moveTo(w*x,h*.91);g.lineTo(w*x+Math.cos(angle)*h*.65,h*.91+Math.sin(angle)*h*.65);g.stroke()
  }
}
export function createDriveView(canvas) {
  const wrap=document.createElement('div');wrap.className='drive-viewport'
  canvas.before(wrap);wrap.append(canvas)
  const overlay=document.createElement('canvas');overlay.className='drive-overlay';overlay.setAttribute('aria-hidden','true');wrap.append(overlay)
  const g=overlay.getContext('2d')
  let gpu=null,worldDrawn=null,nightDrawn=null,lastWorld=null,lastKey=null
  const frame=new FrameMesh(),marks=createMarks()
  function initialise(){
    try{gpu=createGpu(canvas)}catch{gpu=null}
    worldDrawn=null;lastKey=null;canvas.dataset.renderer=gpu?'webgl2':'canvas2d'
    canvas.dispatchEvent(new Event('driveviewchange',{bubbles:true}))
  }
  initialise()
  canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();gpu=null;worldDrawn=null;lastKey=null;canvas.dataset.renderer='canvas2d';canvas.dispatchEvent(new Event('driveviewchange',{bubbles:true}))})
  canvas.addEventListener('webglcontextrestored',initialise)
  return {
    paint(car,world,w,h,language,mode,{lead=0,orbit,explain=true}={}){
      const dpr=Math.min(2,window.devicePixelRatio||1)
      const key=[world.tick,car.id,car.blind,world.weather,w,h,dpr,language,mode,lead.toFixed(4),explain,orbit?.yaw,orbit?.lift,orbit?.zoom].join(':')
      if(lastWorld===world&&lastKey===key)return
      lastWorld=world;lastKey=key
      for(const cv of [canvas,overlay])if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)}
      g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h)
      if(!gpu){drawWindshield(g,car,world,w,h,language);return}
      // Lamp heads are part of the street, so nightfall rebuilds it.
      const night=world.weather==='night'
      if(worldDrawn!==world||nightDrawn!==night){gpu.static(streetMesh(world));worldDrawn=world;nightDrawn=night}
      const now=between(world,lead),me=now.cars[car.id-1]??car,view=viewState(me,mode,now,orbit),outside=mode==='follow'||mode==='above'
      gpu.render(movingMesh(now,outside?null:me,frame,view),view,w,h,world.weather,{
        marksData:marks(now,me,view,mode,explain),lamps:lampsNear(now,view),time:now.t,extent:mode==='above'?95:62,
      })
      weatherGlass(g,now,w,h,mode,view)
      const occupied=[{x:w-56,y:0,right:w,bottom:54}]
      // Places are claimed first and drawn last: a bracket must not cross a word.
      const words=explain?explainRoad(g,view,me,now,w,h,language,occupied):[]
      detections(g,view,me,now,w,h,language,occupied)
      for(const draw of words)draw()
      if(mode==='driver')cockpit(g,me,view,w,h)
      if(car.blind){
        if(!outside){g.fillStyle='rgba(5,18,48,.97)';g.fillRect(0,0,w,h)}
        const text=language==='th'?'ปิดกล้อง — ไม่มีการตรวจพบใหม่':language==='zh'?'摄像头被遮挡 — 没有新检测':'Camera covered — no new detections'
        g.font='14px "IBM Plex Sans", "IBM Plex Sans Thai", sans-serif';g.fillStyle='#ebd3a2'
        const tw=g.measureText(text).width;g.fillStyle='#051230';g.fillRect(8,8,Math.min(w-16,tw+16),30);g.fillStyle='#ebd3a2';g.fillText(text,16,28)
      }
    },
  }
}
