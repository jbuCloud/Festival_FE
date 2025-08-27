// src/components_Neon/neon/NeonGames.jsx
import React, { useState } from "react";
import { useNavigate} from "react-router-dom";
import { FaRocket, FaMeteor } from "react-icons/fa";
import { GiUfo, GiPlanetCore } from "react-icons/gi";
import { BsStars } from "react-icons/bs";
import { SiAtari } from "react-icons/si";
import "../../../styles/alien/NeonSideMenu.css";

const items = [
  {
    key: "tts",
    title: "노래 TTS",
    sub: "가사 넣고 AI 무대",
    desc:
      "가사를 입력하면 TTS가 노랫말을 읽고, 템포/에코 이펙트와 함께 무대 조명이 반응합니다. 소리 On/Off 가능.",
    icon: <FaRocket size={18} color="#00ff9c" />,
    path: "/game/tts",
    tips: ["가사 1~3줄씩 입력", "무대 테마 선택", "볼륨/에코 토글"],
  },
  {
    key: "crocodile",
    title: "악어게임",
    sub: "랜덤 이빨 도전",
    desc:
      "순서대로 버튼을 누르며 함정 이빨을 피해보세요. 걸리면 악어가 쾅! 마지막까지 생존하면 승리.",
    icon: <GiUfo size={18} color="#8a2be2" />,
    path: "/game/crocodile",
    tips: ["라운드별 난이도↑", "진동/이펙트 On"],
  },
  {
    key: "joke",
    title: "아재개그 랭킹전",
    sub: "살아남는 자가 랭킹",
    desc:
      "아재개그 객관식 퀴즈! 제한시간 내 정답을 맞추면 연속 콤보로 점수 보너스. 틀리면 탈락!",
    icon: <FaMeteor size={18} color="#ff3cac" />,
    path: "/game/joke",
    tips: ["콤보 보너스", "일일 랭킹 반영"],
  },
  {
    key: "2048",
    title: "2048 게임",
    sub: "우주 보석 2048",
    desc:
      "동일한 보석을 합쳐 더 큰 숫자로! 스와이프로 조작하는 클래식 퍼즐의 우주 테마 버전.",
    icon: <SiAtari size={18} color="#ffde59" />,
    path: "/game/2048",
    tips: ["스와이프 조작", "되돌리기 1회"],
  },
  {
    key: "balance",
    title: "밸런스 게임",
    sub: "오늘의 밸런스 투표",
    desc:
      "두 선택지 중 하나를 고르는 실시간 투표. 결과 비율과 댓글로 토론해요.",
    icon: <GiPlanetCore size={18} color="#00c3ff" />,
    path: "/game/balance",
    tips: ["실시간 비율", "익명 닉네임"],
  },
  {
    key: "quiz",
    title: "학교/학과 퀴즈",
    sub: "중부 상식왕?",
    desc:
      "중부대·학과 관련 퀴즈를 풀고 상식왕에 도전! 난이도에 따라 포인트 차등 지급.",
    icon: <BsStars size={18} color="#fff176" />,
    path: "/game/quiz",
    tips: ["주제 태그 선택", "시간제 모드"],
  },
];

export default function NeonGames() {
  const [active, setActive] = useState(items[0].key);
  const navigate = useNavigate();
  const current = items.find((i) => i.key === active) || items[0];

  return (
    <section className="side-wrap">
      {/* 공통 헤더 */}
      <header className="page-hero">
        <h2 className="page-title">게임</h2>
        <p className="page-sub">6가지 미니게임 중 선택해서 바로 시작하세요.</p>
      </header>


      <div className="side-layout">
        {/* 왼쪽 세로 메뉴 */}
        <nav className="side-rail" aria-label="게임 목록">
          {items.map((it) => (
            <button
              key={it.key}
              className={`rail-item ${active === it.key ? "is-active" : ""}`}
              onClick={() => setActive(it.key)}
              aria-current={active === it.key ? "true" : "false"}
            >
              <span className="dot" />
              <div className="label">
                <div className="label-title">{it.title}</div>
                <div className="label-sub">{it.sub}</div>
              </div>
              <div className="right-icon">{it.icon}</div>
            </button>
          ))}
        </nav>

        {/* 오른쪽 상세 카드 */}
        <article className="side-card">
          <header className="card-head">
            <div className="card-title">
              {current.icon}
              <span>{current.title}</span>
            </div>
            <div className="card-sub">{current.sub}</div>
          </header>

          <p className="card-desc">{current.desc}</p>

          {current.tips?.length ? (
            <ul className="card-tips">
              {current.tips.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          ) : null}

          <div className="card-actions">
            <button
              className="neon-btn neon-btn--primary"
              onClick={() => navigate(current.path)}
            >
              START
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}