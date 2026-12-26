// Procedural vehicles and articulated street life, all in the simulation's metres.
import { Mesh, FrameMesh } from './mesh.js?v=1.33.0'
import { vehicleState } from './vehicle.js?v=1.33.0'
import { VEHICLES } from './sim.js?v=1.33.0'

const GLASS='#203641', RUBBER='#171c20', TRIM='#424c50', CHROME='#aeb9ba'
const PAINT={careful:'#ece9df',normal:'#a6b2b6',hasty:'#d4bb83'}
function append(target, local, object, pitch=0, roll=0) {
  const ch=Math.cos(object.h),sh=Math.sin(object.h),cp=Math.cos(pitch),sp=Math.sin(pitch),cr=Math.cos(roll),sr=Math.sin(roll)
  const a=local.data??local,length=local.count??a.length
  for(let i=0;i<length;i+=10){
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
/** far: wheels become plain discs, too small to show their spokes. */
export function vehicleMesh(target,car,night=false,far=false) {
  const dims=car.dims??VEHICLES.car,rig=vehicleState(car)
  const key=[car.body,car.styleName,dims.L,dims.W,dims.H,night,rig.braking].join(':')
  let model=vehicles.get(key)
  if(!model){model=buildVehicle(car,night);vehicles.set(key,model)}
  append(target,model.body,car,rig.pitch,rig.roll)
  for(const wheel of model.wheels)appendWheel(target,far?{...wheel,data:wheel.plain}:wheel,car,rig)
}

// Half of a body's cross-section, bottom to top: [share of half-width, share of height].
const SECTION=[[.80,0],[.97,.10],[1,.36],[.985,.70],[.93,.90],[.78,.985],[.40,1]]
/** stations: [x as a share of L, width share, bottom z, top z]. */
function shell(m,L,W,stations,colour) {
  const rings=stations.map(([x,wide,low,high])=>[
    ...SECTION.map(([y,z])=>[x*L,-W/2*wide*y,low+(high-low)*z]),
    ...[...SECTION].reverse().map(([y,z])=>[x*L,W/2*wide*y,low+(high-low)*z]),
  ])
  m.loft(rings,colour,2)
  m.cap(rings[0],colour,2);m.cap(rings.at(-1),colour,2)
}
/** Glass all round under a curved painted roof. line: [x share, roof z], tail to nose. */
function greenhouse(m,L,W,line,belt,colour,pillars) {
  const foot=W*.465,top=W*.365,z=i=>line[i][1],x=i=>line[i][0]*L,last=line.length-1
  const crown=i=>[[-1,-.035],[-.8,0],[0,.03],[.8,0],[1,-.035]].map(([y,dz])=>[x(i),top*y,z(i)+dz])
  // Windscreens run from the belt line up to the first and last roof stations.
  for(const [edge,roof] of [[0,1],[last,last-1]]){
    m.quad([x(edge),-foot,belt],[x(edge),foot,belt],[x(roof),top,z(roof)],[x(roof),-top,z(roof)],GLASS,3)
    for(const side of [-1,1])m.cylinder([x(edge),side*foot,belt],[x(roof),side*top,z(roof)],.038,colour,2,6)
  }
  m.loft(line.slice(1,-1).map((_,i)=>crown(i+1)),colour,2,false)
  for(const side of [-1,1]){
    for(let i=0;i<last;i++)m.quad([x(i),side*foot,belt],[x(i+1),side*foot,belt],[x(i+1),side*(i+1===last?foot:top),i+1===last?belt:z(i+1)-.03],[x(i),side*(i?top:foot),i?z(i)-.03:belt],GLASS,3)
    for(let i=1;i<last-1;i++)m.cylinder([x(i),side*top,z(i)-.02],[x(i+1),side*top,z(i+1)-.02],.034,colour,2,6)
    for(const [at,roof] of pillars)m.cylinder([at*L,side*(foot+.006),belt],[at*L,side*(top+.006),roof-.03],.032,TRIM,0,6)
  }
}
function buildVehicle(car,night) {
  const {L,W,H}=car.dims??VEHICLES.car,rig=vehicleState(car),m=new Mesh(),body=car.body??'car',paint=PAINT[car.styleName]??PAINT.normal
  const heavy=body==='truck'||body==='bus'
  if(body==='car'){
    shell(m,L,W,[[-.5,.70,.44,.80],[-.485,.88,.34,.93],[-.44,.96,.26,.985],[-.30,1,.24,.99],[-.05,1,.22,.955],[.16,1,.22,.945],[.28,.985,.23,.915],[.38,.96,.25,.845],[.45,.89,.28,.745],[.485,.78,.33,.655],[.5,.62,.40,.58]],paint)
    greenhouse(m,L,W,[[-.41,.95],[-.265,H-.13],[-.13,H-.02],[.0,H-.025],[.085,H-.10],[.275,.91]],.93,paint,[[-.02,H-.02]])
    // Door shut lines and handles stay subordinate to the silhouette.
    for(const side of [-1,1]){
      for(const x of [-.145,-.02,.125])m.box(x*L,side*W*.497,.36,.012,.012,.55,0,'#5d6769')
      for(const x of [-.115,.02])m.box(x*L,side*W*.499,.80,.17,.022,.03,0,CHROME,2)
    }
  }else if(body==='pickup'){
    shell(m,L,W,[[-.5,.93,.50,.98],[-.49,.98,.44,1.0],[-.40,1,.42,1.01],[0,1,.40,1.02],[.26,1,.40,1.06],[.38,.985,.42,1.04],[.455,.94,.45,.98],[.488,.86,.48,.90],[.5,.76,.52,.82]],paint)
    // An open load bed: side walls and a tailgate around a dark liner.
    m.box(-L*.27,0,1.0,L*.40,W*.80,.03,0,RUBBER)
    for(const side of [-1,1])m.box(-L*.27,side*W*.445,.97,L*.44,.10,.24,0,paint,2)
    m.box(-L*.482,0,.97,.09,W*.89,.24,0,paint,2);m.box(-L*.05,0,.97,.07,W*.89,.26,0,paint,2)
    for(let x=-.45;x<-.08;x+=.055)m.box(x*L,0,1.03,.03,W*.78,.018,0,TRIM)
    greenhouse(m,L,W*.98,[[-.055,1.05],[-.035,H-.05],[.06,H-.01],[.15,H-.04],[.285,1.06]],1.04,paint,[[.07,H-.01]])
  }else if(body==='truck'){
    m.box(0,0,.45,L*.94,W*.62,.32,0,TRIM)
    m.box(-L*.15,0,.98,L*.66,W,H-1.02,0,paint,2)
    shell(m,L,W*.96,[[.195,.98,.55,2.30],[.21,1,.50,2.42],[.33,1,.50,2.46],[.42,1,.50,2.36],[.462,.99,.50,1.62],[.492,.97,.50,1.30],[.5,.93,.55,1.22]],paint)
    m.quad([L*.491,-W*.41,1.42],[L*.491,W*.41,1.42],[L*.432,W*.38,2.22],[L*.432,-W*.38,2.22],GLASS,3)
    for(const side of [-1,1]){
      m.quad([L*.27,side*W*.485,1.42],[L*.435,side*W*.485,1.42],[L*.415,side*W*.472,2.14],[L*.27,side*W*.472,2.14],GLASS,3)
      for(let x=-.45;x<.17;x+=.055)m.box(x*L,side*(W/2+.012),1.06,.04,.025,H-1.18,0,CHROME,2)
      m.box(-L*.02,side*W*.40,.42,L*.30,.05,.42,0,TRIM)
    }
    // Roller-door panels at the back, instead of an undifferentiated cube.
    for(let z=1.15;z<H-.1;z+=.21)m.box(-L*.487,0,z,.03,W*.90,.03,0,CHROME,2)
    for(const side of [-1,1])m.box(-L*.487,side*W*.47,1.0,.05,.08,H-1.08,0,TRIM)
  }else{
    shell(m,L,W,[[-.5,.93,.48,H-.20],[-.494,.97,.42,H-.10],[-.47,1,.38,H-.04],[0,1,.38,H-.02],[.465,1,.38,H-.04],[.49,.98,.40,H-.14],[.5,.93,.46,H-.32]],paint)
    m.quad([L*.503,-W*.44,1.12],[L*.503,W*.44,1.12],[L*.499,W*.41,H-.42],[L*.499,-W*.41,H-.42],GLASS,3)
    m.box(L*.500,0,H-.38,.04,W*.62,.20,0,'#26302f',night?5:0)
    m.quad([-L*.503,-W*.40,1.55],[-L*.503,W*.40,1.55],[-L*.502,W*.38,H-.42],[-L*.502,-W*.38,H-.42],GLASS,3)
    for(const side of [-1,1]){
      for(let x=-.42;x<.42;x+=.093)m.quad([(x-.041)*L,side*(W/2+.012),1.42],[(x+.041)*L,side*(W/2+.012),1.42],[(x+.041)*L,side*(W/2-.03),H-.52],[(x-.041)*L,side*(W/2-.03),H-.52],GLASS,3)
      m.box(0,side*(W/2+.004),.98,L*.95,.016,.16,0,TRIM)
    }
    // Doors on the kerb side: Thailand drives on the left.
    for(const x of [.385,-.08])m.box(x*L,-(W/2+.012),.52,L*.082,.03,H-1.2,0,GLASS,3)
    m.box(-L*.18,0,H-.06,L*.22,W*.56,.20,0,CHROME);m.box(L*.15,0,H-.06,L*.16,W*.56,.17,0,CHROME)
  }
  // Mirrors, bumpers, radiator and lamps have physical positions on each body.
  const front=L*(body==='car'?.478:body==='pickup'?.487:.499),rear=-L*(heavy?.500:.492)
  const lampZ=heavy?.80:body==='pickup'?.74:.585,tailZ=heavy?.80:body==='pickup'?.72:.70
  m.box(front+.012,0,lampZ-(heavy?.02:.10),.05,W*.44,heavy?.22:.14,0,RUBBER)
  if(heavy)m.box(front,0,.44,.10,W*.92,.20,0,TRIM)
  m.box(rear+.01,0,heavy?.44:.36,.09,W*.80,.13,0,TRIM)
  m.box(rear-.028,0,heavy?.62:.54,.02,.36,.12,0,'#dfe0d8')
  for(const side of [-1,1]){
    m.box(front-(body==='car'?.045:0),side*W*.345,lampZ,.09,W*.19,.115,0,night?'#fff1cb':'#e6ebe8',night?5:2)
    m.box(rear+(heavy?-.02:.02),side*W*.355,tailZ,.06,W*.19,heavy?.26:.13,0,rig.braking?'#ff3a28':'#82261f',rig.braking||night?5:2)
    m.box(L*(heavy?.47:.185),side*(W*.5+.09),heavy?1.55:.98,.12,.17,heavy?.42:.14,0,heavy?RUBBER:paint,2)
  }
  if(rig.braking&&!heavy)m.box(-L*(body==='pickup'?.045:.305),0,H-(body==='pickup'?.10:.24),.05,.42,.04,0,'#ff3a28',5)
  const bodyMesh=m.array(),wheels=[]
  // Rolling wheels are separate from sprung body pitch/roll. Front wheels steer.
  const rearAxle=-L*.31,frontAxle=L*.31
  for(const axle of [rearAxle,frontAxle])for(const side of [-1,1]){
    const tyres=new Mesh(),axis=[0,1,0],tangent=[1,0,0]
    const thickness=heavy?.26:.20,centre=[axle,side*(W*.5-thickness/2+.012),rig.radius+.02]
    const p=(a)=>centre.map((v,i)=>v+axis[i]*a)
    tyres.cylinder(p(-thickness/2),p(thickness/2),rig.radius,RUBBER,4,22,0)
    const outside=p(side*(thickness/2+.004))
    tyres.cylinder(outside,outside.map((v,i)=>v+axis[i]*side*.012),rig.radius*.66,heavy?'#8f999a':'#5a6467',2,16,0)
    for(let i=0;i<5;i++){
      const angle=i*Math.PI*2/5,hub=outside.map((v,j)=>v+(j===1?side*.014:0))
      tyres.cylinder(hub,hub.map((v,j)=>v+(tangent[j]*Math.cos(angle)+(j===2?Math.sin(angle):0))*rig.radius*.60),.028,CHROME,2,5)
    }
    // The six-wheel lorry has twin rear tyres, not a fictitious third axle.
    if(body==='truck'&&axle===rearAxle){const inner=centre.map((v,i)=>v-axis[i]*side*.32);tyres.cylinder(inner,inner.map((v,i)=>v+axis[i]*side*.19),rig.radius,RUBBER,4,16,0)}
    const plain=new Mesh();plain.cylinder(p(-thickness/2),p(thickness/2),rig.radius,RUBBER,4,9);plain.cylinder(outside,outside.map((v,i)=>v+axis[i]*side*.012),rig.radius*.6,CHROME,2,7)
    wheels.push({data:tyres.array(),plain:plain.array(),centre,front:axle===frontAxle})
  }
  // Dark arches belong to the body: they do not turn with the wheels.
  const arches=new Mesh()
  for(const axle of [rearAxle,frontAxle])for(const side of [-1,1])arches.cylinder([axle,side*W*.40,rig.radius+.05],[axle,side*(W*.5+.004),rig.radius+.05],rig.radius*1.15,'#0f1315',4,20)
  const joined=new Float32Array(bodyMesh.length+arches.data.length);joined.set(bodyMesh);joined.set(arches.data,bodyMesh.length)
  return {body:joined,wheels}
}

// People and riders are posed again every frame, in one reused buffer.
const pose=new FrameMesh(40_000)
const local=()=>{pose.reset();return pose}
const SKIN=['#c99b74','#a87850','#d9b18b','#8d623f'],HAIR='#231d1b'
const SHIRT=['#c2b08d','#87999c','#d8d8ce','#6e8aa0','#a8705c','#7d8f6d','#d3c25f'],LEGS=['#34434a','#2b3038','#6b614f','#48586b']

export function riderMesh(target, rider) {
  const m = local()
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
  m.loft([[-.20,.84,.13],[-.10,1.02,.16],[.02,1.22,.17],[.08,1.32,.08]].map(([x,z,r])=>Array.from({length:8},(_,i)=>[x+Math.cos(i*Math.PI/4)*r*.7,Math.sin(i*Math.PI/4)*r*1.15,z])),cloth)
  m.blob(.14,0,1.45,.105,.09,.125,SKIN[rider.id%4]);m.blob(.12,0,1.50,.135,.115,.115,'#d9d4c2',2)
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
  const m=local(),person=o.kind==='person',moving=!['wait','sit','pause'].includes(o.state)
  const swing=Math.sin(time*(person?7:10)+(o.phase??0))*(moving?1:0)
  if(person){
    const cloth=SHIRT[o.id%SHIRT.length],trouser=LEGS[o.id%LEGS.length],skin=SKIN[o.id%SKIN.length]
    const ring=(z,rx,ry)=>Array.from({length:8},(_,i)=>[Math.cos(i*Math.PI/4)*rx,Math.sin(i*Math.PI/4)*ry,z])
    m.loft([ring(.80,.11,.16),ring(.98,.105,.155),ring(1.22,.125,.205),ring(1.38,.10,.19),ring(1.45,.05,.07)],cloth)
    m.cylinder([0,0,1.42],[0,0,1.52],.05,skin,0,6)
    m.blob(.01,0,1.60,.095,.082,.12,skin);m.blob(-.018,0,1.635,.105,.094,.10,HAIR)
    for(const side of [-1,1]){
      const step=swing*side,knee=[step*.13+.03,side*.085,.46],foot=[step*.27-Math.max(0,-step)*.05,side*.085,.07+Math.max(0,-step)*.06]
      m.cylinder([0,side*.085,.86],knee,.075,trouser,0,7);m.cylinder(knee,foot,.055,trouser,0,7)
      m.box(foot[0]+.05,foot[1],Math.max(.0,foot[2]-.07),.24,.09,.08,0,'#22262a')
      const elbow=[-step*.10,side*.235,1.12],hand=[-step*.22+.05,side*.225,.88]
      m.cylinder([0,side*.20,1.36],elbow,.048,cloth,0,6);m.cylinder(elbow,hand,.036,skin,0,6)
    }
    if(o.id%4===1)m.box(-.15,0,1.02,.13,.26,.34,0,'#3f4b55')
  }else{
    const coat=['#af9b78','#6d5846','#c9b795'][o.id%3],trot=swing*.13
    m.blob(0,0,.42,.34,.125,.135,coat);m.blob(.20,0,.44,.17,.12,.15,coat)
    m.cylinder([.28,0,.48],[.40,0,.60],.07,coat,0,7);m.blob(.44,0,.62,.105,.075,.08,coat);m.blob(.54,0,.60,.07,.042,.04,'#3b322c')
    for(const side of [-1,1])m.blob(.40,side*.055,.70,.025,.02,.05,'#57483a',0,5,4)
    m.cylinder([-.31,0,.46],[-.50,swing*.05,.66],.025,coat,0,5)
    for(const x of [-.22,.22])for(const side of [-1,1])m.cylinder([x,side*.075,.38],[x+trot*side*Math.sign(x),side*.08,.03],.033,coat,0,6)
  }
  const heading=o.h??Math.atan2(o.vy||o.ny||0,o.vx||o.nx||0)
  append(target,m,{x:o.x,y:o.y,h:heading})
}
