// WebGL2 depth-tested scene, directional shadow map, lit materials and atmosphere.
// Two geometry buffers per view; reset replaces data rather than keeping old worlds.
const VERTEX=`#version 300 es
precision highp float;
layout(location=0) in vec3 aPosition;
layout(location=1) in vec3 aNormal;
layout(location=2) in vec3 aColour;
layout(location=3) in float aMaterial;
uniform vec4 uEye;
uniform vec2 uLens;
uniform mat4 uLight;
out vec3 vWorld;out vec3 vNormal;out vec3 vColour;out vec4 vShadow;out float vMaterial;
void main(){
 vec3 p=aPosition-uEye.xyz;
 float c=cos(uEye.w),s=sin(uEye.w),forward=p.x*c+p.y*s;
 float side=-p.x*s+p.y*c,cp=cos(uLens.y),sp=sin(uLens.y);
 float depth=forward*cp+p.z*sp,up=p.z*cp-forward*sp;
 float nearPlane=.18,farPlane=280.;
 gl_Position=vec4(side*1.36,up*uLens.x+depth*.24,((farPlane+nearPlane)*depth-2.*farPlane*nearPlane)/(farPlane-nearPlane),depth);
 vWorld=aPosition;vNormal=aNormal;vColour=aColour;vMaterial=aMaterial;vShadow=uLight*vec4(aPosition,1.);
}`
const FRAGMENT=`#version 300 es
precision highp float;
in vec3 vWorld;in vec3 vNormal;in vec3 vColour;in vec4 vShadow;in float vMaterial;
uniform vec4 uEye;uniform vec4 uLamp;uniform vec3 uSky;uniform vec3 uWeather;uniform highp sampler2DShadow uShadow;
out vec4 colour;
float noise(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float shadow(){
 vec3 p=vShadow.xyz*.5+.5;
 if(any(lessThan(p,vec3(0.)))||any(greaterThan(p,vec3(1.))))return 1.;
 float sum=0.;
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)sum+=.30+.70*texture(uShadow,vec3(p.xy+vec2(x,y)/2048.,p.z-.0008));
 return sum/9.;
}
void main(){
 vec3 n=normalize(gl_FrontFacing?vNormal:-vNormal),light=normalize(vec3(.45,-.60,.77));
 vec3 eye=normalize(uEye.xyz-vWorld),halfway=normalize(light+eye);
 float daylight=(1.-uWeather.x*.83)*(1.+uWeather.z*.14);
 float diffuse=max(0.,dot(n,light));
 float shade=shadow();
 vec3 base=vColour;
 float asphalt=1.-step(.2,abs(vMaterial-1.));
 float grain=noise(floor(vWorld.xy*55.))-.5;
 base*=1.+grain*(asphalt*.14+.025);
 vec3 result=base*(.46+diffuse*.65*shade)*daylight;
 float polished=step(1.5,vMaterial)*(1.-step(3.5,vMaterial));
 float wet=asphalt*uWeather.y;
 float spec=pow(max(0.,dot(n,halfway)),mix(24.,95.,polished));
 result+=vec3(1.,.96,.84)*spec*(polished*.36+wet*.55)*shade*daylight;
 if(abs(vMaterial-3.)<.2){float fresnel=pow(1.-max(0.,dot(n,eye)),3.);result=mix(result,uSky*.85,.18+fresnel*.45);}
 // Headlamps illuminate the carriageway ahead of this car at night.
 vec3 delta=vWorld-uEye.xyz,lampDelta=vWorld-uLamp.xyz;float depth=dot(lampDelta.xy,vec2(cos(uLamp.w),sin(uLamp.w)));
 float side=dot(lampDelta.xy,vec2(-sin(uLamp.w),cos(uLamp.w)));
 float cutoff=1.-smoothstep(.08+depth*.008,.20+depth*.022,lampDelta.z);
 float beam=smoothstep(0.,3.,depth)*(1.-smoothstep(18.,58.,depth))*(1.-smoothstep(depth*.14+.8,depth*.29+1.3,abs(side)))*cutoff;
 float incidence=max(.20,dot(n,normalize(-lampDelta)));
 result+=base*beam*uWeather.x*.95*incidence;
 if(vMaterial>4.5)result=base*(1.+uWeather.x*.25);
 float distanceToEye=length(delta);
 float fog=1.-exp(-distanceToEye*(.0035+uWeather.y*.007+uWeather.x*.002));
 result=mix(result,uSky,min(.96,fog+uWeather.z*.09));
 colour=vec4(clamp(result,0.,1.),1.);
}`
const SHADOW_VERTEX=`#version 300 es
precision highp float;layout(location=0) in vec3 aPosition;uniform mat4 uLight;
void main(){gl_Position=uLight*vec4(aPosition,1.);}`
const SHADOW_FRAGMENT=`#version 300 es
precision highp float;void main(){}`

