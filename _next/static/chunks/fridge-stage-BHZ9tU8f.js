import{_ as e,bottle as t,bottleTexture as n,c as r,g as i,i as a,l as o,p as s,release as c,s as l,t as u,v as d}from"./product-stage-Dix_gJrv.js";function f(){let t=new r(new d(1,7,5),new e({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec3 normalView;
        void main(){
          normalView = normalMatrix * mat3(instanceMatrix) * normal;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position,1.);
        }`,fragmentShader:`
        varying vec3 normalView;
        void main(){
          vec3 n=normalize(normalView);
          float glint=smoothstep(.86,.99,dot(n,normalize(vec3(-.4,.6,.7))));
          float rim=pow(1.-abs(n.z),2.);
          float low=smoothstep(.25,.9,-n.y);
          gl_FragColor=vec4(mix(vec3(.09,.19,.25),vec3(1.),max(glint,low)),.09+.33*rim+.8*glint+.45*low);
        }`}),94),n=41,i=()=>(n=n*16807%2147483647)/2147483647;for(let e=0;e<t.count;e++){let n=(i()-.5)*3.65,r=.009+.032*i()**3;t.setMatrixAt(e,new o().makeScale(r,r*(1+i()*.45),r).setPosition(.906*Math.sin(n),i()*3.65-2.53,.906*Math.cos(n)))}return t}async function p(e,r,o){let d=new u({canvas:e,alpha:!0,antialias:!0}),p=new i,m=new s(-1,1,1,-1,.1,2e3);m.position.z=1e3;let h=new a(16775928,2.1);h.position.set(-4,6,6);let g=new a(13236223,2);g.position.set(4,3,-2),p.add(h,g,new l(16186879,14150143,1.8));let _=[],v=[];function y(){e.removeEventListener(`webglcontextlost`,o),c(p),v.forEach(e=>e.dispose()),d.dispose()}e.addEventListener(`webglcontextlost`,o);try{let e=await Promise.allSettled(r.map(e=>n(e,d)));for(let t of e)t.status===`fulfilled`&&v.push(t.value);if(v.length!==r.length)throw Error(`Bottle artwork unavailable`);r.forEach((e,n)=>{let r=t(e,v[n],!0);r.add(f()),p.add(r),_.push(r)})}catch(e){throw y(),e}let b=0,x=0;return{dispose:y,draw(e,t,n){if(t!==b||n!==x){b=t,x=n;let e=Math.min(3,Math.max(1.5,devicePixelRatio),Math.sqrt(235e4/(t*n)));d.setDrawingBufferSize(t,n,e),m.left=-t/2,m.right=t/2,m.top=n/2,m.bottom=-n/2,m.updateProjectionMatrix()}_.forEach((r,i)=>{let a=e[i];r.visible=a.show,a.show&&(r.scale.setScalar(a.size/6.05),r.position.set(a.x-t/2,n/2-a.y,-a.depth*300),r.rotation.set(-.018,a.turn,a.tilt,`ZXY`))}),d.render(p,m)}}}export{p as makeFridge};