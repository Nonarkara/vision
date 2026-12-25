// Street geometry is built once per world, from the same routes as collisions.
import { Mesh, FrameMesh } from './mesh.js?v=1.31.2'
import { LANE, STEP, at } from './track.js?v=1.31.2'
import { STREET } from './street.js?v=1.31.2'
import { rng } from './rand.js?v=1.31.2'
import { vehicleMesh, walkerMesh, riderMesh } from './models.js?v=1.31.2'

const p=(o,z)=>[o.x,o.y,z]
function ribbon(m,a,b,width,z,colour,material=0) {
  const edge=(o,side)=>[o.x-Math.sin(o.h)*width*side,o.y+Math.cos(o.h)*width*side,z]
  m.quad(edge(a,-1),edge(b,-1),edge(b,1),edge(a,1),colour,material)
}

const WALL=['#d8cfb8','#c9d2c4','#d9bfa8','#cfd3d2','#d6c58f','#b9c6cc','#cdb3a4','#e2ddcf']
const AWNING=['#4d7568','#8a5a4a','#50677f','#8d7a45','#6b6f73'],SIGN=['#b8463a','#2f6d8c','#d3a33a','#3f7f5c','#e3dcc8']

/** A terrace of three Thai shophouses inside one building's footprint. */
function shophouses(m,it) {
  const r=rng(it.id*31+7),front=-it.depth/2,unitWidth=it.width/3
  const c=Math.cos(it.h),s=Math.sin(it.h),q=(x,y,z)=>[it.x+x*c-y*s,it.y+x*s+y*c,z]
  // Four visible faces only: nothing ever sees the underside.
  const slab=(x0,x1,y0,y1,z0,z1,colour,material=0)=>{
    const a=q(x0,y0,z0),b=q(x1,y0,z0),d=q(x1,y1,z0),e=q(x0,y1,z0),f=q(x0,y0,z1),g=q(x1,y0,z1),h=q(x1,y1,z1),i=q(x0,y1,z1)
    m.quad(f,g,h,i,colour,material);m.quad(a,b,g,f,colour,material);m.quad(b,d,h,g,colour,material);m.quad(d,e,i,h,colour,material);m.quad(e,a,f,i,colour,material)
  }
  const face=(x,y0,y1,z0,z1,colour,material=0)=>m.quad(q(x,y0,z0),q(x,y1,z0),q(x,y1,z1),q(x,y0,z1),colour,material)
  for(let u=0;u<3;u++){
    const y0=-it.width/2+u*unitWidth,y1=y0+unitWidth,mid=(y0+y1)/2,wall=WALL[Math.floor(r()*WALL.length)]
    const floors=Math.max(1,Math.round((it.height-3.6)/3.1)-(r()<.35?1:0)),top=Math.min(it.height,3.6+floors*3.1)
    slab(front,it.depth/2,y0,y1,.15,top,wall)
    slab(front-.10,front+.12,y0,y1,top,top+.55,wall);slab(front,it.depth/2,y0,y0+.12,top,top+.35,'#a9a596')
    // Ground floor: a glazed shop, or a steel shutter that is down.
    const open=r()<.62
    face(front-.012,y0+.30,y1-.30,.18,2.85,open?'#6d6a5c':'#9aa2a1',open?7+.55+r()*.38:2)
    if(!open)for(let z=.45;z<2.8;z+=.30)face(front-.02,y0+.30,y1-.30,z,z+.035,'#6f7877',0)
    else for(const y of [y0+unitWidth*.38,y0+unitWidth*.64])slab(front-.05,front,y-.035,y+.035,.18,2.85,'#4c5557',2)
    for(const y of [y0,y1])slab(front-.10,front,y-.16,y+.16,.15,3.3,'#bdb7a6')
    if(r()<.72){
      const colour=AWNING[Math.floor(r()*AWNING.length)],a=q(front,y0+.12,3.02),b=q(front,y1-.12,3.02),d=q(front-1.35,y1-.12,2.55),e=q(front-1.35,y0+.12,2.55)
      m.quad(a,b,d,e,colour);m.quad(e,d,q(front-1.35,y1-.12,2.36),q(front-1.35,y0+.12,2.36),colour)
    }
    // Signs carry no lettering: a made-up shop name would be made-up data.
    if(r()<.66)slab(front-.22,front-.02,y0+.35,y1-.35,3.12,3.12+.55+r()*.25,SIGN[Math.floor(r()*SIGN.length)],11)
    const balcony=r()<.45
    for(let f=0;f<floors;f++){
      const z=4.25+f*3.1
      if(z+1.5>top)break
      for(const y of [mid-unitWidth*.23,mid+unitWidth*.23]){
        face(front-.014,y-.62,y+.62,z,z+1.45,'#50636a',7+r()*.93)
        slab(front-.06,front,y-.03,y+.03,z,z+1.45,'#d9d5c8')
        if(!balcony)slab(front-.20,front,y-.72,y+.72,z-.12,z-.03,'#d1cdbd')
      }
      if(balcony){
        slab(front-.85,front,y0+.15,y1-.15,z-.62,z-.50,'#c6c1b2')
        for(const h of [.18,.42,.66])slab(front-.85,front-.82,y0+.15,y1-.15,z-.50+h,z-.46+h,'#7d8688',2)
      }else if(r()<.55)slab(front-.42,front,y0+.35,y0+1.15,z-.72,z-.18,'#dcddd6')
    }
    // Rooftop water tanks and stair heads break the skyline.
    if(r()<.6){const p=q(it.depth*.22,mid,top+.05);m.cylinder(p,[p[0],p[1],top+1.75],.62,'#c4cbcc',2,10)}
    else slab(it.depth*.08,it.depth*.36,mid-1.1,mid+1.1,top,top+2.1,'#bdb9aa')
  }
}
const LEAF=['#5f7f45','#6b8a4a','#557842','#7a9150']
function tree(m,x,y,scale=1,id=0) {
  const r=rng(id*17+3),high=2.7*scale,lean=(r()-.5)*.4
  m.cylinder([x,y,.12],[x+lean,y,high+.5],.13*scale,'#6d5f4e',0,7)
  for(let i=0;i<3;i++){const a=i*2.1+r();m.cylinder([x+lean*.8,y,high*.82],[x+lean+Math.cos(a)*.8*scale,y+Math.sin(a)*.8*scale,high+.75*scale],.06*scale,'#6d5f4e',0,5)}
  const leaf=LEAF[id%LEAF.length]
  m.blob(x+lean,y,high+1.55*scale,1.45*scale,1.40*scale,1.15*scale,leaf,8,9,6)
  for(let i=0;i<4;i++){
    const a=i*1.57+r()*.8,out=(.75+r()*.35)*scale,size=(.80+r()*.35)*scale
    m.blob(x+lean+Math.cos(a)*out,y+Math.sin(a)*out,high+(.75+r()*1.1)*scale,size,size,size*.78,LEAF[(id+i)%LEAF.length],8,7,5)
  }
}
const distanceToRoad=(track,x,y)=>{let best=Infinity;for(const route of Object.values(track))for(let i=0;i<route.pts.length;i+=4)best=Math.min(best,Math.hypot(route.pts[i].x-x,route.pts[i].y-y));return best}