function lightMatrix(cx,cy) {
  const l=[.45,-.6,.77],ll=Math.hypot(...l);for(let i=0;i<3;i++)l[i]/=ll
  const r=[-l[1],l[0],0],rl=Math.hypot(...r);for(let i=0;i<3;i++)r[i]/=rl
  const u=[l[1]*r[2]-l[2]*r[1],l[2]*r[0]-l[0]*r[2],l[0]*r[1]-l[1]*r[0]],extent=110,centre=[cx,cy,0]
  return new Float32Array([r[0]/extent,u[0]/extent,-l[0]/extent,0,r[1]/extent,u[1]/extent,-l[1]/extent,0,r[2]/extent,u[2]/extent,-l[2]/extent,0,-centre.reduce((a,x,i)=>a+x*r[i],0)/extent,-centre.reduce((a,x,i)=>a+x*u[i],0)/extent,centre.reduce((a,x,i)=>a+x*l[i],0)/extent,1])
}
export function createGpu(canvas) {
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'low-power'})
  if(!gl)return null
  function program(vs,fs){
    const p=gl.createProgram()
    for(const [type,source] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
      const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s)
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s))
      gl.attachShader(p,s);gl.deleteShader(s)
    }
    gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));return p
  }
  const paint=program(VERTEX,FRAGMENT),depth=program(SHADOW_VERTEX,SHADOW_FRAGMENT),shadowSize=2048
  const loc=Object.fromEntries(['uEye','uLamp','uLens','uLight','uSky','uWeather','uShadow'].map(n=>[n,gl.getUniformLocation(paint,n)]))
  const depthLight=gl.getUniformLocation(depth,'uLight'),buffers=[gl.createBuffer(),gl.createBuffer()],counts=[0,0],capacities=[0,0]
  const shadow=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,shadow)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,shadowSize,shadowSize,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null)
  for(const [key,value] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,key,value)
  const framebuffer=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,framebuffer)
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,shadow,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE)
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw new Error('Shadow framebuffer unavailable')
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.enable(gl.DEPTH_TEST)
  // The +depth projection reverses the conventional negative-depth winding.
  gl.frontFace(gl.CW)
  function upload(index,data){
    gl.bindBuffer(gl.ARRAY_BUFFER,buffers[index])
    if(data.byteLength>capacities[index]){capacities[index]=Math.max(data.byteLength,capacities[index]*2);gl.bufferData(gl.ARRAY_BUFFER,capacities[index],index?gl.DYNAMIC_DRAW:gl.STATIC_DRAW)}
    gl.bufferSubData(gl.ARRAY_BUFFER,0,data);counts[index]=data.length/10
  }
  function draw(index,full){
    gl.bindBuffer(gl.ARRAY_BUFFER,buffers[index])
    const sizes=full?[3,3,3,1]:[3];let offset=0
    for(let i=0;i<sizes.length;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,sizes[i],gl.FLOAT,false,40,offset*4);offset+=sizes[i]}
    gl.drawArrays(gl.TRIANGLES,0,counts[index])
  }
  return {
    static(data){upload(0,data)},
    render(data,view,w,h,weather){
      upload(1,data)
      const matrix=lightMatrix(view.x+Math.cos(view.h)*30,view.y+Math.sin(view.h)*30)
      const night=weather==='night'?1:0,rain=weather==='rain'?1:0,sun=weather==='sun'?1:0
      const sky=night?[.055,.085,.13]:rain?[.46,.53,.56]:sun?[.82,.83,.72]:[.69,.78,.80]
      gl.bindFramebuffer(gl.FRAMEBUFFER,framebuffer);gl.viewport(0,0,shadowSize,shadowSize);gl.clear(gl.DEPTH_BUFFER_BIT)
      gl.useProgram(depth);gl.uniformMatrix4fv(depthLight,false,matrix);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(2,4)
      draw(0,false);draw(1,false);gl.disable(gl.POLYGON_OFFSET_FILL)
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,canvas.width,canvas.height)
      gl.clearColor(...sky,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(paint)
      gl.uniform4f(loc.uEye,view.x,view.y,view.z,view.h);gl.uniform4f(loc.uLamp,view.lamp.x,view.lamp.y,view.lamp.z,view.lamp.h);gl.uniform2f(loc.uLens,1.36*w/h,view.pitch)
      gl.uniformMatrix4fv(loc.uLight,false,matrix);gl.uniform3f(loc.uWeather,night,rain,sun);gl.uniform3fv(loc.uSky,sky)
      gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,shadow);gl.uniform1i(loc.uShadow,0)
      draw(0,true);draw(1,true)
    },
  }
}
