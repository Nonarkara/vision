// WebGL2 scene: directional shadow map, sky, lit materials, street lamps and a
// blended pass for light and for the marks that explain a decision.
// Colours are lit in linear light and tone-mapped once, at the end.
//
// Material numbers carried by every vertex:
//   0 matte · 1 asphalt · 2 paint/metal · 3 glass · 4 rubber · 5 lit lamp
//   6 open ground · 7.x window (the fraction decides whether it is lit at night)
//   8 leaves · 9 road paint · 10 far tower · 11 shop sign
const CAMERA=`
uniform vec4 uEye;
uniform vec2 uLens;
vec4 project(vec3 world){
 vec3 p=world-uEye.xyz;
 float c=cos(uEye.w),s=sin(uEye.w),forward=p.x*c+p.y*s;
 float side=-p.x*s+p.y*c,cp=cos(uLens.y),sp=sin(uLens.y);
 float depth=forward*cp+p.z*sp,up=p.z*cp-forward*sp;
 float nearPlane=.2,farPlane=900.;
 return vec4(side*1.36,up*uLens.x+depth*.24,((farPlane+nearPlane)*depth-2.*farPlane*nearPlane)/(farPlane-nearPlane),depth);
}`
const TONE=`
vec3 tone(vec3 x){x=clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);return pow(x,vec3(1./2.2));}
float hash(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float value(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return value(p)*.5+value(p*2.1+7.)*.27+value(p*4.3+3.)*.15+value(p*8.7)*.08;}`
const VERTEX=`#version 300 es
precision highp float;
layout(location=0) in vec3 aPosition;
layout(location=1) in vec3 aNormal;
layout(location=2) in vec3 aColour;
layout(location=3) in float aMaterial;
uniform mat4 uLight;
out vec3 vWorld;out vec3 vNormal;out vec3 vColour;out vec4 vShadow;flat out float vMaterial;
${CAMERA}
void main(){
 gl_Position=project(aPosition);
 vWorld=aPosition;vNormal=aNormal;vColour=aColour;vMaterial=aMaterial;vShadow=uLight*vec4(aPosition,1.);
}`
const FRAGMENT=`#version 300 es
precision highp float;
in vec3 vWorld;in vec3 vNormal;in vec3 vColour;in vec4 vShadow;flat in float vMaterial;
uniform vec4 uEye;uniform vec4 uLamp;uniform vec3 uWeather;uniform highp sampler2DShadow uShadow;
uniform vec3 uSunDir,uSun,uAmbient,uGround,uHorizon,uZenith;uniform float uFog;
uniform vec3 uLamps[8];uniform int uLampCount;
out vec4 colour;
${TONE}
float shadow(){
 vec3 p=vShadow.xyz*.5+.5;
 vec2 edge=1.-smoothstep(vec2(.44),vec2(.5),abs(p.xy-.5));
 if(edge.x*edge.y<=0.||p.z>1.)return 1.;
 float sum=0.;
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)sum+=texture(uShadow,vec3(p.xy+vec2(x,y)/2048.,p.z-.0009));
 return mix(1.,sum/9.,edge.x*edge.y);
}
bool is(float m){return abs(vMaterial-m)<.05;}
void main(){
 float night=uWeather.x,rain=uWeather.y;
 vec3 n=normalize(gl_FrontFacing?vNormal:-vNormal),toEye=uEye.xyz-vWorld;
 float away=length(toEye);vec3 eye=toEye/away;
 bool asphalt=is(1.),marking=is(9.),window=vMaterial>=7.&&vMaterial<7.95,road=asphalt||marking;
 vec3 base=pow(vColour,vec3(2.2));
 float fine=1.-smoothstep(12.,55.,away);
 if(asphalt)base*=(.80+.36*fbm(vWorld.xy*.23))*(1.+(hash(floor(vWorld.xy*42.))-.5)*.34*fine);
 else if(marking)base*=.72+.34*value(vWorld.xy*5.);
 else if(is(6.))base*=.62+.72*fbm(vWorld.xy*.11);
 else if(is(8.)){
  // Clumps of leaves, lighter towards the top where the sky reaches them.
  float leaf=value(vWorld.xy*5.+vWorld.z*3.7)*.6+value(vWorld.xz*9.+vWorld.y*4.)*.4;
  base*=.55+.85*leaf;n=normalize(n+(vec3(leaf,value(vWorld.yz*7.),value(vWorld.zx*6.))-.5)*.9);
 }else if(is(0.))base*=.90+.18*fbm(vWorld.xy*.9+vWorld.z*1.3);
 float lit=0.;
 if(is(10.)){
  // Distant towers: a window grid measured in the tower's own metres.
  float along=dot(vWorld.xy,normalize(vec2(-n.y,n.x)+1e-5));
  vec2 cell=vec2(along/3.4,vWorld.z/3.6),f=fract(cell);
  float pane=step(abs(n.z),.5)*step(.18,f.x)*step(f.x,.86)*step(.28,f.y)*step(f.y,.80);
  base=mix(base,base*.42+uHorizon*.10,pane*.8);
  lit=pane*step(.66,hash(floor(cell)+floor(vColour.rg*91.)))*night;
 }
 float glass=(is(3.)||window)?1.:0.,paint=is(2.)?1.:0.;
 if(window)lit=step(.52,fract(vMaterial))*night;
 float shade=shadow(),facing=max(0.,dot(n,uSunDir));
 // Corners near the ground see less sky. This stands in for ambient occlusion.
 float occluded=mix(1.,mix(.50,1.,smoothstep(0.,2.4,vWorld.z)),1.-smoothstep(.3,.8,n.z));
 vec3 sky=mix(uGround,uAmbient,n.z*.5+.5)*occluded;
 vec3 result=base*(sky+uSun*facing*shade);
 if(is(8.))result+=base*uSun*.30*max(0.,dot(-n,uSunDir))*shade;
 vec3 mirror=reflect(-eye,n);
 float fresnel=pow(1.-max(0.,dot(n,eye)),5.);
 vec3 reflected=mix(uHorizon,uZenith,smoothstep(0.,.55,mirror.z));
 if(mirror.z<0.)reflected=uGround*.5;
 float puddle=road||is(6.)?rain*smoothstep(.42,.62,fbm(vWorld.xy*.35+4.)):0.;
 float wet=road?rain:0.;
 result*=1.-wet*.32;
 float mirrorAmount=glass*(.20+.75*fresnel)+paint*(.05+.55*fresnel)+wet*(.05+.45*fresnel)+puddle*(.10+.5*fresnel);
 result=mix(result,reflected,min(.92,mirrorAmount));
 float gloss=glass*180.+paint*70.+wet*46.;
 if(gloss>0.)result+=uSun*pow(max(0.,dot(mirror,uSunDir)),gloss)*shade*(glass*2.2+paint*1.1+wet*.5);
 // Street lamps pool on the ground beneath them, and streak on a wet road.
 for(int i=0;i<uLampCount;i++){
  vec3 to=uLamps[i]-vWorld;float d=length(to);to/=d;
  float fall=(1.-smoothstep(3.,26.,d))*max(0.,to.z)*(24./(6.+d*d*.55));
  result+=base*vec3(1.,.70,.38)*fall*(max(0.,dot(n,to))*.85+.12);
  result+=vec3(1.,.72,.42)*(wet+paint*.5)*pow(max(0.,dot(mirror,to)),38.)*(1.-smoothstep(8.,40.,d))*.55;
 }
 // The selected car's headlamps, in the dark and in rain.
 vec3 beamTo=vWorld-uLamp.xyz;float depth=dot(beamTo.xy,vec2(cos(uLamp.w),sin(uLamp.w)));
 float side=dot(beamTo.xy,vec2(-sin(uLamp.w),cos(uLamp.w)));
 float cutoff=1.-smoothstep(.15+depth*.012,.5+depth*.05,beamTo.z);
 float beam=smoothstep(0.,4.,depth)*(1.-smoothstep(16.,56.,depth))*(1.-smoothstep(depth*.10+.6,depth*.34+1.6,abs(side)))*cutoff;
 result+=base*vec3(1.,.93,.78)*beam*(night*1.9+rain*.22)*max(.30,dot(n,normalize(-beamTo)));
 vec3 lamplight=mix(vec3(1.,.72,.36),vec3(.72,.86,1.),step(.86,fract(vMaterial*7.3)));
 result=mix(result,lamplight*(is(10.)?.42:.85),lit);
 if(is(5.))result=base*(1.35+night*1.6);
 if(is(11.))result=base*(sky+uSun*facing*shade+night*1.15);
 float haze=1.-exp(-away*uFog);
 result=mix(result,uHorizon,min(.97,haze));
 colour=vec4(tone(result),1.);
}`
const SKY_VERTEX=`#version 300 es
precision highp float;out vec2 vNdc;
void main(){vNdc=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(vNdc,.999999,1.);}`
const SKY_FRAGMENT=`#version 300 es
precision highp float;in vec2 vNdc;
uniform vec4 uEye;uniform vec2 uLens;uniform vec3 uSunDir,uSun,uHorizon,uZenith,uWeather;uniform float uTime;
out vec4 colour;
${TONE}
void main(){
 float side=vNdc.x/1.36,up=(vNdc.y-.24)/uLens.x,cp=cos(uLens.y),sp=sin(uLens.y),c=cos(uEye.w),s=sin(uEye.w);
 float f=cp-up*sp,z=sp+up*cp;
 vec3 d=normalize(vec3(f*c-side*s,f*s+side*c,z));
 float night=uWeather.x,rain=uWeather.y,h=max(0.,d.z);
 vec3 result=mix(uHorizon,uZenith,1.-exp(-h*4.2));
 float toSun=max(0.,dot(d,uSunDir));
 result+=uSun*(pow(toSun,900.)*9.+pow(toSun,24.)*.10)*(1.-rain)*(1.-night*.75);
 if(d.z>.015){
  vec2 q=d.xy/(d.z+.12)*1.25+uTime*.004;
  float cloud=smoothstep(mix(.47,.22,rain),mix(.80,.62,rain),fbm(q))*smoothstep(.015,.20,d.z);
  vec3 lit=mix(uHorizon*1.12+uSun*.12,uZenith*.5+uHorizon*.35,smoothstep(.5,.95,fbm(q+uSunDir.xy*.22)));
  result=mix(result,lit,cloud*mix(.78,.35,night));
  vec2 grid=floor(d.xy/(d.z+.3)*190.);
  result+=night*(1.-cloud)*step(.9975,hash(grid))*hash(grid+3.)*.9*smoothstep(.05,.4,d.z);
 }
 result+=night*vec3(.20,.105,.045)*exp(-h*9.);
 colour=vec4(tone(result),1.);
}`
// Blended marks: position, (u, v, shape), colour, opacity.
const MARK_VERTEX=`#version 300 es
precision highp float;
layout(location=0) in vec3 aPosition;layout(location=1) in vec3 aShape;layout(location=2) in vec3 aColour;layout(location=3) in float aAlpha;
out vec3 vColour;out vec2 vUv;flat out float vShape;out float vAlpha;
${CAMERA}
void main(){gl_Position=project(aPosition);vUv=aShape.xy;vShape=aShape.z;vColour=aColour;vAlpha=aAlpha;}`
const MARK_FRAGMENT=`#version 300 es
precision highp float;in vec3 vColour;in vec2 vUv;flat in float vShape;in float vAlpha;out vec4 colour;
void main(){
 float a=vAlpha,add=0.,r=length(vUv);
 if(vShape<.5){}
 else if(vShape<1.5)a*=(1.-smoothstep(.25,1.,r));                                 // soft contact shadow
 else if(vShape<2.5){float g=max(0.,1.-r);a*=g*g*g+(1.-smoothstep(.05,.22,r));add=1.;} // glow
 else if(vShape<3.5){                                                        // chevrons, one every two metres
  float edge=(1.-smoothstep(.93,1.,abs(vUv.x))),w=fwidth(vUv.y)*1.2;
  float k=fract(vUv.y*.5+abs(vUv.x)*.42),bar=smoothstep(0.,w,k)*(1.-smoothstep(.46,.46+w,k));
  a*=edge*mix(.34,1.,bar*(1.-smoothstep(.25,.7,w)));
 }else if(vShape<4.5){a*=smoothstep(0.,.10,vUv.y)*pow(1.-vUv.y,1.6)*(1.-smoothstep(.2,1.,abs(vUv.x)));add=1.;} // headlamp pool
 else a*=smoothstep(.70,.78,r)*(1.-smoothstep(.94,1.,r));                         // ring round the cause
 if(a<=.002)discard;
 colour=vec4(vColour*a,a*(1.-add));
}`
const SHADOW_VERTEX=`#version 300 es
precision highp float;layout(location=0) in vec3 aPosition;uniform mat4 uLight;
void main(){gl_Position=uLight*vec4(aPosition,1.);}`
const SHADOW_FRAGMENT=`#version 300 es
precision highp float;void main(){}`

