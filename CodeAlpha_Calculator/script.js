let cur="0",prev=null,op=null,fresh=false,justEq=false;
const out=document.getElementById("out"),expr=document.getElementById("expr"),sym={"+":"+","-":"−","*":"×","/":"÷"};
function update(){out.textContent=cur;out.style.fontSize=cur.length>11?"1.6rem":cur.length>8?"2rem":"2.6rem";
  expr.textContent=op&&prev!==null?`${prev} ${sym[op]}${fresh?"":" "+cur}`:"";
  document.querySelectorAll("[data-op]").forEach(b=>b.classList.toggle("on",b.dataset.op===op&&fresh))}
function calc(){const a=parseFloat(prev),b=parseFloat(cur);let r;
  if(op==="+")r=a+b;else if(op==="-")r=a-b;else if(op==="*")r=a*b;else r=b===0?null:a/b;
  return r===null?null:String(parseFloat(r.toPrecision(12)))}
function digit(d){if(cur==="Error")cur="0";
  if(fresh||justEq){cur=d==="."?"0.":d;fresh=false;justEq=false}
  else if(d==="."){if(!cur.includes("."))cur+="."}
  else cur=cur==="0"?d:cur+d;update()}
function operator(o){if(cur==="Error")return;
  if(op&&!fresh){const r=calc();if(r===null){return error()}cur=r}
  prev=cur;op=o;fresh=true;justEq=false;update()}
function error(){cur="Error";prev=null;op=null;fresh=false;update();expr.textContent="Cannot divide by 0"}
function equals(){if(!op||prev===null)return;const r=calc();if(r===null)return error();
  expr.textContent=`${prev} ${sym[op]} ${cur} =`;cur=r;prev=null;op=null;justEq=true;out.textContent=cur}
function clear(){cur="0";prev=null;op=null;fresh=false;justEq=false;update()}
function back(){if(fresh||justEq||cur==="Error")return;cur=cur.length>1&&!(cur.length===2&&cur[0]==="-")?cur.slice(0,-1):"0";update()}
function neg(){if(cur!=="0"&&cur!=="Error"){cur=cur[0]==="-"?cur.slice(1):"-"+cur;update()}}
function pct(){if(cur!=="Error"){cur=String(parseFloat((parseFloat(cur)/100).toPrecision(12)));update()}}
document.getElementById("keys").onclick=e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.d)digit(b.dataset.d);else if(b.dataset.op)operator(b.dataset.op);
  else({clear,eq:equals,neg,pct})[b.dataset.a]()};
document.addEventListener("keydown",e=>{const k=e.key;
  if(/^[0-9.]$/.test(k))digit(k);else if("+-*/".includes(k)){e.preventDefault();operator(k)}
  else if(k==="Enter"||k==="="){e.preventDefault();equals()}else if(k==="Backspace")back();
  else if(k==="Escape"||k==="Delete")clear();else if(k==="%")pct()});
update();
