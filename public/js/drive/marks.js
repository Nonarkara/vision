// Marks laid over the 3D street in a blended pass. Two kinds, kept apart:
//
//   Light and contact: the shadow that seats a car on the road, lamps and
//   headlamps after dark. These belong to the pictured world.
//
//   The explanation: what the selected car is working with. A chevron strip is
//   the clear space it wants ahead of it right now — the driver model's own
//   desired gap, in metres on the road. A line across the lane is as far as its
//   camera can see. A ring stands under the thing that is setting its speed.
//   Jasper appears only when the car is reacting to something it has seen.
import { FrameMesh } from './mesh.js?v=1.32.0'
import { at, LANE } from './track.js?v=1.32.0'
import { STREET, offset } from './street.js?v=1.32.0'
import { sightRange } from './perceive.js?v=1.32.0'
import { signalHead } from './scene.js?v=1.32.0'

const IVORY=[.922,.827,.635],JASPER=[.922,.325,.141],WARM=[1,.74,.42],WHITE=[1,.95,.82],BRAKE=[1,.20,.12]
const SIGNAL={red:[0,[1,.30,.22]],amber:[1,[1,.74,.25]],green:[2,[.35,.92,.52]]}

function quad(m,points,uv,shape,colour,alpha) {
  for(const i of [0,1,2,0,2,3]){const p=points[i],t=uv[i];m.vertex(p[0],p[1],p[2],t[0],t[1],shape,colour[0],colour[1],colour[2],alpha)}
}
const SQUARE=[[-1,-1],[1,-1],[1,1],[-1,1]]
function ground(m,o,h,length,width,z,shape,colour,alpha) {
  const c=Math.cos(h),s=Math.sin(h)
  quad(m,SQUARE.map(([a,b])=>[o.x+a*length/2*c-b*width/2*s,o.y+a*length/2*s+b*width/2*c,z]),SQUARE,shape,colour,alpha)
}
function glow(m,view,p,size,colour,alpha) {
  const rx=-Math.sin(view.h),ry=Math.cos(view.h),sp=Math.sin(view.pitch),ux=-Math.cos(view.h)*sp,uy=-Math.sin(view.h)*sp,uz=Math.cos(view.pitch)
  quad(m,SQUARE.map(([a,b])=>[p[0]+(rx*a+ux*b)*size,p[1]+(ry*a+uy*b)*size,p[2]+uz*b*size]),SQUARE,2,colour,alpha)
}
/** A strip that follows the car's own route from s0 to s1. */
function strip(m,route,s0,s1,half,z,shape,colour,alpha) {
  const edge=(s,side)=>{const p=at(route,s),q=offset(p,half*side);return [q.x,q.y,z]}
  for(let s=s0;s<s1-1e-6;s=Math.min(s1,s+1)){
    const e=Math.min(s1,s+1)
    quad(m,[edge(s,-1),edge(e,-1),edge(e,1),edge(s,1)],[[-1,s-s0],[-1,e-s0],[1,e-s0],[1,s-s0]],shape,colour,alpha)
    if(e===s1)break
  }
}

/** What the strip, line and ring say, as numbers. Null while there is nothing honest to draw. */
export function insight(car,world) {
  const d=car.decision,front=(car.dims?.L??4.4)/2
  if(car.blind||car.frozen>0||!Number.isFinite(d.desiredGap))return null
  const sight=sightRange(car,world.weather),reacting=d.acc<-.3||(d.action==='waiting'&&d.reason!=='clear')
  // Where it means to stop is a place on the road, so it is read from the road.
  // Adding a ten-times-a-second distance to a moving car made the line creep.
  let stopS=null
  if(/^(light_|blocked_exit)/.test(d.reason))stopS=car.route.stopS??null
  else if(d.reason==='person_waiting'){
    const who=car.tracks?.get(d.targetId)?.obj,z=(car.route.zebras??[]).find(o=>o.zebra.id===who?.zebra?.id)
    if(z)stopS=z.s-2.5
  }
  const gap=Math.max(1.5,d.desiredGap)
  return {
    // `gap` is what the car wants; `wanted` is how much of it fits in what it can see.
    start:car.s+front,gap,wanted:Math.max(1.5,Math.min(gap,sight-front)),sight,has:d.dist??null,reacting,
    targetId:d.targetId,stopS,
    // Orange is for what the machine sees. Slowing for a bend stays ivory.
    signal:reacting&&(d.targetId!=null||stopS!=null),
  }
}

