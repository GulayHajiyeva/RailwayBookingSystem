const pages=['Overview','C4 Architecture','Database Design','Entity Relationships','REST API','Business Workflows','Sequence Diagrams','Package Structure','Technology Stack','Development Roadmap','Architectural Decisions'];
const slug=t=>t.toLowerCase().replaceAll(' ','-');
const $=s=>document.querySelector(s);
const dark=matchMedia('(prefers-color-scheme: dark)').matches;
mermaid.initialize({startOnLoad:false,theme:dark?'dark':'neutral'});
$('#nav').innerHTML=pages.map(p=>`<a href="#${slug(p)}">${p}</a>`).join('');
async function load(){
  const id=pages.map(slug).includes(location.hash.slice(1))?location.hash.slice(1):'overview';
  document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  $('#nav').classList.remove('open');
  let text;
  try{const r=await fetch(`content/${id}.md`);if(r.ok)text=await r.text()}catch{}
  text??=window.CONTENT?.[id];
  if(id!==(location.hash.slice(1)||'overview'))return;
  if(text===undefined){$('#page').textContent=`Could not load content/${id}.md. Check that the content and assets folders were copied with index.html.`;return}
  $('#page').innerHTML=marked.parse(text);
  document.querySelectorAll('code.language-mermaid').forEach(c=>{
    const d=document.createElement('div');d.className='mermaid';d.textContent=c.textContent;d.title='Click to zoom';d.tabIndex=0;
    d.onclick=()=>zoom(d);d.onkeydown=e=>e.key==='Enter'&&zoom(d);c.parentElement.replaceWith(d)});
  await mermaid.run({nodes:document.querySelectorAll('.mermaid')});
  if(id==='overview')seatDemo();
  scrollTo(0,0);
}
function zoom(d){
  const svg=d.querySelector('svg');if(!svg)return;
  const copy=svg.cloneNode(true);$('#stage').replaceChildren(copy);$('#zoom').showModal();
  svgPanZoom(copy,{controlIconsEnabled:true,maxZoom:20});
}
function seatDemo(){
  const stops=['Gdańsk','Warsaw','Kraków','Katowice'];
  const box=document.createElement('div');box.className='seat';
  const opts=sel=>stops.map((s,i)=>`<option value="${i}" ${i===sel?'selected':''}>${s}</option>`).join('');
  box.innerHTML=`<h2>Try the segment rule</h2><p>Seat 12 is already sold from Gdańsk to Warsaw.</p>From <select>${opts(1)}</select>To <select>${opts(2)}</select><p role="status"></p>`;
  const [a,b]=box.querySelectorAll('select'),out=box.querySelector('[role=status]');
  const check=()=>{const f=+a.value,t=+b.value;out.textContent=f>=t?'Choose a destination after the departure station.':(f<1&&0<t)?`Rejected: [${f}, ${t}) overlaps [0, 1).`:`Allowed: [${f}, ${t}) does not overlap [0, 1).`};
  a.onchange=b.onchange=check;check();$('#page').append(box);
}
$('#close').onclick=()=>$('#zoom').close();
$('#menu').onclick=()=>$('#nav').classList.toggle('open');
addEventListener('hashchange',load);load();
