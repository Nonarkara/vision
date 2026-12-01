// Procedural vehicles and articulated street life, all in the simulation's metres.
import { Mesh } from './mesh.js?v=1.29.2'
import { vehicleState } from './vehicle.js?v=1.29.2'
import { VEHICLES } from './sim.js?v=1.29.2'

const GLASS='#203641', RUBBER='#171c20', TRIM='#424c50', CHROME='#aeb9ba'
const PAINT={careful:'#ece9df',normal:'#a6b2b6',hasty:'#d4bb83'}
function append(target, local, object, pitch=0, roll=0) {
  const ch=Math.cos(object.h),sh=Math.sin(object.h),cp=Math.cos(pitch),sp=Math.sin(pitch),cr=Math.cos(roll),sr=Math.sin(roll)
  const a=local.data??local
  for(let i=0;i<a.length;i+=10){
    const yr=a[i+1]*cr-a[i+2]*sr,zr=a[i+1]*sr+a[i+2]*cr,xp=a[i]*cp-zr*sp,zp=a[i]*sp+zr*cp
    const yn=a[i+4]*cr-a[i+5]*sr,zn=a[i+4]*sr+a[i+5]*cr,xn=a[i+3]*cp-zn*sp,nz=a[i+3]*sp+zn*cp
    target.vertex(xp*ch-yr*sh+object.x,xp*sh+yr*ch+object.y,zp,xn*ch-yn*sh,xn*sh+yn*ch,nz,a[i+6],a[i+7],a[i+8],a[i+9])
  }
}
function appendWheel(target,wheel,car,rig) {
  const a=wheel.data,[cx,cy,cz]=wheel.centre,cs=Math.cos(rig.spin),ss=Math.sin(rig.spin)
  const steer=wheel.front?rig.steering:0,ct=Math.cos(steer),st=Math.sin(steer),ch=Math.cos(car.h),sh=Math.sin(car.h)
  for(let i=0;i<a.length;i+=10){
    const dx=a[i]-cx,dy=a[i+1]-cy,dz=a[i+2]-cz,x=dx*cs+dz*ss,z=-dx*ss+dz*cs
    const lx=x*ct-dy*st+cx,ly=x*st+dy*ct+cy
    const nx=a[i+3]*cs+a[i+5]*ss,nz=-a[i+3]*ss+a[i+5]*cs,rx=nx*ct-a[i+4]*st,ry=nx*st+a[i+4]*ct
    target.vertex(lx*ch-ly*sh+car.x,lx*sh+ly*ch+car.y,z+cz,rx*ch-ry*sh,rx*sh+ry*ch,nz,a[i+6],a[i+7],a[i+8],a[i+9])
  }
}
const vehicles=new Map()
export function vehicleMesh(target,car,night=false) {
  const dims=car.dims??VEHICLES.car,rig=vehicleState(car)
  const key=[car.body,car.styleName,dims.L,dims.W,dims.H,night,rig.braking].join(':')
  let model=vehicles.get(key)
  if(!model){model=buildVehicle(car,night);vehicles.set(key,model)}
  append(target,model.body,car,rig.pitch,rig.roll)
  for(const wheel of model.wheels)appendWheel(target,wheel,car,rig)
}