/** Planting inside the blocks and towers in the haze. Illustrative backdrop:
 *  it is not mapped, nothing collides with it, and no camera reports it. */
function backdrop(m,world) {
  const r=rng(9071),urban=world.layout==='city'||world.layout==='asok',houses=world.street.items.filter(o=>o.kind==='building')
  for(let i=0,planted=0;i<260&&planted<(urban?34:60);i++){
    const x=-25+r()*250,y=-25+r()*190,room=distanceToRoad(world.track,x,y)
    if(room<11||houses.some(o=>Math.hypot(o.x-x,o.y-y)<10.5))continue
    tree(m,x,y,1.0+r()*.6,900+i);planted++
  }
  const count=urban?64:38
  for(let i=0;i<count;i++){
    const angle=(i+r()*.7)/count*Math.PI*2,far=225+r()*190,wide=17+r()*20,deep=16+r()*14
    const tall=(urban?34:14)+Math.pow(r(),2.2)*(urban?125:46),x=100+Math.cos(angle)*far,y=70+Math.sin(angle)*far
    const tint=['#9aa3a8','#b3b0a5','#8d979c','#a7a095'][i%4],turn=Math.floor(r()*4)*.4
    m.box(x,y,0,wide,deep,tall,turn,tint,10)
    if(tall>60)m.box(x,y,tall,wide*.6,deep*.6,tall*.12,turn,tint,10)
  }
}
/** Utility cables sag between neighbouring poles on the same side of a road. */
function cables(m,items) {
  const lines=new Map()
  for(const o of items)if(o.kind==='pole'){const key=`${o.route}:${o.side}`;if(!lines.has(key))lines.set(key,[]);lines.get(key).push(o)}
  for(const poles of lines.values()){
    poles.sort((a,b)=>a.s-b.s)
    for(let i=0;i+1<poles.length;i++){
      const a=poles[i],b=poles[i+1],turn=Math.abs(Math.atan2(Math.sin(a.h-b.h),Math.cos(a.h-b.h)))
      if(turn>.35||Math.hypot(a.x-b.x,a.y-b.y)>130)continue
      for(const [z,side] of [[8.55,-.45],[8.55,.45],[7.7,0],[7.35,.12]]){
        const point=t=>[a.x+(b.x-a.x)*t-Math.sin(a.h)*side,a.y+(b.y-a.y)*t+Math.cos(a.h)*side,z-1.3*4*t*(1-t)*(z>8?.55:1)]
        for(let k=0;k<8;k++)m.cylinder(point(k/8),point((k+1)/8),z>8?.018:.035,'#25292b',0,3)
      }
    }
  }
}
export function streetMesh(world) {
  const m=new FrameMesh(3_000_000),urban=world.layout==='city'||world.layout==='asok'
  m.quad([-800,-800,-.03],[1000,-800,-.03],[1000,940,-.03],[-800,940,-.03],urban?'#8b8c80':'#7f8f62',6)
  // Raised footway slabs include their vertical kerbs; no painted wire outline.
  for(const fw of world.street.footways)for(let i=0;i+2<fw.kerb.length;i+=2){
    const a=fw.kerb[i],b=fw.kerb[i+2],c=fw.back[i+2],d=fw.back[i]
    m.quad(p(a,.15),p(b,.15),p(c,.15),p(d,.15),'#b3aea0')
    // Red and white kerbs mark where nobody may stop: near crossings and lights.
    const route=world.track[fw.id],s=fw.startS+i*STEP
    const keepClear=(route.zebras??[]).some(z=>Math.abs(z.s-s)<13)||(route.stopS!=null&&Math.abs(route.stopS-s)<20)
    const kerb=keepClear?((i/2)%2?'#b5483c':'#e3dfd2'):'#a3a59b'
    m.quad(p(a,.01),p(b,.01),p(b,.15),p(a,.15),kerb)
    const lip=(o,back)=>[o.x+(back.x-o.x)*.07,o.y+(back.y-o.y)*.07,.153];m.quad(p(a,.153),p(b,.153),lip(b,c),lip(a,d),kerb)
    if(i%4===0)m.cylinder(p(a,.151),p(d,.151),.010,'#96978c',0,3)
  }
  for(const route of Object.values(world.track)){
    for(let s=0;s<route.len;s++){
      const a=at(route,s),b=at(route,s+1)
      ribbon(m,a,b,LANE,.025,'#5b5f61',1)
      if(a.junction||b.junction)continue
      for(const side of [-1,1]){
        const edge=o=>({...o,x:o.x-Math.sin(o.h)*(LANE-.15)*side,y:o.y+Math.cos(o.h)*(LANE-.15)*side})
        ribbon(m,edge(a),edge(b),.055,.038,'#e2dfca',9)
      }
      // Route geometry describes a teaching lane, not a real lane survey.
      if(s%12<3){
        const divider=o=>({...o,x:o.x+Math.sin(o.h)*LANE*.5,y:o.y-Math.cos(o.h)*LANE*.5})
        ribbon(m,divider(a),divider(b),.055,.04,'#e8e3c8',9)
      }
    }
    for(const z of route.zebras??[])for(let i=-2;i<=2;i++)ribbon(m,at(route,z.s+i*.9-.3),at(route,z.s+i*.9+.3),LANE,.045,'#e4e1cf',9)
    if(route.stopS!=null)ribbon(m,at(route,route.stopS),at(route,route.stopS+.45),LANE,.045,'#e8e3d1',9)
  }
  for(const it of world.street.items){
    const q=(x,y,z)=>[it.x+x*Math.cos(it.h)-y*Math.sin(it.h),it.y+x*Math.sin(it.h)+y*Math.cos(it.h),z]
    if(it.kind==='building')shophouses(m,it)
    else if(it.kind==='tree')tree(m,it.x,it.y,it.scale,it.id)
    else if(it.kind==='lamp'||it.kind==='pole'){
      const height=it.kind==='lamp'?STREET.lampHeight:STREET.poleHeight
      m.cylinder(q(0,0,.15),q(0,0,height),it.kind==='pole'?.13:.085,it.kind==='pole'?'#a19f95':'#7c898b',it.kind==='pole'?0:2,8)
      if(it.kind==='lamp'){
        const side=it.side??1,head=q(0,-side*STREET.lampArm,height-.05)
        m.cylinder(q(0,0,height-.1),head,.055,'#7c898b',2,6)
        m.box(head[0],head[1],height-.16,.62,.27,.10,it.h,'#8b9698',2)
        m.box(head[0],head[1],height-.19,.50,.22,.04,it.h,world.weather==='night'?'#ffdca0':'#d8d8bd',world.weather==='night'?5:0)
      }else{const arm=q(0,0,8.5);m.box(arm[0],arm[1],8.45,.10,1.3,.10,it.h,'#8c8b84')}
    }else if(it.kind==='planter'){
      m.box(it.x,it.y,.15,.9,.9,.48,it.h,'#9b9d8f')
      m.blob(it.x,it.y,.92,.52,.52,.42,LEAF[it.id%4],8);const tuft=q(.15,.1,1.2);m.blob(tuft[0],tuft[1],1.18,.30,.30,.26,LEAF[(it.id+1)%4],8,7,4)
    }else if(it.kind==='bench'){
      m.box(it.x,it.y,.48,1.8,.6,.10,it.h,'#897b62')
      const back=q(0,.26,.60);m.box(back[0],back[1],.60,1.8,.08,.45,it.h,'#897b62')
      for(const x of [-.65,.65]){const leg=q(x,0,.15);m.box(leg[0],leg[1],.15,.09,.45,.33,it.h,'#4a5557')}
    }else if(it.kind==='bicycle'||it.kind==='motorcycle'){
      const r=it.kind==='bicycle'?.31:.29,ends=[q(-.65,0,r),q(.65,0,r)]
      for(const centre of ends)m.cylinder(centre.map((v,i)=>v+(i===0?Math.sin(it.h)*.045:i===1?-Math.cos(it.h)*.045:0)),centre.map((v,i)=>v+(i===0?-Math.sin(it.h)*.045:i===1?Math.cos(it.h)*.045:0)),r,'#263034',4,14)
      const seat=q(-.1,0,.83),bar=q(.5,0,.97)
      m.cylinder(ends[0],seat,.04,'#9ba7a7',2,6);m.cylinder(seat,ends[1],.04,'#9ba7a7',2,6)
      m.cylinder(ends[0],ends[1],.035,'#899b9b',2,6);m.cylinder(ends[1],bar,.035,'#899b9b',2,6)
      m.cylinder(seat,bar,.035,'#899b9b',2,6)
      if(it.kind==='motorcycle'){
        const paint=['#a8433a','#38597a','#3c4346','#d8d4c6'][it.id%4],tank=q(.12,0,.78),shield=q(.46,0,.70)
        m.box(it.x,it.y,.40,.62,.26,.30,it.h,'#3f474a',2);m.blob(tank[0],tank[1],.76,.30,.30,.17,paint,2)
        const saddle=q(-.32,0,.84);m.box(saddle[0],saddle[1],.82,.68,.26,.09,it.h,'#1d2123')
        m.box(shield[0],shield[1],.52,.12,.36,.48,it.h,paint,2)
        m.cylinder(q(.42,-.34,1.02),q(.42,.34,1.02),.022,'#23282a',2,5)
      }
    }else if(it.kind==='hydrant'){
      m.cylinder(q(0,0,.15),q(0,0,.88),.14,'#96695b',2,8)
      m.cylinder(q(0,-.24,.65),q(0,.24,.65),.07,'#96695b',2,8)
    }else if(it.kind==='stopSign'||it.kind==='pedSignal'){
      m.cylinder(q(0,0,.15),q(0,0,2.1),.045,'#909e9e',2,8)
      m.box(it.x,it.y,1.8,.07,.60,.57,it.h,it.kind==='stopSign'?'#a35547':'#354348')
    }
  }
  cables(m,world.street.items);backdrop(m,world)
  // Hand over a copy, not the oversized staging buffer.
  return m.array().slice()
}
const SIGNAL=[['red','#ff5340'],['amber','#ffc247'],['green','#5fe08a']]
/** Where a route's signal head stands. The marks pass puts its glow here too. */
export function signalHead(route) {
  const p=at(route,route.stopS),side=LANE+1.0,nx=-Math.sin(p.h),ny=Math.cos(p.h)
  return {x:p.x+nx*side,y:p.y+ny*side,h:p.h,lens:i=>[p.x+nx*side-Math.cos(p.h)*.2,p.y+ny*side-Math.sin(p.h)*.2,3.98-i*.36]}
}
/** view, when given, leaves out what is too far away or behind to matter. */
export function movingMesh(world,selected,frame,view) {
  const m=frame??new Mesh()
  frame?.reset()
  const near=(o,range)=>{
    if(!view)return true
    const dx=o.x-view.x,dy=o.y-view.y
    return Math.hypot(dx,dy)<range&&dx*Math.cos(view.h)+dy*Math.sin(view.h)>-22
  }
  for(const car of world.cars)if(car!==selected&&near(car,190))vehicleMesh(m,car,world.weather==='night',!!view&&Math.hypot(car.x-view.x,car.y-view.y)>45)
  for (const rider of world.walkers) if (rider.rider && !rider.gone && near(rider,110)) riderMesh(m,rider)
  for(const o of [...world.walkers,...world.street.items])if((o.kind==='person'||o.kind==='dog')&&!o.gone&&near(o,95))walkerMesh(m,o,world.t*(o.walker?(o.speed??1):1))
  for(const route of Object.values(world.track))if(route.stopS!=null){
    const head=signalHead(route),{x,y,h}=head
    m.cylinder([x,y,.15],[x,y,4.35],.075,'#6c7b7e',2,8)
    m.box(x,y,3.06,.28,.44,1.20,h,'#1f282b')
    const state=world.light[route.lightGroup??route.id]
    SIGNAL.forEach(([key,colour],i)=>{
      const a=head.lens(i),lit=key===state
      m.cylinder([a[0]+Math.cos(h)*.07,a[1]+Math.sin(h)*.07,a[2]],a,.125,lit?colour:'#303b3a',lit?5:0,14)
    })
  }
  return m.array()
}
