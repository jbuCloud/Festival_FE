// src/2_Romance/romance_pages/R_Games.jsx
import React from "react";
import { Link } from "react-router-dom";
import "../../styles/romance/R_Games.css";

export default function R_Games() {
  const games = [
    { key: "tts",       title: "서정 낭송 (TTS)",  sub: "가사/대사 낭송",     to: "/r/game/tts" },
    { key: "crocodile", title: "장미의 함정",       sub: "랜덤 트랩 미니게임", to: "/r/game/crocodile" },
    { key: "joke",      title: "아재 개그 서바이벌", sub: "웃지 않으면 승리",   to: "/r/game/joke" },
    { key: "quiz",      title: "학과 퀴즈",         sub: "상식 테스트",       to: "/r/game/quiz" },
    { key: "balance",   title: "밸런스 선택",       sub: "오늘의 선택",        to: "/r/game/balance" },
    { key: "2048",      title: "보석 2048",         sub: "클래식 퍼즐",       to: "/r/game/2048" },
  ];

  return (
    <main className="rg-wrap">
      <header className="rg-hero">
        <h1 className="rg-title">미니게임 전각</h1>
        <p className="rg-sub">원하는 놀이를 고르세요.</p>
      </header>

      <section className="rg-grid">
        {games.map(g => (
          <Link key={g.key} to={g.to} className="rg-card">
            <div className="rg-card__head">
              <span className="rg-dot" />
              <span className="rg-card__title">{g.title}</span>
            </div>
            <div className="rg-card__sub">{g.sub}</div>
            <span className="rg-chip">Enter</span>
          </Link>
        ))}
      </section>
    </main>
  );
}