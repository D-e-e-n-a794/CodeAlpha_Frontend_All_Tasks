const tracks=[
 {title:"Sunrise Loop",artist:"CodeAlpha Demo",src:"audio/track1.wav",c:["#ff6b9d","#ffd166"]},
 {title:"Night Drive",artist:"CodeAlpha Demo",src:"audio/track2.wav",c:["#4cc9f0","#7209b7"]},
 {title:"Rain Walk",artist:"CodeAlpha Demo",src:"audio/track3.wav",c:["#06d6a0","#118ab2"]}
]; // Add your own songs: put the file in /audio and add an entry here.
const $=id=>document.getElementById(id),audio=$("audio"),seek=$("seek"),fmt=s=>isNaN(s)?"0:00":`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`;
let i=0;
tracks.forEach((t,n)=>{const li=document.createElement("li");li.innerHTML=`<span>${t.title}</span><span>${t.artist}</span>`;li.onclick=()=>{load(n);audio.play()};$("list").appendChild(li)});
function load(n){i=(n+tracks.length)%tracks.length;const t=tracks[i];audio.src=t.src;$("title").textContent=t.title;$("artist").textContent=t.artist;
  $("art").style.setProperty("--c1",t.c[0]);$("art").style.setProperty("--c2",t.c[1]);
  [...$("list").children].forEach((li,k)=>li.classList.toggle("on",k===i));seek.value=0;$("cur").textContent="0:00"}
const toggle=()=>audio.paused?audio.play():audio.pause();
$("play").onclick=toggle;
$("next").onclick=()=>{const p=!audio.paused;load(i+1);if(p)audio.play()};
$("prev").onclick=()=>{if(audio.currentTime>3){audio.currentTime=0;return}const p=!audio.paused;load(i-1);if(p)audio.play()};
audio.onplay=()=>{$("play").innerHTML="&#10074;&#10074;";$("art").classList.add("spin")};
audio.onpause=()=>{$("play").innerHTML="&#9654;";$("art").classList.remove("spin")};
audio.onloadedmetadata=()=>$("dur").textContent=fmt(audio.duration);
audio.ontimeupdate=()=>{if(audio.duration)seek.value=audio.currentTime/audio.duration*100;$("cur").textContent=fmt(audio.currentTime)};
seek.oninput=()=>{if(audio.duration)audio.currentTime=seek.value/100*audio.duration};
$("vol").oninput=e=>audio.volume=e.target.value;audio.volume=.7;
audio.onended=()=>{if($("auto").checked){load(i+1);audio.play()}};
load(0);
