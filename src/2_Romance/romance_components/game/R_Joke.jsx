// R_Joke.jsx
import React from "react";
import "../../../styles/romance/royal.css";
import R_Frame from "../common/R_Frame";
import Joke from "../../../1_Alien/alien_components/game/Joke.jsx";

export default function R_Joke(){
  return (
    <main className="r-shell">
      <header className="r-header">
        <h1 className="r-title">궁중 단어유희</h1>
        <p className="r-sub">웃음의 신에게 사랑 받는 자, 생존하리</p>
      </header>
      <R_Frame title="아재개그 랭킹전" badge="Quiz">
        <Joke />
      </R_Frame>
    </main>
  );
}