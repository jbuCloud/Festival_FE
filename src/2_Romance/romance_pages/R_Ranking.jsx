import React from "react";
import "../../styles/romance/royal.css";
import R_Frame from "../romance_components/common/R_Frame";
import Ranking from "../../1_Alien/alien_pages/Ranking.jsx";

export default function R_Ranking(){
  return (
    <main className="r-shell">
      <header className="r-header">
        <h1 className="r-title">명예의 전당</h1>
        <p className="r-sub">게임별 개인/학과 랭킹</p>
      </header>
      <R_Frame title="랭킹" badge="Leaderboard">
        <Ranking />
      </R_Frame>
    </main>
  );
}