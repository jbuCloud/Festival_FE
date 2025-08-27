// src/components_Neon/neon/NeonMenu.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FaGamepad, FaCrown } from "react-icons/fa";
import { BsStars } from "react-icons/bs";
import { HiOutlineClipboardList } from "react-icons/hi";
import "../../../styles/alien/NeonMenu.css";

const categories = [
  { title: "게임",     desc: "6가지 미니게임 모음",      icon: <FaGamepad size={22} color="#00ff9c" />,  path: "/menu/games" },
  { title: "게시판",   desc: "후기/자유/분실물",          icon: <HiOutlineClipboardList size={22} color="#8a2be2" />, path: "/board" },
  { title: "축제정보", desc: "라인업/지도/타임테이블",    icon: <BsStars size={22} color="#fff176" />, path: "/festival" }, // ✅ 소문자
  { title: "게임 랭킹", desc: "행성별 점수판",            icon: <FaCrown size={22} color="#ff6ec7" />,  path: "/ranking" },
];

export default function NeonMenu() {
  return (
    <section className="side-wrap">
      {/* 헤더 */}
      <header className="page-hero">
        <h2 className="page-title">메뉴</h2>
        <p className="page-sub">4가지 메뉴 중 하나를 고르고 즐겁게 축제를 즐기시오. 👽</p>
      </header>

      {/* 카드 그리드 */}
      <section className="neon-menu">
        <div className="neon-grid">
          {categories.map((it, idx) => (
            <Link
              key={idx}
              to={it.path}
              className="neon-card"
              aria-label={`${it.title} 바로가기`}
            >
              <div className="neon-card__title">{it.title}</div>
              <div className="neon-card__desc">{it.desc}</div>
              <div className="neon-card__icon">{it.icon}</div>
            </Link>
          ))}
        </div>
      </section>
    </section>
  );
}