const unit=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)}
// Linear light, before tone mapping.
export const SKIES={
  day:{dir:unit([.45,-.60,.72]),sun:[1.30,1.15,.92],ambient:[.23,.29,.38],ground:[.15,.135,.11],horizon:[.42,.51,.59],zenith:[.075,.19,.44],fog:.0019},
  sun:{dir:unit([.62,-.38,.34]),sun:[1.75,1.22,.66],ambient:[.25,.27,.31],ground:[.17,.14,.10],horizon:[.78,.62,.40],zenith:[.14,.25,.43],fog:.0034},
  rain:{dir:unit([.30,-.40,.90]),sun:[.16,.17,.18],ambient:[.27,.30,.33],ground:[.12,.125,.125],horizon:[.27,.305,.335],zenith:[.14,.165,.20],fog:.0072},
  night:{dir:unit([.45,-.60,.72]),sun:[.060,.075,.115],ambient:[.050,.066,.110],ground:[.034,.032,.036],horizon:[.034,.038,.060],zenith:[.004,.008,.022],fog:.0040},
}

const SHADOW_SIZE=2048
function lightMatrix(l,cx,cy,extent) {
  const r=unit([-l[1],l[0],0]),u=[l[1]*r[2]-l[2]*r[1],l[2]*r[0]-l[0]*r[2],l[0]*r[1]-l[1]*r[0]]
  // Move in whole shadow texels, or every edge shimmers as the camera travels.
  const texel=2*extent/SHADOW_SIZE,snap=axis=>Math.round((cx*axis[0]+cy*axis[1])/texel)*texel
  const deep=170
  return new Float32Array([r[0]/extent,u[0]/extent,-l[0]/deep,0,r[1]/extent,u[1]/extent,-l[1]/deep,0,r[2]/extent,u[2]/extent,-l[2]/deep,0,-snap(r)/extent,-snap(u)/extent,(cx*l[0]+cy*l[1])/deep,1])
}
export function createGpu(canvas) {
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'low-power'})
  if(!gl)return null
  function program(vs,fs,names){
    const p=gl.createProgram()
    for(const [type,source] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
      const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s)
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s))
      gl.attachShader(p,s);gl.deleteShader(s)
    }
    gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p))
    return {p,at:Object.fromEntries(names.map(n=>[n,gl.getUniformLocation(p,n)]))}
  }
  const paint=program(VERTEX,FRAGMENT,['uEye','uLens','uLight','uLamp','uWeather','uShadow','uSunDir','uSun','uAmbient','uGround','uHorizon','uZenith','uFog','uLamps','uLampCount'])
  const heavens=program(SKY_VERTEX,SKY_FRAGMENT,['uEye','uLens','uSunDir','uSun','uHorizon','uZenith','uWeather','uTime'])
  const marks=program(MARK_VERTEX,MARK_FRAGMENT,['uEye','uLens'])
  const depth=program(SHADOW_VERTEX,SHADOW_FRAGMENT,['uLight'])
  const buffers=[0,1,2].map(()=>gl.createBuffer()),counts=[0,0,0],capacities=[0,0,0]
  const shadow=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,shadow)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,SHADOW_SIZE,SHADOW_SIZE,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null)
  for(const [key,value] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,key,value)
  const framebuffer=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,framebuffer)
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,shadow,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE)
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw new Error('Shadow framebuffer unavailable')
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL)
  // The +depth projection reverses the conventional negative-depth winding.
  gl.frontFace(gl.CW)
  function upload(index,data){
    gl.bindBuffer(gl.ARRAY_BUFFER,buffers[index])
    if(data.byteLength>capacities[index]){capacities[index]=Math.max(data.byteLength,capacities[index]*2);gl.bufferData(gl.ARRAY_BUFFER,capacities[index],index?gl.DYNAMIC_DRAW:gl.STATIC_DRAW)}
    gl.bufferSubData(gl.ARRAY_BUFFER,0,data);counts[index]=data.length/10
  }
  function draw(index,full){
    if(!counts[index])return
    gl.bindBuffer(gl.ARRAY_BUFFER,buffers[index])
    const sizes=[3,3,3,1];let offset=0
    for(let i=0;i<4;i++){
      if(i&&!full)gl.disableVertexAttribArray(i)
      else{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,sizes[i],gl.FLOAT,false,40,offset*4)}
      offset+=sizes[i]
    }
    gl.drawArrays(gl.TRIANGLES,0,counts[index])
  }
  const lampData=new Float32Array(24)
  return {
    static(data){upload(0,data)},
    /** lamps: the nearest lit street lamps, [x,y,z]. marksData: the blended pass. */
    render(data,view,w,h,weather,{marksData,lamps=[],time=0,extent=80}={}){
      upload(1,data);if(marksData)upload(2,marksData);else counts[2]=0
      const sky=SKIES[weather]??SKIES.day,ahead=extent*.55
      const matrix=lightMatrix(sky.dir,view.x+Math.cos(view.h)*ahead,view.y+Math.sin(view.h)*ahead,extent)
      const flags=[weather==='night'?1:0,weather==='rain'?1:0,weather==='sun'?1:0],lens=[1.36*w/h,view.pitch]
      gl.bindFramebuffer(gl.FRAMEBUFFER,framebuffer);gl.viewport(0,0,SHADOW_SIZE,SHADOW_SIZE);gl.clear(gl.DEPTH_BUFFER_BIT)
      gl.useProgram(depth.p);gl.uniformMatrix4fv(depth.at.uLight,false,matrix);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(2,4)
      draw(0,false);draw(1,false);gl.disable(gl.POLYGON_OFFSET_FILL)
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
      const shared=u=>{
        gl.uniform4f(u.uEye,view.x,view.y,view.z,view.h);gl.uniform2f(u.uLens,...lens)
        if(!u.uSun)return
        gl.uniform3fv(u.uSunDir,sky.dir);gl.uniform3fv(u.uSun,sky.sun);gl.uniform3fv(u.uHorizon,sky.horizon);gl.uniform3fv(u.uZenith,sky.zenith);gl.uniform3fv(u.uWeather,flags)
      }
      const u=paint.at
      gl.useProgram(paint.p);shared(u)
      gl.uniform4f(u.uLamp,view.lamp.x,view.lamp.y,view.lamp.z,view.lamp.h);gl.uniformMatrix4fv(u.uLight,false,matrix)
      gl.uniform3fv(u.uAmbient,sky.ambient);gl.uniform3fv(u.uGround,sky.ground);gl.uniform1f(u.uFog,sky.fog)
      lampData.fill(0);lamps.slice(0,8).forEach((l,i)=>lampData.set(l,i*3))
      gl.uniform3fv(u.uLamps,lampData);gl.uniform1i(u.uLampCount,Math.min(8,lamps.length))
      gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,shadow);gl.uniform1i(u.uShadow,0)
      draw(0,true);draw(1,true)
      for(let i=0;i<4;i++)gl.disableVertexAttribArray(i)
      gl.useProgram(heavens.p);shared(heavens.at);gl.uniform1f(heavens.at.uTime,time);gl.drawArrays(gl.TRIANGLES,0,3)
      if(!counts[2])return
      gl.useProgram(marks.p);shared(marks.at)
      gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false)
      draw(2,true)
      gl.depthMask(true);gl.disable(gl.BLEND)
    },
  }
}