function cabin(m, back, rearRoof, frontRoof, front, width, sill, roof, colour) {
  const y=width/2,top=y*.81
  const a=[back,-y,sill],b=[front,-y,sill],c=[front,y,sill],d=[back,y,sill]
  const e=[rearRoof,-top,roof],f=[frontRoof,-top,roof],g=[frontRoof,top,roof],h=[rearRoof,top,roof]
  m.quad(e,f,g,h,colour,2)
  m.quad(a,e,h,d,GLASS,3);m.quad(b,c,g,f,GLASS,3)
  m.quad(a,b,f,e,GLASS,3);m.quad(d,h,g,c,GLASS,3)
  // Painted pillars keep the glass attached to a body rather than a black prism.
  for(const side of [-1,1]){
    m.cylinder([back,side*y,sill],[rearRoof,side*top,roof],.035,colour,2,6)
    m.cylinder([front,side*y,sill],[frontRoof,side*top,roof],.035,colour,2,6)
    const mid=(rearRoof+frontRoof)/2
    m.box(mid,side*(y+top)/2,sill,.055,.04,roof-sill,0,TRIM)
  }
}
function hull(m,L,W,colour) {
  const profile=[[-.50,.77,.67],[-.45,.96,.83],[-.25,1,1.00],[.2,1,.98],[.42,.94,.84],[.50,.74,.68]]
  const ring=([x,wide,z])=>[[x*L,-W*.5*wide,.34],[x*L,-W*.5*wide,z-.15],[x*L,-W*.43*wide,z],[x*L,W*.43*wide,z],[x*L,W*.5*wide,z-.15],[x*L,W*.5*wide,.34]]
  const rings=profile.map(ring)
  for(let j=0;j<rings.length-1;j++)for(let i=0;i<6;i++)m.quad(rings[j][i],rings[j+1][i],rings[j+1][(i+1)%6],rings[j][(i+1)%6],colour,2)
  for(const index of [0,rings.length-1])for(let i=1;i<5;i++)m.triangle(rings[index][0],rings[index][i],rings[index][i+1],colour,2)
}
function buildVehicle(car,night) {
  const {L,W,H}=car.dims??VEHICLES.car,rig=vehicleState(car),m=new Mesh(),body=car.body??'car',paint=PAINT[car.styleName]??PAINT.normal
  if(body==='car'){
    hull(m,L,W,paint)
    cabin(m,-L*.34,-L*.20,L*.10,L*.30,W*.91,1.0,H,paint)
    // Door handles and shut lines, deliberately subordinate to the silhouette.
    for(const side of [-1,1])for(const x of [-.17,.12])m.box(x*L,side*W*.494,.88,.17,.025,.035,0,CHROME,2)
  }else if(body==='pickup'){
    m.box(0,0,.42,L,W,.57,0,paint,2)
    m.box(-L*.26,0,.99,L*.44,W,.06,0,TRIM)
    for(const side of [-1,1])m.box(-L*.26,side*(W/2-.055),.98,L*.44,.11,.28,0,paint,2)
    m.box(-L*.48,0,.99,.10,W,.27,0,paint,2)
    for(let x=-.45;x<-.08;x+=.055)m.box(x*L,0,1.05,.025,W*.87,.018,0,CHROME)
    cabin(m,-L*.03,L*.025,L*.22,L*.32,W*.94,1.08,H,paint)
    m.box(L*.40,0,.99,L*.18,W*.92,.13,0,paint,2)
  }else if(body==='truck'){
    m.box(-L*.15,0,1.05,L*.67,W,H-1.05,0,paint,2)
    m.box(L*.35,0,.62,L*.27,W*.90,1.63,0,paint,2)
    m.box(L*.488,0,1.45,.015,W*.80,.62,0,GLASS,3)
    for(const side of [-1,1]){
      m.box(L*.35,side*W*.453,1.46,L*.19,.018,.59,0,GLASS,3)
      for(let x=-.45;x<.17;x+=.08)m.box(x*L,side*(W/2+.012),1.1,.035,.025,H-1.19,0,CHROME)
    }
    // Roller-door panels at the back, instead of an undifferentiated cube.
    for(let z=1.2;z<H-.1;z+=.23)m.box(-L*.488,0,z,.025,W*.94,.025,0,TRIM)
    m.box(0,0,.42,L*.94,W*.65,.30,0,TRIM)
  }else{
    m.box(0,0,.47,L*.98,W*.98,H-.62,0,paint,2)
    m.box(L*.494,0,1.25,.02,W*.90,H-1.55,0,GLASS,3)
    m.box(-L*.494,0,1.5,.02,W*.86,H-1.9,0,GLASS,3)
    for(const side of [-1,1])for(let x=-.40;x<.42;x+=.095)m.box(x*L,side*W*.494,1.48,L*.077,.02,1.26,0,GLASS,3)
    m.box(-L*.18,0,H-.15,L*.22,W*.56,.23,0,CHROME)
    m.box(L*.15,0,H-.15,L*.16,W*.56,.20,0,CHROME)
  }
  // Mirrors, bumpers, radiator and lamps have physical positions on each body.
  const front=body==='truck'?L*.49:L*.501,rear=-L*.501, lampZ=body==='truck'||body==='bus'?.88:.65
  m.box(front,0,.45,.08,W*.64,.18,0,TRIM)
  m.box(rear,0,.43,.06,W*.83,.12,0,TRIM)
  m.box(front+.008,0,lampZ-.06,.02,W*.40,.16,0,RUBBER)
  for(const side of [-1,1]){
    m.box(front+.02,side*W*.34,lampZ,.04,W*.20,.14,0,night?'#fff1cb':'#d8dfdc',night?5:2)
    m.box(rear-.025,side*W*.36,lampZ,.035,W*.15,.14,0,rig.braking?'#ef4d3e':'#77332d',rig.braking||night?5:0)
    m.box(L*.20,side*(W*.5+.10),Math.min(H-.35,1.4),.20,.15,.13,0,paint,2)
  }
  const bodyMesh=m.array(),wheels=[]
  // Rolling wheels are separate from sprung body pitch/roll. Front wheels steer.
  const rearAxle=-L*.31,frontAxle=L*.31
  for(const axle of [rearAxle,frontAxle])for(const side of [-1,1]){
    const tyres=new Mesh(),axis=[0,1,0],tangent=[1,0,0]
    const centre=[axle,side*W*.48,rig.radius+.025],thickness=body==='truck'||body==='bus'?.25:.19
    const p=(a)=>centre.map((v,i)=>v+axis[i]*a)
    tyres.cylinder(p(-thickness/2),p(thickness/2),rig.radius,RUBBER,4,20,0)
    const outside=p(side*(thickness/2+.006))
    tyres.cylinder(outside,outside.map((v,i)=>v+axis[i]*side*.012),rig.radius*.57,CHROME,2,12,0)
    for(let i=0;i<5;i++){
      const angle=i*Math.PI*2/5
      const end=outside.map((v,j)=>v+(tangent[j]*Math.cos(angle)+(j===2?Math.sin(angle):0))*rig.radius*.50)
      tyres.cylinder(outside,end,.022,TRIM,0,5)
    }
    // The six-wheel lorry has twin rear tyres, not a fictitious third axle.
    if(body==='truck'&&axle===rearAxle){const inner=centre.map((v,i)=>v-axis[i]*side*.25);tyres.cylinder(inner,inner.map((v,i)=>v+axis[i]*side*.19),rig.radius,RUBBER,4,16,0)}
    wheels.push({data:tyres.array(),centre,front:axle===frontAxle})
  }
  return {body:bodyMesh,wheels}
}

