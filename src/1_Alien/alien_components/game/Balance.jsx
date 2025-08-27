import React, { useMemo, useState } from "react";

const QUESTIONS = [
  { a: "강의 9시 시작", b: "강의 11시 시작" },
  { a: "축제 줄서기 10분", b: "줄 안서고 무대 멀리" },
  { a: "과제 1개, 난이도 상", b: "과제 3개, 난이도 하" },
];

export default function Balance(){
  const [i,setI]=useState(0);
  const [votes,setVotes]=useState(()=> QUESTIONS.map(()=>({a:0,b:0})));
  const cur=QUESTIONS[i];

  const total = useMemo(()=> votes[i].a + votes[i].b, [votes,i]);
  const pct = (k)=> total===0 ? 0 : Math.round((votes[i][k]/total)*100);

  const choose=(k)=>{
    const next=votes.map(v=>({...v}));
    next[i][k]+=1;
    setVotes(next);
    setTimeout(()=> setI(n=> (n+1)%QUESTIONS.length ), 600);
  };

  return (
    <section style={box}>
      <h2 style={{marginTop:0}}>밸런스 게임</h2>
      <div style={{display:"grid",gap:10}}>
        <button onClick={()=>choose("a")} style={{...pick, borderColor:"#7dd3fc"}}>
          {cur.a}
          <div style={barWrap}>
            <div style={{...bar, width:`${pct("a")}%`, background:"#7dd3fc"}}/>
            <span style={pctTxt}>{pct("a")}%</span>
          </div>
        </button>
        <button onClick={()=>choose("b")} style={{...pick, borderColor:"#f0abfc"}}>
          {cur.b}
          <div style={barWrap}>
            <div style={{...bar, width:`${pct("b")}%`, background:"#f0abfc"}}/>
            <span style={pctTxt}>{pct("b")}%</span>
          </div>
        </button>
      </div>
      <div style={{marginTop:8,fontSize:12,opacity:.8}}>총 투표: {total} 표</div>
    </section>
  );
}

const box={maxWidth:520,margin:"0 auto",padding:16,background:"rgba(255,255,255,.06)",border:"1px solid rgba(255,255,255,.15)",borderRadius:12};
const pick={padding:"12px 14px",borderRadius:12,border:"2px solid",textAlign:"left",background:"#fff",cursor:"pointer"};
const barWrap={position:"relative",height:10,background:"#eee",borderRadius:8,overflow:"hidden",marginTop:8};
const bar={position:"absolute",left:0,top:0,bottom:0};
const pctTxt={position:"relative",fontSize:12,marginLeft:8};