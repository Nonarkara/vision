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
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2]
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx
    const len = Math.hypot(nx, ny, nz) || 1
    const x = nx / len, y = ny / len, z = nz / len
    const [r, g, blue] = rgb(colour)
    this.vertex(a[0], a[1], a[2], x, y, z, r, g, blue, material)
    this.vertex(b[0], b[1], b[2], x, y, z, r, g, blue, material)
    this.vertex(c[0], c[1], c[2], x, y, z, r, g, blue, material)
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
    const point = (p, angle) => {
      const cos = Math.cos(angle), sin = Math.sin(angle)
      return [
        p[0] + radius * (u[0] * cos + v[0] * sin),
        p[1] + radius * (u[1] * cos + v[1] * sin),
        p[2] + radius * (u[2] * cos + v[2] * sin),
      ]
    }
    for(let i=0;i<segments;i++) {
      const t=spin+i*Math.PI*2/segments,q=t+Math.PI*2/segments
      const p0=point(a,t),p1=point(a,q),p2=point(b,q),p3=point(b,t)
      this.quad(p0,p1,p2,p3,colour,material);this.triangle(a,p1,p0,colour,material);this.triangle(b,p3,p2,colour,material)
    }
  }
  /** One vertex per corner with its own normal, turned to agree with the winding. */
  smoothTriangle(a, b, c, na, nb, nc, colour, material = 0) {
    const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2]
    const fx=uy*vz-uz*vy,fy=uz*vx-ux*vz,fz=ux*vy-uy*vx
    if(Math.hypot(fx,fy,fz)<1e-9)return
    const [r,g,blue]=rgb(colour)
    for(const [p,n] of [[a,na],[b,nb],[c,nc]]){
      const flip=n[0]*fx+n[1]*fy+n[2]*fz<0?-1:1
      this.vertex(p[0],p[1],p[2],n[0]*flip,n[1]*flip,n[2]*flip,r,g,blue,material)
    }
  }
  /** A skin through rings of equal length, shaded as one curved surface. */
  loft(rings, colour, material = 0, closed = true) {
    const rows=rings.length,n=rings[0].length,last=closed?n:n-1
    const pick=(j,i)=>rings[Math.max(0,Math.min(rows-1,j))][closed?(i+n)%n:Math.max(0,Math.min(n-1,i))]
    const normals=rings.map((_,j)=>rings[0].map((_,i)=>{
      const a=pick(j-1,i),b=pick(j+1,i),c=pick(j,i-1),d=pick(j,i+1)
      const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-c[0],vy=d[1]-c[1],vz=d[2]-c[2]
      const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx,l=Math.hypot(x,y,z)||1
      return [x/l,y/l,z/l]
    }))
    for(let j=0;j<rows-1;j++)for(let i=0;i<last;i++){
      const k=(i+1)%n,a=rings[j][i],b=rings[j+1][i],c=rings[j+1][k],d=rings[j][k]
      this.smoothTriangle(a,b,c,normals[j][i],normals[j+1][i],normals[j+1][k],colour,material)
      this.smoothTriangle(a,c,d,normals[j][i],normals[j+1][k],normals[j][k],colour,material)
    }
  }
  /** Flat end for a loft ring. */
  cap(ring, colour, material = 0) { for(let i=1;i<ring.length-1;i++)this.triangle(ring[0],ring[i],ring[i+1],colour,material) }
  /** An ellipsoid: heads, torsos and masses of leaves. */
  blob(x, y, z, rx, ry, rz, colour, material = 0, around = 8, rows = 5) {
    const point=(j,i)=>{
      const a=j/rows*Math.PI,b=i/around*Math.PI*2,s=Math.sin(a)
      return [Math.cos(b)*s,Math.sin(b)*s,-Math.cos(a)]
    }
    const place=n=>[x+n[0]*rx,y+n[1]*ry,z+n[2]*rz]
    const normal=n=>{const v=[n[0]/rx,n[1]/ry,n[2]/rz],l=Math.hypot(...v);return v.map(q=>q/l)}
    for(let j=0;j<rows;j++)for(let i=0;i<around;i++){
      const q=[point(j,i),point(j,i+1),point(j+1,i+1),point(j+1,i)],p=q.map(place),n=q.map(normal)
      this.smoothTriangle(p[0],p[1],p[2],n[0],n[1],n[2],colour,material)
      this.smoothTriangle(p[0],p[2],p[3],n[0],n[2],n[3],colour,material)
    }
  }
  array() { return new Float32Array(this.data) }
}

// Reusable CPU staging storage. Max-traffic frames do not allocate a million-
// element JavaScript array and then copy it into another buffer every repaint.
export class FrameMesh extends Mesh {
  count = 0
  constructor(size = 1_500_000) { super(); this.data = new Float32Array(size) }
  reset() { this.count = 0 }
  vertex(x,y,z,nx,ny,nz,r,g,b,material) {
    let a=this.data,i=this.count
    if(i+10>a.length){const next=new Float32Array(a.length*2);next.set(a);this.data=a=next}
    a[i++]=x;a[i++]=y;a[i++]=z;a[i++]=nx;a[i++]=ny;a[i++]=nz;a[i++]=r;a[i++]=g;a[i++]=b;a[i++]=material
    this.count=i
  }
  array() { return this.data.subarray(0,this.count) }
}
