// src/pages/Festival.jsx
import React, { useMemo, useState } from "react";
import Firework from "../alien_components/common/Firework";
import { boothsFood, events, stage } from "../../data/festival";
import { FaUtensils, FaGift, FaMicrophone, FaClock } from "react-icons/fa";
import "../../styles/alien/Festival.css";

// HH:MM → 정렬용 숫자
function parseTime(t) {
  if (!t) return Number.POSITIVE_INFINITY;
  const m = String(t).match(/(\d{1,2})\s*:\s*(\d{2})/);
  if (!m) return Number.POSITIVE_INFINITY;
  return Number(m[1]) * 60 + Number(m[2]);
}

export default function Festival() {
  const [active, setActive] = useState(null); // 'booths' | 'events' | 'stage' | 'timeline' | null

  // 타임라인 = 이벤트+무대 합쳐 시간순
  const timeline = useMemo(() => {
    const tag = (arr, type) => arr.map(x => ({ ...x, __type: type }));
    return [...tag(events, "event"), ...tag(stage, "stage")].sort(
      (a, b) => parseTime(a.time) - parseTime(b.time)
    );
  }, []);

  const cards = [
    { key: "booths",   title: "부스 + 푸드 트럭", desc: "맛집/체험/굿즈",  count: boothsFood.length, accent: "#00e0ff", icon: <FaUtensils /> },
    { key: "events",   title: "이벤트",          desc: "미션·경품·참여형", count: events.length,     accent: "#ff7adf", icon: <FaGift /> },
    { key: "stage",    title: "무대 정보",       desc: "라인업·공연·멘트", count: stage.length,      accent: "#8fff9c", icon: <FaMicrophone /> },
    { key: "timeline", title: "타임라인",        desc: "시간순으로 한눈에", count: timeline.length,  accent: "#ffd36b", icon: <FaClock /> },
  ];

  const detail = useMemo(() => {
    switch (active) {
      case "booths":   return { title: "부스 + 푸드 트럭", icon: <FaUtensils />,   list: boothsFood };
      case "events":   return { title: "이벤트",           icon: <FaGift />,       list: events };
      case "stage":    return { title: "무대 정보",        icon: <FaMicrophone />, list: stage };
      case "timeline": return { title: "타임라인",         icon: <FaClock />,      list: timeline };
      default:         return { title: "", icon: null, list: [] };
    }
  }, [active, timeline]);

  return (
    <div className="festival-shell">
      {/* ✅ 항상 켜져 있는 배경 폭죽 (렌더 트리거 없음) */}
      <div className="fx-bg" aria-hidden>
        <Firework
          rate={2.0}
          sparks={80}
          maxConcurrent={5}
          gravity={520}
          friction={0.985}
          colors={["#8ef9ff", "#9fffcb", "#ffd6e7", "#d1b3ff", "#f7ff8e"]}
          opacity={0.9}
        />
      </div>

      {/* 실제 콘텐츠 */}
      <div className="festival-page">
        <div className="hero">
          <h2 className="page-title">축제 정보</h2>
          <p className="small">카드를 탭하면 상세가 아래에 표시됩니다.</p>
        </div>

        <div className="fest-grid-4">
          {cards.map(c => (
            <button
              key={c.key}
              type="button"
              className={`fest-card ${active === c.key ? "is-active" : ""}`}
              onClick={() => setActive(a => (a === c.key ? null : c.key))}
              aria-pressed={active === c.key}
            >
              <div className="fest-card__head" style={{ "--accent": c.accent }}>
                <div className="dot" />
                <div className="title">
                  <span className="icon">{c.icon}</span>
                  {c.title}
                </div>
              </div>
              <div className="desc">{c.desc}</div>
              <div className="count">{c.count}개</div>
            </button>
          ))}
        </div>

        <div className="fest-detail">
          {active ? (
            <div className="fest-detail__inner">
              <div className="detail-head">
                <h3 className="section-title detail-title">
                  <span className="icon">{detail.icon}</span>
                  {detail.title}
                </h3>
                <button className="btn" onClick={() => setActive(null)}>닫기</button>
              </div>

              {!detail.list?.length ? (
                <div className="card empty">표시할 항목이 없습니다.</div>
              ) : (
                <ul className="detail-list">
                  {detail.list.map((f, i) => (
                    <li key={i} className="card detail-item">
                      <div className="space-between">
                        <h4 className="neon-title">{f.title}</h4>
                        {f.time && <span className="badge">{f.time}</span>}
                      </div>
                      {f.desc && <p className="desc-txt">{f.desc}</p>}
                      <div className="meta-row">
                        {f.place && <span className="small">📍 {f.place}</span>}
                        {f.__type && (
                          <span className={`pill ${f.__type === "event" ? "pink" : "green"}`}>
                            {f.__type === "event" ? "이벤트" : "무대"}
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <div className="card empty hint">카드를 선택하면 상세가 여기에 나타납니다.</div>
          )}
        </div>
      </div>
    </div>
  );
}