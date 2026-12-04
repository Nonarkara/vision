import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createWorld } from '../public/js/drive/sim.js'
import { at } from '../public/js/drive/track.js'
import { vehicleState, cameraState, screenPoint } from '../public/js/drive/vehicle.js'
import { Mesh } from '../public/js/drive/mesh.js'
import { vehicleMesh } from '../public/js/drive/models.js'
import { streetMesh } from '../public/js/drive/scene.js'

test('wheel rig rolls by distance and steers from the actual route without moving the car', () => {
  const car=createWorld({layout:'practice'}).cars[0]
  const before=JSON.stringify(car)
  const rig=vehicleState(car)
  assert.equal(JSON.stringify(car),before)
  assert.equal(rig.spin*rig.radius,car.s)
  const bent=car.route.pts.findIndex((_,i)=>{const a=at(car.route,i*.5-1),b=at(car.route,i*.5+1);return Math.abs(Math.atan2(Math.sin(b.h-a.h),Math.cos(b.h-a.h)))>.1})
  assert.ok(bent>=0)
  const turn=vehicleState({...car,s:bent*.5})
  assert.ok(Math.abs(turn.steering)>.02)
  assert.ok(Math.abs(turn.steering)<=.55)
  assert.equal(vehicleState({...car,v:0,decision:{acc:-5}}).braking,false)
  assert.equal(vehicleState({...car,v:8,decision:{acc:-2}}).braking,true)
})

test('the camera sits in the selected body and projects consistently across viewport sizes', () => {
  const car=createWorld().cars[0],view=cameraState(car)
  assert.ok(cameraState({...car,body:'bus'}).z>view.z)
  const ahead={x:view.x+Math.cos(view.h)*10,y:view.y+Math.sin(view.h)*10,z:view.z+10*view.pitch}
  const a=screenPoint(view,ahead,800,450),b=screenPoint(view,ahead,400,225)
  assert.ok(Math.abs(a.x-400)<1e-8&&Math.abs(a.y-171)<1e-8)
  assert.equal(a.x/2,b.x);assert.equal(a.y/2,b.y)
  assert.equal(screenPoint(view,{x:view.x,y:view.y,z:0},800,450),null)
})

test('all four physical body rigs produce finite, bounded geometry without changing simulation state', () => {
  const world=createWorld({traffic:12}),before=world.cars.map(c=>JSON.stringify(c))
  for(const car of world.cars){
    const m=new Mesh();vehicleMesh(m,car,true)
    assert.ok(m.data.length>1000)
    assert.ok(m.data.every(Number.isFinite))
    for(let i=0;i<m.data.length;i+=10){
      const d=Math.hypot(m.data[i]-car.x,m.data[i+1]-car.y)
      assert.ok(d<car.dims.L*.65+1,`${car.body}: geometry escaped body`)
      assert.ok(m.data[i+2]>-.1&&m.data[i+2]<car.dims.H+.5)
    }
  }
  assert.deepEqual(world.cars.map(c=>JSON.stringify(c)),before)
})

test('all road layouts build finite world geometry with the same physical route state', () => {
  for(const layout of ['two','four','practice','city','asok']){
    const world=createWorld({layout}),before=JSON.stringify(world.track)
    const mesh=streetMesh(world)
    assert.ok(mesh.length>1000)
    assert.ok(mesh.every(Number.isFinite),layout)
    assert.equal(JSON.stringify(world.track),before)
  }
})

test('pooled moving geometry matches ordinary geometry across vehicle and weather changes', async () => {
  const { movingMesh }=await import('../public/js/drive/scene.js')
  const { FrameMesh }=await import('../public/js/drive/mesh.js')
  const frame=new FrameMesh(),world=createWorld({layout:'two',traffic:12})
  for(const weather of ['day','night','rain']){
    world.weather=weather
    world.cars[0].decision.acc=-2
    const ordinary=movingMesh(world,null),pooled=movingMesh(world,null,frame)
    assert.deepEqual(pooled,ordinary)
    const capacity=frame.data.length
    movingMesh(world,world.cars[0],frame)
    assert.equal(frame.data.length,capacity)
  }
})

test('headlamps stay on the physical front bumper when the observing camera changes', async () => {
  const { viewState }=await import('../public/js/drive/render.js')
  const car=createWorld({traffic:12}).cars[4]
  const follow=viewState(car,'follow'),driver=viewState(car,'driver')
  assert.deepEqual(follow.lamp,driver.lamp)
  assert.ok(Math.abs(Math.hypot(follow.lamp.x-car.x,follow.lamp.y-car.y)-car.dims.L/2)<1e-9)
  assert.ok(follow.lamp.z<driver.z)
})

test('follow cameras remain outside buildings around every body and road layout', async () => {
  const { viewState }=await import('../public/js/drive/render.js')
  for(const layout of ['two','four','practice','city','asok']){
    const world=createWorld({layout,traffic:12})
    for(const car of world.cars)for(const fraction of [0,.25,.5,.75]){
      const sample={...car,s:car.route.len*fraction},p=at(car.route,sample.s)
      Object.assign(sample,{x:p.x,y:p.y,h:p.h})
      const view=viewState(sample,'follow',world)
      for(const o of world.street.items.filter(o=>o.kind==='building')){
        const dx=view.x-o.x,dy=view.y-o.y,x=dx*Math.cos(o.h)+dy*Math.sin(o.h),y=-dx*Math.sin(o.h)+dy*Math.cos(o.h)
        assert.ok(view.z>o.height+.15||Math.abs(x)>o.depth/2||Math.abs(y)>o.width/2,`${layout}/${car.body}: camera inside building`)
      }
      const target=screenPoint(view,{x:sample.x,y:sample.y,z:sample.dims.H*.55},800,450)
      assert.ok(target&&target.x>0&&target.x<800&&target.y>0&&target.y<450)
      assert.equal(view.lamp.h,sample.h)
    }
  }
})
