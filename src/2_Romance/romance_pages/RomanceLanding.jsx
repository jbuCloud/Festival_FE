// src/2_Romance/romance_pages/RomanceLanding.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";   // ✅ 추가
import "../../styles/romance/RomanceLanding.css";

import rpLogo from "../../assets/rp_logo.png";
import rpBg   from "../../assets/rp_bg.jpg";

import rp1 from "../../assets/rp_1.jpg";
import rp2 from "../../assets/rp_2.jpg";
import rp3 from "../../assets/rp_3.jpg";
import rp4 from "../../assets/rp_4.jpg";
import rp5 from "../../assets/rp_5.jpg";
import rp6 from "../../assets/rp_6.jpg";
import rp7 from "../../assets/rp_7.jpg";
import rp8 from "../../assets/rp_8.jpg";
import rp9 from "../../assets/rp_9.jpg";

export default function RomanceLanding() {
  const navigate = useNavigate();   // ✅ 네비게이터 준비

  // 캐릭터 랜덤 선택
  const CHAR_IMAGES = useMemo(
    () => [rp1, rp2, rp3, rp4, rp5, rp6, rp7, rp8, rp9],
    []
  );
  const picked = useMemo(
    () => CHAR_IMAGES[Math.floor(Math.random() * CHAR_IMAGES.length)],
    [CHAR_IMAGES]
  );

  // 로딩 상태
  const [logoLoaded, setLogoLoaded] = useState(false);
  const [charLoaded, setCharLoaded] = useState(false);
  const [mounted, setMounted]       = useState(false);
  const [showStart, setShowStart]   = useState(false);

  useEffect(() => {
    if (logoLoaded && charLoaded) {
      setMounted(true);
      const t = setTimeout(() => setShowStart(true), 600);
      return () => clearTimeout(t);
    }
  }, [logoLoaded, charLoaded]);

  // 반짝이
  const glitters = useMemo(() =>
    Array.from({ length: 36 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 2.5,
      scale: 0.6 + Math.random() * 0.8,
    })), []);

  return (
    <section
      className="rp-landing"
      aria-label="로맨스 판타지 초대장"
      style={{ backgroundImage: `url(${rpBg})` }}
    >
      <div className="rp-vignette" />
      <div className="rp-aurora" />

      <div className="rp-glitters">
        {glitters.map(g => (
          <span
            key={g.id}
            className="rp-glitter"
            style={{
              left: `${g.left}%`,
              top: `${g.top}%`,
              animationDelay: `${g.delay}s`,
              transform: `scale(${g.scale})`,
            }}
          />
        ))}
      </div>

      {/* 로고 */}
      <img
        className={`rp-logo ${mounted ? "is-in" : ""}`}
        src={rpLogo}
        alt="황궁 무도회 초대장"
        draggable="false"
        onLoad={() => setLogoLoaded(true)}
      />

      {/* 캐릭터 */}
      <img
        className={`rp-couple ${mounted ? "is-in" : ""}`}
        src={picked}
        alt="주인공 일러스트"
        draggable="false"
        onLoad={() => setCharLoaded(true)}
      />

      {/* 버튼 → R_Menu로 이동 */}
      {showStart && (
        <button
          className="rp-start"
          onClick={() => navigate("/r/menu")}   // ✅ 이동
        >
          초대장 열기
        </button>
      )}
    </section>
  );
}