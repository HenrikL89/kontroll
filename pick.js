// Orthographic picking, using the same camera projection as the surface renderer.
export function pickObject(objects,camera,w,h,x,y,{solid=true,radius=6}={}){
 if(!w||!h)return null;
 const ca=Math.cos(camera.az),sa=Math.sin(camera.az),ce=Math.cos(camera.el),se=Math.sin(camera.el),s=Math.min(w,h)*.43*camera.zoom/camera.radius,ox=w/2+camera.pan[0],oy=h/2+camera.pan[1];
 const project=(X,Y,Z)=>{const t=sa*X+ca*Y;return [ox+(ca*X-sa*Y)*s,oy+(t*se-Z*ce)*s,t*ce+Z*se];};
 let face=null,edge=null;
 for(const o of objects){
  // Cull with world bounds when available, conservatively including the edge hit radius.
  if(o.bounds){let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity;for(let k=0;k<8;k++){const p=project(o.bounds[k&1?3:0]-camera.center[0],o.bounds[k&2?4:1]-camera.center[1],o.bounds[k&4?5:2]-camera.center[2]);l=Math.min(l,p[0]);r=Math.max(r,p[0]);t=Math.min(t,p[1]);b=Math.max(b,p[1]);}if(x<l-radius||x>r+radius||y<t-radius||y>b+radius)continue;}
  if(solid&&o.mesh?.length){const a=o.mesh,d=o.meshOrigin.map((v,i)=>v-camera.center[i]);const p=i=>project(a[i]+d[0],a[i+1]+d[1],a[i+2]+d[2]);for(let i=0;i+8<a.length;i+=9){const A=p(i),B=p(i+3),C=p(i+6);if(x<Math.min(A[0],B[0],C[0])||x>Math.max(A[0],B[0],C[0])||y<Math.min(A[1],B[1],C[1])||y>Math.max(A[1],B[1],C[1]))continue;const ux=B[0]-A[0],uy=B[1]-A[1],vx=C[0]-A[0],vy=C[1]-A[1],det=ux*vy-uy*vx;if(Math.abs(det)<1e-10)continue;const dx=x-A[0],dy=y-A[1],u=(dx*vy-dy*vx)/det,v=(ux*dy-uy*dx)/det;if(u<0||v<0||u+v>1)continue;const depth=A[2]+u*(B[2]-A[2])+v*(C[2]-A[2]);if(!face||depth>face.depth)face={id:o.id,depth,kind:'surface'};}}
  else{const a=o.edges||[];const p=i=>project(a[i]-camera.center[0],a[i+1]-camera.center[1],a[i+2]-camera.center[2]);for(let i=0;i+5<a.length;i+=6){const A=p(i),B=p(i+3),dx=B[0]-A[0],dy=B[1]-A[1],len=dx*dx+dy*dy,t=len?Math.max(0,Math.min(1,((x-A[0])*dx+(y-A[1])*dy)/len)):0,dist=Math.hypot(x-A[0]-t*dx,y-A[1]-t*dy),depth=A[2]+t*(B[2]-A[2]);if(dist<=radius&&(!edge||dist<edge.dist-0.1||Math.abs(dist-edge.dist)<=0.1&&depth>edge.depth))edge={id:o.id,depth,dist,kind:'edge'};}}
 }
 // Wire fallback is drawn over surfaces, so a close line hit takes priority.
 return edge||face;
}
export function visibleRevision(mode,side,x,w,wipe){return mode==='swipe'?(x<w*wipe/100?'old':'new'):side;}
