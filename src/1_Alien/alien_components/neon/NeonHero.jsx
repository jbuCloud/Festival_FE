// src/1_Alien/alien_components/neon/NeonHero.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "../../../styles/alien/NeonHero.css";

export default function NeonHero({ onStart }) {
  const navigate = useNavigate();

  return (
    <section className="neon-hero">
      <span className="neon-hero__badge">
        <span>👽</span> 중부대 외계인 긴급 착륙!
      </span>

      <h1 className="neon-hero__title">
        “중부대에서 <br />만남을 추구하면 <br />안 되는 걸까..?”
      </h1>

      <p className="neon-hero__subtitle">우주 네온 페스티벌에 접속하세요.</p>

      <div className="neon-hero__actions">
        <button className="neon-btn neon-btn--primary" onClick={onStart}>
          START
        </button>
      </div>

      {/* 이 둘을 누르면 /rp 페이지로 이동 */}
      <div
        className="neon-hero__alien"
        aria-hidden
        onClick={() => navigate("/rp")}
      />
      <div
        className="neon-hero__ufo"
        aria-hidden
        onClick={() => navigate("/rp")}
      />
    </section>
  );
}