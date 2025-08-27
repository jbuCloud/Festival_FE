// R_Crocodile.jsx
import React from "react";
import "../../../styles/romance/royal.css";
import R_Frame from "../common/R_Frame";
import Crocodile from "../../../1_Alien/alien_components/game/Crocodile.jsx";

export default function R_Crocodile(){
  return (
    <main className="r-shell">
      <header className="r-header">
        <h1 className="r-title">운수의 송곳니</h1>
        <p className="r-sub">한 번의 실수로 성문이 닫힐 수도…</p>
      </header>
      <R_Frame title="악어게임" badge="Risk">
        <Crocodile />
      </R_Frame>
    </main>
  );
}