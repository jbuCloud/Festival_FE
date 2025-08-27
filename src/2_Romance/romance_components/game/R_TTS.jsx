// R_TTS.jsx
import React from "react";
import "../../../styles/romance/royal.css";
import R_Frame from "../common/R_Frame";
import TTS from "../../../1_Alien/alien_components/game/TTS.jsx";

export default function R_TTS(){
  return (
    <main className="r-shell">
      <header className="r-header">
        <h1 className="r-title">성가(聲歌) 낭송무대</h1>
        <p className="r-sub">가사를 넣으면 음성+조명이 반응해요</p>
      </header>
      <R_Frame title="노래 TTS" badge="Stage">
        <TTS />
      </R_Frame>
    </main>
  );
}