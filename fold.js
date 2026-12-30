// A hypercube (4D cube) turning through the fourth dimension, drawn with the path its edges sweep behind them.
function fold(cv,o){
 const gl=cv.getContext('webgl',{alpha:false,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:!!o.keep});if(!gl)return false;
 const N=o.steps||(innerWidth>860?170:110),M=5,D=[];
 for(let v=0;v<16;v++)for(let b=0;b<4;b++)if(!(v&1<<b)){const c=[0,1,2,3].map(i=>v>>i&1?1:-1);for(let k=0;k<N;k++)for(let s=0;s<M;s++)for(const[i,j]of[[0,0],[1,0],[0,1],[0,1],[1,0],[1,1]])D.push(c[0],c[1],c[2],c[3],b,(s+i)/M,(k+j)/N)}
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));return x},p=gl.createProgram();
 gl.attachShader(p,sh(gl.VERTEX_SHADER,`precision highp float;attribute vec4 a;attribute vec3 b;uniform float T,L,R;uniform vec2 V;uniform vec3 O;uniform vec4 C;varying vec3 n,q;varying vec2 k;
 vec2 r(vec2 v,float t){float c=cos(t),s=sin(t);return vec2(c*v.x-s*v.y,s*v.x+c*v.y);}
 vec3 P(float s,float g){vec4 v=a;float e=s*2.;if(b.x<.5)v.x+=e;else if(b.x<1.5)v.y+=e;else if(b.x<2.5)v.z+=e;else v.w+=e;float t=T-g*L;
  v.xw=r(v.xw,t);v.yz=r(v.yz,t*.61+.4);v.zw=r(v.zw,t*.37+V.x);v.xy=r(v.xy,t*.23+.5);v.yw=r(v.yw,V.y);
  vec3 x=v.xyz*(2.05/(3.25-v.w));x*=1.+g*g*1.15;x.z-=g*1.2;return x;}
 void main(){float s=b.y,g=b.z;vec3 x=P(s,g);n=cross(P(s+.01,g)-P(s-.01,g),P(s,g+.004)-P(s,g-.004));
  x.xz=r(x.xz,O.x);n.xz=r(n.xz,O.x);x.yz=r(x.yz,O.y);n.yz=r(n.yz,O.y);x.z-=O.z;q=x;k=vec2(g,s);gl_Position=vec4(x.xy*C.x*vec2(1./R,1.)+C.yz*-x.z,-x.z*.98-.2,-x.z);}`));
 gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec3 n,q;varying vec2 k;uniform float G,E;
 void main(){vec3 N=normalize(n+1e-7),v=normalize(-q);float f=abs(dot(N,v));if(dot(N,v)<0.)N=-N;vec3 h=reflect(-v,N);
  float g=k.x,fr=pow(1.-f,3.2);
  float s1=pow(max(dot(h,normalize(vec3(-.55,.75,.45))),0.),26.),s2=pow(max(dot(h,normalize(vec3(.85,.15,.5))),0.),14.),s3=pow(max(dot(h,normalize(vec3(.1,-.9,.3))),0.),10.);
  vec3 c=vec3(.66,.74,.84)*fr*.56+vec3(.92,.96,1.)*s1*1.15+vec3(1.,.62,.36)*s2*.55+vec3(.42,.52,.68)*s3*.26+vec3(.007,.008,.010);
  vec3 film=.5+.5*cos(6.283*(f*1.15+vec3(.0,.10,.20))+g*3.);c*=mix(vec3(1.),film*1.5,.30);
  float a=pow(1.-g,1.15)*smoothstep(0.,.02,g+.012);float w=exp(-g*170.);
  float d=smoothstep(13.,4.2,-q.z);
  gl_FragColor=vec4((c*a*1.15+vec3(.86,.92,1.)*w*.7)*G*d*E,1.);}`));
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return false;gl.useProgram(p);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(D),gl.STATIC_DRAW);
 for(const[n,z,f]of[['a',4,0],['b',3,16]]){const l=gl.getAttribLocation(p,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,z,gl.FLOAT,false,28,f)}
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_COLOR);gl.clearColor(0,0,0,1);
 const U={};for(const n of'TLRVOCGE')U[n]=gl.getUniformLocation(p,n);
 let w,h,on=true,mx=0,my=0,x=0,y=0,t0=null;const dpr=()=>Math.min(devicePixelRatio||1,2);
 const fit=()=>{w=cv.clientWidth;h=cv.clientHeight;const s=dpr();cv.width=w*s;cv.height=h*s;gl.viewport(0,0,cv.width,cv.height)};
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const frame=(t,e)=>{const m=w<=860,c=m?o.m:o.d;gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(U.T,(o.t||0)+t*(o.speed||.16)+scrollY*.00055*(o.scroll??1));gl.uniform1f(U.L,o.trail||1.5);gl.uniform1f(U.R,w/h);gl.uniform2f(U.V,x*.55,y*.55);gl.uniform3f(U.O,(o.yaw||0)+x*.22,(o.pitch||0)+y*.16,o.z||6.2);gl.uniform4f(U.C,c[2]*(m?w/h*1.55:1),c[0],c[1],0);gl.uniform1f(U.G,o.gain||1);gl.uniform1f(U.E,e);gl.drawArrays(gl.TRIANGLES,0,D.length/7)};
 const draw=n=>{if(!on)return;t0??=n;const t=(n-t0)/1000;x+=(mx-x)*.045;y+=(my-y)*.045;frame(t,Math.min(t/1.8,1));if(!calm)requestAnimationFrame(draw)};
 addEventListener('resize',()=>{fit();if(calm)frame(0,1)});fit();if(calm){frame(0,1);return true}
 (cv.parentElement).addEventListener('pointermove',e=>{const b=cv.getBoundingClientRect();mx=(e.clientX-b.left)/w*2-1;my=(e.clientY-b.top)/h*2-1});
 on=false;new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on){on=true;requestAnimationFrame(draw)}on=v}).observe(cv);
 return true}
