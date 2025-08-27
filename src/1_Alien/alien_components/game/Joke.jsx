import React, { useState } from "react";

const JOKES = [
  { q: "세상에서 가장 비싼 우유는?", options:["소우유","금우유","VIP우유","이유식"], c: 1, exp:"금(金) + 우유… ㅋㅋ" },
  { q: "피카츄가 싫어하는 시간은?", options:["치즈타임","전기세 나오는 날","피곤한 시간","피크타임"], c: 3, exp:"피크타임 ↔ 피카츄… (억지 인정)" },
  { q: "바다가 화나면?", options:["성난 파도","핵파도","Sea Off","심해짐"], c: 2, exp:"바다(C)를 끄면(C off) … (후다닥)" },
];

export default function Joke(){
  const [i,setI]=useState(0);
  const [sel,setSel]=useState(null);
  const [score,setScore]=useState(0);
  const cur=JOKES[i];

  const pick=(idx)=>{
    setSel(idx);
    if(idx===cur.c) setScore(s=>s+1);
    setTimeout(()=>{ setSel(null); setI(n=>n+1); }, 700);
  };

  if(i>=JOKES.length){
    return (
      <section style={box}>
        <h2>아재개그 결과</h2>
        <p>웃음 내성 점수: {score}/{JOKES.length}</p>
        <button onClick={()=>{setI(0);setScore(0);}} style={btn}>다시하기</button>
      </section>
    );
  }

  return (
    <section style={box}>
      <h2 style={{marginTop:0}}>아재개그 맞히기</h2>
      <p>{cur.q}</p>
      <div style={{display:"grid",gap:8}}>
        {cur.options.map((t,idx)=>(
          <button
            key={idx}
            onClick={()=>pick(idx)}
            style={{
              ...opt,
              borderColor: sel==null ? "#ddd" : (idx===cur.c ? "#00c853" : idx===sel ? "#ff5252" : "#ddd"),
              background: sel==null ? "#fff" : (idx===cur.c ? "rgba(0,200,83,.12)" : idx===sel ? "rgba(255,82,82,.12)" : "#fff")
            }}
          >
            {t}
          </button>
        ))}
      </div>
      {sel!=null && <div style={{marginTop:8,fontSize:13,opacity:.8}}>풀이: {cur.exp}</div>}
      <div style={{marginTop:8}}>문제 {i+1} / {JOKES.length}</div>
    </section>
  );
}

const box={maxWidth:520,margin:"0 auto",padding:16,background:"rgba(255,255,255,.06)",border:"1px solid rgba(255,255,255,.15)",borderRadius:12};
const opt={padding:"10px 12px",borderRadius:10,border:"1px solid #ddd",textAlign:"left",background:"#fff",cursor:"pointer"};
const btn={padding:"8px 12px",borderRadius:10,border:"1px solid #ccc",background:"transparent"};