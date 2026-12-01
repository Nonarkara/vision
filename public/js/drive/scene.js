// Street geometry is built once per world, from the same routes as collisions.
import { Mesh } from './mesh.js?v=1.29.4'
import { LANE, at } from './track.js?v=1.29.4'
import { STREET } from './street.js?v=1.29.4'
import { vehicleMesh, walkerMesh, riderMesh } from './models.js?v=1.29.4'

const p=(o,z)=>[o.x,o.y,z]
function ribbon(m,a,b,width,z,colour,material=0) {
  const edge=(o,side)=>[o.x-Math.sin(o.h)*width*side,o.y+Math.cos(o.h)*width*side,z]
  m.quad(edge(a,-1),edge(b,-1),edge(b,1),edge(a,1),colour,material)
}
export function streetMesh(world) {
  const m=new Mesh()
  m.quad([-220,-220,-.02],[420,-220,-.02],[420,360,-.02],[-220,360,-.02],'#7c8972')
  // Raised footway slabs include their vertical kerbs; no painted wire outline.
  for(const fw of world.street.footways)for(let i=0;i+2<fw.kerb.length;i+=2){
    const a=fw.kerb[i],b=fw.kerb[i+2],c=fw.back[i+2],d=fw.back[i]
    m.quad(p(a,.15),p(b,.15),p(c,.15),p(d,.15),'#b6b5a9')
    m.quad(p(a,.01),p(b,.01),p(b,.15),p(a,.15),'#92958d')
    if(i%12===0)m.cylinder(p(a,.155),p(d,.155),.012,'#8c918a',0,4)
  }
  for(const route of Object.values(world.track)){
    for(let s=0;s<route.len;s+=2){
      const a=at(route,s),b=at(route,s+2)
      ribbon(m,a,b,LANE,.025,'#555e60',1)
      if(a.junction||b.junction)continue
      for(const side of [-1,1]){
        const edge=o=>({...o,x:o.x-Math.sin(o.h)*(LANE-.15)*side,y:o.y+Math.cos(o.h)*(LANE-.15)*side})
        ribbon(m,edge(a),edge(b),.055,.038,'#e2dfca')
      }
      // Route geometry describes a teaching lane, not a real lane survey.
      if(s%12<3){
        const divider=o=>({...o,x:o.x+Math.sin(o.h)*LANE*.5,y:o.y-Math.cos(o.h)*LANE*.5})
        ribbon(m,divider(a),divider(at(route,Math.min(s+2,Math.floor(s/12)*12+3))),.055,.04,'#e8e3c8')
      }
    }
    for(const z of route.zebras??[])for(let i=-2;i<=2;i++)ribbon(m,at(route,z.s+i*.9-.3),at(route,z.s+i*.9+.3),LANE,.045,'#e4e1cf')
    if(route.stopS!=null)ribbon(m,at(route,route.stopS),at(route,route.stopS+.45),LANE,.045,'#e8e3d1')
  }
  for(const it of world.street.items){
    const q=(x,y,z)=>[it.x+x*Math.cos(it.h)-y*Math.sin(it.h),it.y+x*Math.sin(it.h)+y*Math.cos(it.h),z]
    if(it.kind==='building'){
      const colours=['#b3b1a3','#c7c2af','#a2afa9','#b8b6ac'],ink=colours[it.id%colours.length]
      m.box(it.x,it.y,.15,it.depth,it.width,it.height,it.h,ink)
      m.box(it.x,it.y,it.height+.15,it.depth+.15,it.width+.15,.16,it.h,'#959c97')
      // The front points back towards the footway. Recessed shop fronts, lintels,
      // window bays and roof parapets give scale without outlining every edge.
      for(let y=-it.width/2+1.3;y<it.width/2-.5;y+=2.5){
        for(let z=1.1;z<it.height-1.0;z+=2.8){
          const x=-it.depth/2-.012
          m.quad(q(x,y-.75,z),q(x,y+.75,z),q(x,y+.75,z+1.5),q(x,y-.75,z+1.5),'#52666b',3)
          const sill=q(x-.09,y,z-.07)
          m.box(sill[0],sill[1],sill[2],.22,1.65,.10,it.h,'#d1cdbd')
        }
      }
      const awning=q(-it.depth/2-.45,0,2.8)
      m.box(awning[0],awning[1],2.8,.95,it.width,.12,it.h,it.id%2?'#586e6a':'#7a7567')
    }else if(it.kind==='lamp'||it.kind==='pole'){
      const height=it.kind==='lamp'?STREET.lampHeight:STREET.poleHeight
      m.cylinder(q(0,0,.15),q(0,0,height),.10,'#7c898b',2,8)
      if(it.kind==='lamp'){
        const side=it.side??1,head=q(0,-side*STREET.lampArm,height-.05)
        m.cylinder(q(0,0,height-.1),head,.055,'#7c898b',2,6)
        m.box(head[0],head[1],height-.16,.52,.27,.12,it.h,'#d8d8bd',5)
      }
    }else if(it.kind==='planter'){
      m.box(it.x,it.y,.15,.9,.9,.48,it.h,'#9b9d8f')
      m.cylinder(q(0,0,.6),q(0,0,1.1),.45,'#607858',0,9)
      m.cylinder(q(.12,0,1.0),q(.12,0,1.26),.32,'#758867',0,8)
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
      if(it.kind==='motorcycle')m.box(it.x,it.y,.43,.80,.42,.30,it.h,'#596c70',2)
    }else if(it.kind==='hydrant'){
      m.cylinder(q(0,0,.15),q(0,0,.88),.14,'#96695b',2,8)
      m.cylinder(q(0,-.24,.65),q(0,.24,.65),.07,'#96695b',2,8)
    }else if(it.kind==='stopSign'||it.kind==='pedSignal'){
      m.cylinder(q(0,0,.15),q(0,0,2.1),.045,'#909e9e',2,8)
      m.box(it.x,it.y,1.8,.07,.60,.57,it.h,it.kind==='stopSign'?'#a35547':'#354348')
    }
  }
  return m.array()
}
export function movingMesh(world,selected,frame) {
  const m=frame??new Mesh()
  frame?.reset()
  for(const car of world.cars)if(car!==selected)vehicleMesh(m,car,world.weather==='night')
  for (const rider of world.walkers) if (rider.rider && !rider.gone) riderMesh(m,rider)
  for(const o of [...world.walkers,...world.street.items])if((o.kind==='person'||o.kind==='dog')&&!o.gone)walkerMesh(m,o,world.t*(o.walker?(o.speed??1):1))
  for(const route of Object.values(world.track))if(route.stopS!=null){
    const p=at(route,route.stopS),side=LANE+1.0,nx=-Math.sin(p.h),ny=Math.cos(p.h),x=p.x+nx*side,y=p.y+ny*side
    m.cylinder([x,y,.15],[x,y,4.1],.09,'#6c7b7e',2,8)
    m.box(x,y,3.1,.3,.40,1.1,p.h,'#293639')
    const state=world.light[route.lightGroup??route.id]
    for(const [i,key,colour] of [[0,'red','#e86a55'],[1,'amber','#e8c55c'],[2,'green','#8cbe98']]){
      const z=3.92-i*.30
      const a=[x-Math.cos(p.h)*.17,y-Math.sin(p.h)*.17,z],b=[x-Math.cos(p.h)*.19,y-Math.sin(p.h)*.19,z]
      m.cylinder(a,b,.105,key===state?colour:'#303b3a',key===state?5:0,12)
    }
  }
  return m.array()
}
