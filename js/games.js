// Crucigrama: valida letras contra g.words
function initCross(el,g){
  const cells={};let R=0,C=0;
  g.words.forEach(w=>[...w.answer].forEach((ch,i)=>{const r=w.r+(w.dir=="D"?i:0),c=w.c+(w.dir=="A"?i:0);cells[r+","+c]=ch;R=Math.max(R,r+1);C=Math.max(C,c+1)}));
  const grid=el.querySelector(".cgrid");grid.style.gridTemplateColumns=`repeat(${C},36px)`;
  for(let r=0;r<R;r++)for(let c=0;c<C;c++){const k=r+","+c,d=document.createElement("div");
    if(cells[k]){const n=g.words.findIndex(w=>w.r==r&&w.c==c);d.innerHTML=(n>=0?`<b>${n+1}</b>`:"")+`<input maxlength=1 data-k="${k}" autocapitalize=characters>`}
    else d.className="x";grid.append(d)}
  el.querySelector(".check").onclick=()=>{let ok=true;
    grid.querySelectorAll("input").forEach(i=>{const good=i.value.toUpperCase()==cells[i.dataset.k];i.parentNode.classList.toggle("bad",!good&&i.value!=="");if(!good)ok=false});
    el.querySelector(".msg").textContent=ok?g.win:"Todavía hay letras por revisar."}
}
// Sudoku 4x4: toca una casilla para rotar símbolos; valida por reglas
function initSudoku(el,g){
  const s=g.given.map(r=>r.map(v=>v?v:0)),fixed=g.given.map(r=>r.map(v=>!!v));
  // given usa 1 = casilla inicial (toma el valor de solution)
  g.given.forEach((r,i)=>r.forEach((v,j)=>{if(v)s[i][j]=g.solution[i][j]+1}));
  const grid=el.querySelector(".sgrid");
  const draw=()=>{grid.innerHTML="";s.forEach((r,i)=>r.forEach((v,j)=>{const b=document.createElement("button");
    b.textContent=v?g.symbols[v-1]:"";b.className=(fixed[i][j]?"fx ":"")+(j==1?"br ":"")+(i==1?"bb":"");
    b.onclick=()=>{if(!fixed[i][j]){s[i][j]=(s[i][j]+1)%5;draw()}};grid.append(b)}))};draw();
  const ok4=a=>a.every(v=>v)&&new Set(a).size==4;
  el.querySelector(".check").onclick=()=>{let ok=true;
    for(let i=0;i<4;i++){if(!ok4(s[i])||!ok4(s.map(r=>r[i])))ok=false;
      const bi=(i>>1)*2,bj=(i&1)*2;if(!ok4([s[bi][bj],s[bi][bj+1],s[bi+1][bj],s[bi+1][bj+1]]))ok=false}
    el.querySelector(".msg").textContent=ok?g.win:"Aún no: revisá filas, columnas y cuadrantes."};
}
