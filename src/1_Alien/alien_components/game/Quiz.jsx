import React, { useState } from "react";

const QUIZ = [
  { q: "중부대 캠퍼스가 위치한 도시는?", a: ["금산군","대전시","수원시","춘천시"], c: 0 },
  { q: "컴퓨터공학과에서 주로 다루는 과목은?", a: ["회로이론","자료구조","해부학","행정법"], c: 1 },
  { q: "축제 기간 중\na동에서 열리는 전시는?", a: ["사진전","로봇전","요리대회","연극제"], c: 0 },
];

export default function Quiz(){
  const [i,setI]=useState(0);
  const [score,setScore]=useState(0);
  const [sel,setSel]=useState(null);
  const cur=QUIZ[i];

  const choose=(idx)=>{
    setSel(idx);
    const ok = idx===cur.c;
    if(ok) setScore(s=>s+1);
    setTimeout(()=>{ setSel(null); setI(n=>n+1); }, 500);
  };

  if(i>=QUIZ.length){
    return (
      <section style={box}>
        <h2>퀴즈 종료!</h2>
        <p>점수: {score} / {QUIZ.length}</p>
        <button onClick={()=>{setI(0);setScore(0);}} style={btn}>다시하기</button>
      </section>
    );
  }

  return (
    <section style={box}>
      <h2 style={{marginTop:0}}>학교/학과 퀴즈</h2>
      <p style={{whiteSpace:"pre-line"}}>{cur.q}</p>
      <div style={{display:"grid",gap:8}}>
        {cur.a.map((t,idx)=>(
          <button
            key={idx}
            onClick={()=>choose(idx)}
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
      <div style={{marginTop:8}}>문제 {i+1} / {QUIZ.length}</div>
    </section>
  );
}

const box={maxWidth:520,margin:"0 auto",padding:16,background:"rgba(255,255,255,.06)",border:"1px solid rgba(255,255,255,.15)",borderRadius:12};
const opt={padding:"10px 12px",borderRadius:10,border:"1px solid #ddd",textAlign:"left",background:"#fff",cursor:"pointer"};
const btn={padding:"8px 12px",borderRadius:10,border:"1px solid #ccc",background:"transparent"};