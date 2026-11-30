const images=[
  {src:"images/nature-1.svg",title:"Misty Hills",cat:"nature"},
  {src:"images/nature-2.svg",title:"Lagoon",cat:"nature"},
  {src:"images/nature-3.svg",title:"Pine Ridge",cat:"nature"},
  {src:"images/nature-4.svg",title:"Desert Dawn",cat:"nature"},
  {src:"images/city-1.svg",title:"Night Skyline",cat:"city"},
  {src:"images/city-2.svg",title:"Neon Dusk",cat:"city"},
  {src:"images/city-3.svg",title:"Harbour Lights",cat:"city"},
  {src:"images/city-4.svg",title:"Concrete Hours",cat:"city"},
  {src:"images/abstract-1.svg",title:"Orbit",cat:"abstract"},
  {src:"images/abstract-2.svg",title:"Tide Lines",cat:"abstract"},
  {src:"images/abstract-3.svg",title:"Soft Fields",cat:"abstract"},
  {src:"images/abstract-4.svg",title:"Sunburst",cat:"abstract"}];
const grid=document.getElementById("grid"),lb=document.getElementById("lightbox"),img=document.getElementById("lbImg"),cap=document.getElementById("lbCap");
let list=images,idx=0;
function render(cat){
  list=cat==="all"?images:images.filter(i=>i.cat===cat);
  grid.innerHTML="";
  list.forEach((it,i)=>{
    const d=document.createElement("div");d.className="item";d.tabIndex=0;
    d.innerHTML=`<img src="${it.src}" alt="${it.title}" loading="lazy"><span>${it.title}</span>`;
    d.onclick=()=>open(i);d.onkeydown=e=>{if(e.key==="Enter")open(i)};
    grid.appendChild(d);
  });
}
function show(){img.style.opacity=0;setTimeout(()=>{img.src=list[idx].src;img.alt=list[idx].title;cap.textContent=`${list[idx].title} (${idx+1}/${list.length})`;img.style.opacity=1},150)}
function open(i){idx=i;lb.hidden=false;show()}
const close=()=>lb.hidden=true,next=()=>{idx=(idx+1)%list.length;show()},prev=()=>{idx=(idx-1+list.length)%list.length;show()};
document.getElementById("close").onclick=close;document.getElementById("next").onclick=next;document.getElementById("prev").onclick=prev;
lb.onclick=e=>{if(e.target===lb)close()};
document.addEventListener("keydown",e=>{if(lb.hidden)return;if(e.key==="Escape")close();if(e.key==="ArrowRight")next();if(e.key==="ArrowLeft")prev()});
document.getElementById("filters").onclick=e=>{const b=e.target.closest("button");if(!b)return;
  document.querySelectorAll("#filters button").forEach(x=>x.classList.toggle("active",x===b));render(b.dataset.cat)};
render("all");
