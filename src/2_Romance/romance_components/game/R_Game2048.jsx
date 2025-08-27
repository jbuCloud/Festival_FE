// R_Game2048.jsx
import React from "react";
import "../../../styles/romance/royal.css";
import R_Frame from "../common/R_Frame";
import Game2048 from "../../../1_Alien/alien_components/game/Game2048.jsx";

export default function R_Game2048(){
  return (
    <main className="r-shell">
      <header className="r-header">
        <h1 className="r-title">보석 합연(合筵)</h1>
        <p className="r-sub">보석을 합쳐 더 큰 숫자를 만드세요</p>
      </header>
      <R_Frame title="2048" badge="Gem">
        <Game2048 />
      </R_Frame>
    </main>
  );
}