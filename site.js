'use strict';
let data={categories:[]}, current='all';
const $=x=>document.getElementById(x);
function el(tag,cls,text){const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=text;return x;}
function safeUrl(url){try{const u=new URL(url);return ['https:','http:'].includes(u.protocol)?u.href:null}catch{return null}}
function safeIcon(icon){return typeof icon==='string'&&(/^(data:image\/(png|jpeg|webp);base64,)/.test(icon)||/^https:\/\//.test(icon))?icon:null}
function render(){
 $('tabs').replaceChildren();let cats=(data.categories||[]);
 const makeTab=(id,label)=>{let b=el('button','tab'+(current===id?' active':''),label);b.type='button';b.onclick=()=>{current=id;render()};$('tabs').append(b)};
 makeTab('all','Όλα');cats.forEach(c=>makeTab(c.id,c.name));
 const q=$('search').value.trim().toLocaleLowerCase('el');$('result').replaceChildren();let shown=0;
 cats.filter(c=>current==='all'||current===c.id).forEach(c=>{
  let links=(c.links||[]).filter(x=>(`${x.title} ${c.name}`).toLocaleLowerCase('el').includes(q));if(!links.length)return;
  shown+=links.length;let section=el('section');section.append(el('h2','section',c.name));let grid=el('div','grid');
  links.forEach(x=>{let u=safeUrl(x.url);if(!u)return;let a=el('a','tile');a.href=u;a.target='_blank';a.rel='noopener noreferrer';a.title=u;
   let src=safeIcon(x.icon);if(src){let img=el('img');img.src=src;img.alt='';img.onerror=()=>img.replaceWith(el('div','glyph',x.title.slice(0,1).toUpperCase()));a.append(img)}else a.append(el('div','glyph',x.title.slice(0,1).toUpperCase()));a.append(el('b','',x.title));grid.append(a)});
  section.append(grid);$('result').append(section);
 });if(!shown)$('result').append(el('p','empty','Δεν βρέθηκαν εργαλεία.'));
}
async function refresh(){try{let r=await fetch('tools.json?ts='+Date.now(),{cache:'no-store'});if(!r.ok)throw new Error('HTTP '+r.status);let n=await r.json();if(!Array.isArray(n.categories))throw Error('Λάθος δεδομένα');let old=JSON.stringify(data);data=n;if(old!==JSON.stringify(n)){if(!n.categories.some(x=>x.id===current))current='all';render()}$('heading').textContent=n.title||'Προσκοπικό Ψηφιακό Εργαλειοστάσιο';$('updated').textContent='Τελευταίος έλεγχος: '+new Date().toLocaleTimeString('el-GR',{hour:'2-digit',minute:'2-digit'});}catch(e){$('updated').textContent='Δεν είναι δυνατή η φόρτωση: '+e.message;$('updated').style.color='#a12e2e'}}
$('search').addEventListener('input',render);refresh();setInterval(refresh,60000);