export function riderMesh(target, rider) {
  const m = new Mesh()
  const rubber = '#263034', frame = '#738f8a', cloth = '#bca887'
  for (const x of [-.6, .6]) {
    m.cylinder([x,-.04,.31], [x,.04,.31], .31, rubber, 4, 14)
    for (let i = 0; i < 6; i++) {
      const angle = i * Math.PI / 3 - rider.travel / .31
      m.cylinder([x,-.047,.31], [x + .265*Math.cos(angle),-.047,.31 + .265*Math.sin(angle)], .014, '#a7b1ad', 0, 4)
    }
  }
  for (const [a,b] of [
    [[-.6,0,.31],[-.18,0,.83]], [[-.18,0,.83],[.04,0,.35]],
    [[.04,0,.35],[.60,0,.31]], [[.60,0,.31],[.42,0,.95]], [[-.18,0,.83],[.42,0,.72]],
  ]) m.cylinder(a,b,.035,frame,2,6)
  m.cylinder([-.16,0,.88],[.05,0,1.27],.14,cloth,0,8)
  m.cylinder([.15,0,1.34],[.15,0,1.54],.12,'#cdc5a8',0,10)
  for (const side of [-1,1]) {
    const pedal = rider.travel / .55 + (side < 0 ? Math.PI : 0)
    const foot = [.04 + Math.cos(pedal)*.17,side*.13,.38 + Math.sin(pedal)*.17]
    const knee = [.23,side*.14,(.87 + foot[2])/2 + .06]
    m.cylinder([-.16,side*.10,.88],knee,.063,'#34434a')
    m.cylinder(knee,foot,.052,'#34434a')
    m.cylinder([.03,side*.12,1.23],[.43,side*.22,.96],.045,cloth)
  }
  append(target,m,rider)
}

export function walkerMesh(target,o,time) {
  const m=new Mesh(),person=o.kind==='person',moving=!['wait','sit','pause'].includes(o.state)
  const stride=Math.sin(time*(person?7:10)+(o.phase??0))*(moving?.23:0)
  if(person){
    const cloth=o.id%3===0?'#c2b08d':o.id%3===1?'#87999c':'#d8d8ce'
    m.box(0,0,.78,.27,.44,.60,0,cloth)
    m.cylinder([0,0,1.48],[0,0,1.65],.13,'#c6aa8a',0,10)
    for(const side of [-1,1]){
      m.cylinder([0,side*.12,.83],[stride*side,side*.12,.08],.075,'#34434a')
      m.cylinder([0,side*.26,1.30],[-stride*side,side*.29,.85],.055,cloth)
    }
  }else{
    m.box(0,0,.27,.65,.26,.24,0,'#af9b78')
    m.box(.36,0,.45,.22,.23,.19,0,'#c1ab86')
    m.cylinder([-.31,0,.44],[-.59,0,.60],.035,'#af9b78')
    for(const x of [-.24,.24])for(const side of [-1,1])m.cylinder([x,side*.10,.30],[x+stride*side,side*.12,.035],.035,'#907f64')
  }
  const heading=o.h??Math.atan2(o.vy||o.ny||0,o.vx||o.nx||0)
  append(target,m,{...o,h:heading})
}
