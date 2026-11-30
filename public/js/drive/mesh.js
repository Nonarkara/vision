// Small triangle builder for the procedural scene. No downloaded vehicle assets.
const colours = new Map()
export function rgb(hex) {
  if (!colours.has(hex)) colours.set(hex, [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255))
  return colours.get(hex)
}
export class Mesh {
  data = []
  vertex(x,y,z,nx,ny,nz,r,g,b,material) { this.data.push(x,y,z,nx,ny,nz,r,g,b,material) }
  triangle(a, b, c, colour, material = 0) {
    const u = b.map((v, i) => v - a[i]), v = c.map((x, i) => x - a[i])
    const n = [u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0]]
    const len = Math.hypot(...n) || 1, normal = n.map(x => x / len), ink = rgb(colour)
    for (const p of [a, b, c]) this.vertex(...p, ...normal, ...ink, material)
  }
  quad(a, b, c, d, colour, material = 0) {
    this.triangle(a, b, c, colour, material); this.triangle(a, c, d, colour, material)
  }
  box(x, y, z, length, width, height, heading, colour, material = 0) {
    const cos = Math.cos(heading), sin = Math.sin(heading)
    const p = (a,b,c) => [x+a*cos-b*sin, y+a*sin+b*cos, z+c]
    const a=p(-length/2,-width/2,0),b=p(length/2,-width/2,0),c=p(length/2,width/2,0),d=p(-length/2,width/2,0)
    const e=p(-length/2,-width/2,height),f=p(length/2,-width/2,height),g=p(length/2,width/2,height),h=p(-length/2,width/2,height)
    this.quad(a,d,c,b,colour,material);this.quad(e,f,g,h,colour,material)
    this.quad(a,b,f,e,colour,material);this.quad(b,c,g,f,colour,material)
    this.quad(c,d,h,g,colour,material);this.quad(d,a,e,h,colour,material)
  }
  // Cylinder along a general axis. Used for tyres, hubs, poles and human limbs.
  cylinder(a, b, radius, colour, material = 0, segments = 12, spin = 0) {
    const axis=b.map((v,i)=>v-a[i]), len=Math.hypot(...axis)||1, n=axis.map(v=>v/len)
    let u=Math.abs(n[2])<0.9?[-n[1],n[0],0]:[1,0,0]
    const ul=Math.hypot(...u);u=u.map(v=>v/ul)
    const v=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]]
    const point=(p,angle)=>p.map((x,i)=>x+radius*(u[i]*Math.cos(angle)+v[i]*Math.sin(angle)))
    for(let i=0;i<segments;i++) {
      const t=spin+i*Math.PI*2/segments,q=t+Math.PI*2/segments
      const p0=point(a,t),p1=point(a,q),p2=point(b,q),p3=point(b,t)
      this.quad(p0,p1,p2,p3,colour,material);this.triangle(a,p1,p0,colour,material);this.triangle(b,p3,p2,colour,material)
    }
  }
  array() { return new Float32Array(this.data) }
}

// Reusable CPU staging storage. Max-traffic frames do not allocate a million-
// element JavaScript array and then copy it into another buffer every repaint.
export class FrameMesh extends Mesh {
  data = new Float32Array(1_500_000)
  count = 0
  reset() { this.count = 0 }
  vertex(x,y,z,nx,ny,nz,r,g,b,material) {
    let a=this.data,i=this.count
    if(i+10>a.length){const next=new Float32Array(a.length*2);next.set(a);this.data=a=next}
    a[i++]=x;a[i++]=y;a[i++]=z;a[i++]=nx;a[i++]=ny;a[i++]=nz;a[i++]=r;a[i++]=g;a[i++]=b;a[i++]=material
    this.count=i
  }
  array() { return this.data.subarray(0,this.count) }
}
