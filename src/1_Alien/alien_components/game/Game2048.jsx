import React, { useEffect, useState } from "react";

const size = 4;
const rnd = () => (Math.random() < 0.9 ? 2 : 4);

function spawn(grid){
  const empties=[];
  for(let r=0;r<size;r++) for(let c=0;c<size;c++) if(!grid[r][c]) empties.push([r,c]);
  if(!empties.length) return grid;
  const [r,c]=empties[Math.floor(Math.random()*empties.length)];
  const g = grid.map(row=>row.slice());
  g[r][c]=rnd();
  return g;
}
function init(){ const g=[...Array(size)].map(()=>Array(size).fill(0)); return spawn(spawn(g)); }

function slide(row){
  const arr=row.filter(Boolean);
  for(let i=0;i<arr.length-1;i++){
    if(arr[i]===arr[i+1]){ arr[i]*=2; arr[i+1]=0; }
  }
  return [...arr.filter(Boolean), ...Array(size-arr.filter(Boolean).length).fill(0)];
}
function rotateRight(g){ const n=size; const r=[...Array(n)].map(()=>Array(n).fill(0));
  for(let i=0;i<n;i++) for(let j=0;j<n;j++) r[j][n-1-i]=g[i][j]; return r; }
function rotateLeft(g){ return rotateRight(rotateRight(rotateRight(g))); }
function rotate180(g){ return rotateRight(rotateRight(g)); }

function move(grid,dir){
  // dir: 'L','R','U','D'
  let g = grid.map(r=>r.slice());
  if(dir==='U') g=rotateLeft(g);
  if(dir==='D') g=rotateRight(g);
  if(dir==='R') g=rotate180(g);

  let changed=false;
  g = g.map(row=>{
    const sl=slide(row);
    if(sl.some((v,i)=>v!==row[i])) changed=true;
    return sl;
  });

  if(dir==='U') g=rotateRight(g);
  if(dir==='D') g=rotateLeft(g);
  if(dir==='R') g=rotate180(g);

  return { grid: changed ? spawn(g) : grid, changed };
}
function hasMove(g){
  for(let r=0;r<size;r++) for(let c=0;c<size;c++){
    if(!g[r][c]) return true;
    const v=g[r][c];
    if(r+1<size && g[r+1][c]===v) return true;
    if(c+1<size && g[r][c+1]===v) return true;
  } return false;
}

export default function Game2048(){
  const [grid,setGrid]=useState(init);
  const [over,setOver]=useState(false);

  useEffect(()=>{
    const onKey = (e)=>{
      if(over) return;
      const key = e.key.toLowerCase();
      const map = {arrowleft:'L',a:'L',arrowright:'R',d:'R',arrowup:'U',w:'U',arrowdown:'D',s:'D'};
      if(map[key]){
        const {grid:ng} = move(grid,map[key]);
        setGrid(ng);
      }
    };
    window.addEventListener('keydown',onKey);
    return ()=>window.removeEventListener('keydown',onKey);
  },[grid,over]);

  useEffect(()=>{ if(!hasMove(grid)) setOver(true); },[grid]);

  const reset=()=>{ setGrid(init()); setOver(false); };

  return (
    <section style={{...wrap,maxWidth:360}}>
      <h2 style={{marginTop:0}}>2048</h2>
      <div style={board}>
        {grid.map((row,ri)=>(
          <div key={ri} style={rowStyle}>
            {row.map((v,ci)=>(
              <div key={ci} style={{...cell, background: colors(v)}}>
                {v || ""}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{display:"flex",gap:8,marginTop:10}}>
        <button onClick={()=>setGrid(move(grid,'U').grid)} style={btnSmall}>↑</button>
        <button onClick={()=>setGrid(move(grid,'L').grid)} style={btnSmall}>←</button>
        <button onClick={()=>setGrid(move(grid,'D').grid)} style={btnSmall}>↓</button>
        <button onClick={()=>setGrid(move(grid,'R').grid)} style={btnSmall}>→</button>
        <button onClick={reset} style={btnSmall}>Reset</button>
      </div>
      {over && <div style={{marginTop:8}}>Game Over 😵</div>}
    </section>
  );
}

const wrap={margin:"0 auto",padding:16,background:"rgba(255,255,255,.06)",border:"1px solid rgba(255,255,255,.15)",borderRadius:12};
const board={padding:8,background:"#bbada0",borderRadius:8};
const rowStyle={display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8};
const cell={height:68,display:"grid",placeItems:"center",borderRadius:6,fontWeight:800,fontSize:22,color:"#333",background:"#cdc1b4"};
const btnSmall={padding:"8px 10px",borderRadius:10,border:"1px solid #ccc",background:"transparent"};
const colors=(v)=>{
  const map={0:"#cdc1b4",2:"#eee4da",4:"#ede0c8",8:"#f2b179",16:"#f59563",32:"#f67c5f",64:"#f65e3b",128:"#edcf72",256:"#edcc61",512:"#edc850",1024:"#edc53f",2048:"#edc22e"};
  return map[v]||"#3c3a32";
};