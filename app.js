const papers=[["scanning","Method and Application of Spraying Developer Defect Detection in Three-Dimensional Optical Scanning Measurement Process Based on YOLO v7","Zhanhui Wang, <b>Qisheng Zhao</b> (co-first authors), Chaojie Feng","IEEE Access","2024","10.1109/ACCESS.2024.3406989",149,"77235--77249"],["bearing","Rolling Bearing Fault Diagnosis Based on Flock Optimization Support Vector Machine","Yaxin Chen, An Zhu, <b>Qisheng Zhao</b>","2023 IEEE 7th Information Technology and Mechatronics Engineering Conference (ITOEC)","2023","10.1109/ITOEC57671.2023.10292080",155,"1700--1703"]];
const $=s=>document.querySelector(s),page=document.body.dataset.page,home=page==='home'
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
function highlight(){
 let key=page==='vision'?'publications':'research'
 if(home)key=['about','research','publications','experience'].filter(id=>$('#'+id).getBoundingClientRect().top<140).pop()||'about'
 for(const a of document.querySelectorAll('nav a'))a.classList.toggle('active',a.hash==='#'+key)
}
highlight();window.addEventListener('scroll',highlight,{passive:true})
if(home){
 document.querySelectorAll('[data-bib]').forEach(b=>b.onclick=()=>{
 const [id,t,a,v,y,doi,i,pp]=papers[b.dataset.bib]
 $('pre').textContent='@'+(id==='bearing'?'inproceedings':'article')+'{'+id+y+',\n  title = {{'+t+'}},\n  author = {'+(id==='bearing'?'Chen, Yaxin and Zhu, An and Zhao, Qisheng':'Wang, Zhanhui and Zhao, Qisheng and Feng, Chaojie')+'},\n  '+(id==='bearing'?'booktitle':'volume = {12},\n  journal')+' = {'+v+'},\n  pages = {'+pp+'},\n  year = {'+y+'},\n  doi = {'+doi+'}\n}'
 $('#copy').textContent='Copy citation';$('dialog').showModal()})
 $('#close').onclick=()=>$('dialog').close()
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('pre').textContent);$('#copy').textContent='Copied'}catch{getSelection().selectAllChildren($('pre'));$('#copy').textContent='Selected for copying'}}
 if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'}))
}
if(page==='vision')$('#repair').onchange=e=>$('#scan').src='assets/f'+e.target.value+'.png'
if(page==='mapping'){
 const film=$('.film video')
 document.querySelectorAll('[data-seek]').forEach(button=>{
  button.onclick=()=>{
   film.currentTime=Number(button.dataset.seek)
   film.play().catch(()=>film.focus())
  }
 })
}