export function lampsNear(world,view,limit=8) {
  if(world.weather!=='night')return []
  const found=[]
  for(const o of world.street.items)if(o.kind==='lamp'){
    const p=offset(o,-(o.side??1)*STREET.lampArm),dx=p.x-view.x,dy=p.y-view.y
    const ahead=dx*Math.cos(view.h)+dy*Math.sin(view.h),d=Math.hypot(dx,dy)
    if(ahead>-14&&d<150)found.push({at:[p.x,p.y,STREET.lampHeight-.25],d})
  }
  return found.sort((a,b)=>a.d-b.d).slice(0,limit).map(o=>o.at)
}

export function createMarks() {
  const m=new FrameMesh(120_000)
  return function marks(world,car,view,mode,explain=true) {
    m.reset()
    const dark=world.weather==='night',wet=world.weather==='rain',c=Math.cos(view.h),s=Math.sin(view.h)
    const seen=(o,range)=>{const dx=o.x-view.x,dy=o.y-view.y;return Math.hypot(dx,dy)<range&&dx*c+dy*s>-8}
    for(const o of world.cars)if(seen(o,130))ground(m,o,o.h,(o.dims?.L??4.4)*1.16,(o.dims?.W??1.8)*1.42,.052,1,[0,0,0],dark?.5:.72)
    for(const o of world.walkers)if(!o.gone&&seen(o,60))ground(m,o,o.h??0,o.rider?1.9:.9,o.rider?.8:.8,.054,1,[0,0,0],.42)
    if(dark||wet)for(const o of world.cars){
      if(!seen(o,150)||(o===car&&mode!=='follow'&&mode!=='above'))continue
      const L=(o.dims?.L??4.4)/2,W=(o.dims?.W??1.8)*.345,z=o.body==='truck'||o.body==='bus'?.86:.64,hc=Math.cos(o.h),hs=Math.sin(o.h)
      const p=(x,y,h)=>[o.x+x*hc-y*hs,o.y+x*hs+y*hc,h],towards=(view.x-o.x)*hc+(view.y-o.y)*hs
      const braking=o.frozen>0||(o.v>.1&&(o.decision?.acc??0)<-.3),power=dark?1:.45
      for(const side of [-1,1]){
        if(towards>0)glow(m,view,p(L+.06,side*W,z),.95,WHITE,.85*power)
        else glow(m,view,p(-L-.06,side*W,z+.12),braking?.72:.42,BRAKE,(braking?.95:.6)*power)
      }
      // Every other car lights the road in front of it as well.
      if(dark&&o!==car)quad(m,[p(L,-1.0,.058),p(L,1.0,.058),p(L+15,3.6,.058),p(L+15,-3.6,.058)],[[-1,0],[1,0],[1,1],[-1,1]],4,WHITE,.30)
    }
    if(dark)for(const lamp of lampsNear(world,view,26))glow(m,view,lamp,.95,WARM,.75)
    for(const route of Object.values(world.track))if(route.stopS!=null){
      const head=signalHead(route)
      if(!seen(head,120)||(view.x-head.x)*Math.cos(head.h)+(view.y-head.y)*Math.sin(head.h)>0)continue
      const [row,colour]=SIGNAL[world.light[route.lightGroup??route.id]]
      glow(m,view,head.lens(row),dark?1.0:.55,colour,dark?.9:.5)
    }
    const info=explain?insight(car,world):null
    if(info){
      const colour=info.signal?JASPER:IVORY,end=info.start+info.wanted
      strip(m,car.route,info.start,end,.92,.066,3,colour,.78)
      const limit=car.s+info.sight
      if(limit>end+1)strip(m,car.route,limit-.18,limit+.18,LANE*.82,.066,0,IVORY,.62)
      if(info.stopS!=null)strip(m,car.route,info.stopS,info.stopS+.35,LANE*.9,.070,0,JASPER,.9)
      const held=info.targetId==null?null:car.tracks.get(info.targetId)?.obj,cause=held?.kind==='car'?world.cars[held.id-1]??held:held
      if(cause){const size=Math.max(2.0,(cause.dims?.L??1.2)*1.25);ground(m,cause,cause.h??0,size,Math.max(2.0,(cause.dims?.W??.8)*1.8),.072,5,JASPER,.95)}
    }
    return m.array()
  }
}
