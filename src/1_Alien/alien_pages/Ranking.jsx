// src/pages/Ranking.jsx
import React, { useMemo, useState } from "react";
import { getRanking } from "../../utils/storage";
import DeptScoreChart from "../alien_components/common/DeptScoreChart";
import "../../styles/alien/Ranking.css";

const GAME_TABS = [
  { key: "tts",     title: "TTS" },
  { key: "dadjoke", title: "아재개그" },
  { key: "2048",    title: "2048" },
  { key: "balance", title: "밸런스" },
  { key: "quiz",    title: "학교·학과 퀴즈" },
  { key: "croc",    title: "악어이빨" },
];

export default function Ranking() {
  const [active, setActive] = useState(GAME_TABS[0].key);

  return (
    <section className="ranking-wrap">
      {/* 헤더 */}
      <header className="rank-hero">
        <h2 className="page-title">랭킹</h2>
        <p className="rank-sub">게임별 상위 100개 저장 · 탭에서 게임 선택</p>
      </header>

      {/* 탭 */}
      <div className="rank-tabs" role="tablist" aria-label="게임 선택">
        {GAME_TABS.map((g) => (
          <button
            key={g.key}
            type="button"
            role="tab"
            aria-selected={active === g.key}
            className={`rank-tab ${active === g.key ? "is-active" : ""}`}
            onClick={() => setActive(g.key)}
          >
            {g.title}
          </button>
        ))}
        <button
          type="button"
          role="tab"
          aria-selected={active === "all"}
          className={`rank-tab ${active === "all" ? "is-active" : ""}`}
          onClick={() => setActive("all")}
          title="모든 게임 합산 보기"
        >
          전체 합산
        </button>
      </div>

      <GameBoards gameKey={active} />
    </section>
  );
}

function GameBoards({ gameKey }) {
  // 리스트: 선택 탭 기준 / all 은 합산
  const list = useMemo(() => {
    const keys = ["tts", "dadjoke", "2048", "balance", "quiz", "croc"];
    if (gameKey === "all") {
      return keys.flatMap((k) => getRanking(k) || []);
    }
    return getRanking(gameKey) || [];
  }, [gameKey]);

  // Top 10 개인
  const top10 = useMemo(() => {
    return [...list]
      .sort((a, b) => Number(b?.score || 0) - Number(a?.score || 0))
      .slice(0, 10);
  }, [list]);

  // 학과별 누적 Top 5
  const deptTop5 = useMemo(() => {
    const agg = new Map();
    for (const r of list) {
      const dept = (r.dept || r.major || "미상").trim() || "미상";
      agg.set(dept, (agg.get(dept) || 0) + Number(r.score || 0));
    }
    return Array.from(agg.entries())
      .map(([dept, total]) => ({ dept, total }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 5);
  }, [list]);

  return (
    <div className="rank-grid">
      {/* 개인 순위 */}
      <section className="rank-card">
        <h3 className="rank-card__title">개인 순위 (Top 10)</h3>

        {!top10.length ? (
          <Empty text="아직 기록 없음" />
        ) : (
          <ol className="rank-list">
            {top10.map((r, i) => (
              <li key={`${r.nickname ?? "anon"}-${i}`} className="rank-item">
                <span className={`rank-no ${i < 3 ? "is-top" : ""}`}>{i + 1}</span>
                <span className="rank-name">{r.nickname ?? "익명"}</span>
                <span className="rank-score">{r.score}</span>
              </li>
            ))}
          </ol>
        )}
      </section>

      {/* 학과별 누적 + 차트 */}
      <section className="rank-card">
        <h3 className="rank-card__title">학과별 누적 점수 (Top 5)</h3>

        {!deptTop5.length ? (
          <Empty text="아직 기록 없음" />
        ) : (
          <ol className="rank-list">
            {deptTop5.map((d, i) => (
              <li key={d.dept} className="rank-item">
                <span className={`rank-no ${i < 3 ? "is-top" : ""}`}>{i + 1}</span>
                <span className="rank-name">{d.dept}</span>
                <span className="rank-score">{d.total}</span>
              </li>
            ))}
          </ol>
        )}

        <div className="rank-chart">
          {/* DeptScoreChart 는 외부 컴포넌트 (default export) */}
          <DeptScoreChart gameKey={gameKey} limit={8} />
        </div>
      </section>
    </div>
  );
}

function Empty({ text = "데이터가 없습니다." }) {
  return (
    <div className="rank-empty" role="note">
      {text}
    </div>
  );
}