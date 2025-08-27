import React, { useMemo, useState } from "react";

export default function Crocodile(){
  const TEETH = 12;
  const trap = useMemo(()=> Math.floor(Math.random()*TEETH), []); // 게임 시작 시 고정
  const [down,setDown]=useState(false);
  const [clicked,setClicked]=useState(Array(TEETH).fill(false));

  const press = (i)=>{
    if(down || clicked[i]) return;
    const next = [...clicked]; next[i]=true; setClicked(next);
    if(i===trap) setDown(true);
  };
  const reset = ()=>{
    window.location.reload(); // 간단 리셋(상태 초기화)
  };

  return (
    <section style={wrap}>
      <h2 style={{marginTop:0}}>악어 게임</h2>
      <div style={{...gator, transform: down ? "translateY(8px) rotateX(25deg)" : "none"}}>
        <div style={jawTop(down)} />
        <div style={teethWrap}>
          {clicked.map((v,i)=>(
            <button key={i} onClick={()=>press(i)} style={{...tooth, opacity: v?0.4:1}}/>
          ))}
        </div>
        <div style={jawBottom} />
      </div>
      <div style={{marginTop:10}}>
        {down ? "아야! 물렸다 😱" : "아무 이빨이나 눌러봐!"}
      </div>
      <button onClick={reset} style={btn}>다시하기</button>
    </section>
  );
}

const wrap={maxWidth:420,margin:"0 auto",padding:16,background:"rgba(255,255,255,.06)",border:"1px solid rgba(255,255,255,.15)",borderRadius:12};
const gator={position:"relative",height:160,background:"#2fbf71",borderRadius:16,boxShadow:"inset 0 -8px 0 rgba(0,0,0,.15)",overflow:"hidden",transition:"transform .25s ease"};
const jawTop=(down)=>({position:"absolute",left:0,right:0,top:0,height:60,background:"#36cc7b",borderBottomLeftRadius:20,borderBottomRightRadius:20,transformOrigin:"top",transform: down ? "rotateX(60deg)" : "none",transition:"transform .25s ease"});
const jawBottom={position:"absolute",left:0,right:0,bottom:0,height:54,background:"#27a35b",borderTopLeftRadius:20,borderTopRightRadius:20};
const teethWrap={position:"absolute",left:16,right:16,top:54,display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:8};
const tooth={height:34,background:"#fff",border:"0",borderRadius:"0 0 6px 6px",boxShadow:"0 2px 0 #ccc",cursor:"pointer"};
const btn={marginTop:10,padding:"8px 12px",borderRadius:10,border:"1px solid #ccc",background:"transparent"};