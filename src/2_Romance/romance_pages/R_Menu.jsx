import React from "react";
import { Link } from "react-router-dom";
import "../../styles/romance/royal.css";

export default function R_Menu(){
  const items = [
    { title: "게임",     desc: "6가지 미니게임",   to: "/r/games" },
    { title: "게시판",   desc: "후기 / 자유 / 질문", to: "/r/board" },
    { title: "축제정보", desc: "라인업 / 지도",     to: "/r/festival" },
    { title: "랭킹",     desc: "행사 점수판",       to: "/r/ranking" },
  ];
  return (
    <main className="r-shell">
      <header className="r-header">
        <h1 className="r-title">무도회의 문이 열립니다</h1>
        <p className="r-sub">원하는 장으로 나아가세요.</p>
      </header>

      <section className="r-menu">
        <div className="r-menu__grid">
          {items.map((it,i)=>(
            <Link key={i} to={it.to} className="r-menu__card">
              <div className="r-menu__title">{it.title}</div>
              <div className="r-menu__desc">{it.desc}</div>
              <span className="r-menu__chip">Enter</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}