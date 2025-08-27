// R_Quiz.jsx
import React from "react";
import "../../../styles/romance/royal.css";
import R_Frame from "../common/R_Frame";
import Quiz from "../../../1_Alien/alien_components/game/Quiz.jsx";

export default function R_Quiz(){
  return (
    <main className="r-shell">
      <header className="r-header">
        <h1 className="r-title">학당 시문고사</h1>
        <p className="r-sub">중부 상식왕을 노려보세요</p>
      </header>
      <R_Frame title="학교/학과 퀴즈" badge="Exam">
        <Quiz />
      </R_Frame>
    </main>
  );
}