fetch("puzzle.json").then(r=>{if(!r.ok)throw r.status;return r.json()}).then(p=>{
const E=p.entries.map(e=>[e.number,e.direction=="across"?"A":"D",e.row,e.col,e.answer,e.clue]),H=p.height,W=p.width,m={};
const g=document.getElementById("g");g.style.gridTemplateColumns=`repeat(${W},1fr)`;
E.forEach(([n,d,r,c,w])=>[...w].forEach((ch,i)=>{const k=(r+(d=="D"?i:0))+","+(c+(d=="A"?i:0));m[k]=m[k]||{ch};if(!i)m[k].n=n}));
for(let r=0;r<H;r++)for(let c=0;c<W;c++){const x=m[r+","+c],e=document.createElement("div");if(x){e.className="c";e.innerHTML=(x.n?`<b>${x.n}</b>`:"")+`<input maxlength=1 aria-label="row ${r+1} column ${c+1}">`;x.i=e.querySelector("input");x.i.oninput=()=>e.classList.remove("bad")}g.append(e)}
for(const [d,t] of [["A","Across"],["D","Down"]])l.innerHTML+=`<h2>${t}</h2>`+E.filter(e=>e[1]==d).map(e=>`<p>${e[0]}. ${e[5]} (${e[4].length})</p>`).join("");
k.onclick=()=>Object.values(m).forEach(x=>x.i.parentNode.classList.toggle("bad",!!x.i.value&&x.i.value.toUpperCase()!=x.ch));
s.onclick=()=>Object.values(m).forEach(x=>{x.i.value=x.ch;x.i.parentNode.classList.remove("bad")});
}).catch(()=>{document.getElementById("g").textContent="Could not load puzzle.json. Open this page through GitHub Pages or a local web server."});
