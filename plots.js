function line(c,x,y,X,Y,color,width=1){
 c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()
}
function dot(c,x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
function arm(data){
 const cv=$('#arm'),c=cv.getContext('2d')
 cv.width=1200;cv.height=920
 let angle=-.34,tilt=.18,start
 const palette=Array.from({length:60},(_,i)=>'rgb('+Math.round(5+i*1.15)+','+Math.round(38+2*i)+','+Math.min(255,121+3*i)+')')
 function paint(){
 let a=Math.cos(angle),b=Math.sin(angle),s=Math.sin(tilt),t=Math.cos(tilt)
 c.clearRect(0,0,1200,920)
 let bin=new Float32Array(1200*920);bin.fill(-1)
 for(let i=0;i<data.length;i+=6){
 let x=data[i]/30000-.02,y=data[i+1]/30000+.124,z=data[i+2]/30000-.18,d=x*a-y*b
 let X=Math.round(600+2450*(y*a+x*b)),Y=Math.round(427-2450*(z*t-d*s)),key=Y*1200+X,depth=d*t+z*s
 if(bin[key]>depth)continue
 bin[key]=depth
 let u=data[i+3]/30000,v=data[i+4]/30000,w=data[i+5]/30000
 let l=(u*a-v*b)*t+w*s
 if(l<-.15)continue
 c.fillStyle=palette[Math.max(0,Math.min(59,Math.floor(17+25*w-19*(v*a+u*b)+12*l)))]
 c.fillRect(X,Y,2.7,2.7)
 }
 }
 paint()
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY,angle,tilt]}
 cv.onlostpointercapture=()=>start=null
 cv.onpointermove=e=>{if(start){angle=start[2]+(e.clientX-start[0])*.011;tilt=Math.min(.52,Math.max(-.45,start[3]-(e.clientY-start[1])*.006));paint()}}
 cv.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){angle+=e.key==='ArrowRight'?.15:-.15;e.preventDefault();paint()}}
 cv.ondblclick=()=>{angle=-.34;tilt=.18;paint()}
}
function surface(){
 const c=$('#surface').getContext('2d'),g=c.createLinearGradient(0,0,700,450)
 g.addColorStop(0,'#edf3ff');g.addColorStop(1,'#ccdffb');c.fillStyle=g;c.fillRect(0,0,800,464)
 const project=(x,y)=>[397+335*x+118*y,230+55*x-118*y+145*(x*x-y*y)]
 for(let j=0;j<39;j++)for(let i=0;i<52;i++){
 let u=i/26-1,v=1-j/19.5,du=1/26,dv=1/19.5
 c.beginPath();c.moveTo(...project(u,v));c.lineTo(...project(u+du,v));c.lineTo(...project(u+du,v-dv));c.lineTo(...project(u,v-dv));c.closePath()
 c.fillStyle='hsl('+(214+10*u)+' 83% '+(64-14*u+13*v)+'%)';c.fill();c.strokeStyle='#e6faff90';c.lineWidth=1;c.stroke()
 }
 for(let j=0;j<2;j++){
 let pp
 for(let i=0;i<=30;i++){let u=i/17-.92,v=.03+Math.sin(u*4)*.24+(j?1:-1)*Math.max(0,u)*.6,p=project(u,v)
 if(pp)line(c,...pp,...p,j?'white':'#092679',5)
 if(i%5===0)dot(c,...p,7,j?'#fff':'#092679')
 pp=p
 }
 }
}
if(home){
 surface()
 const script=document.createElement('script')
 script.src='assets/arm.bin.js'
 document.body.append(script)
}
