import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import NeonHero from "../alien_components/neon/NeonHero";
import StarsCanvas from "../alien_components/neon/StarsCanvas";
import TypeIntro from "../alien_components/neon/TypeIntro";

export default function NeonLanding(){
  const [dark, setDark] = useState(0);      // 0~1 : 어둠 오버레이
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight || 1;
      const y = window.scrollY || 0;
      const t = Math.min(1, Math.max(0, y / vh));
      setDark(t);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const overlayOpacity = 0.05 + dark * 0.85;

  return (
    <main style={{ minHeight: "200dvh", position: "relative" }}>
      {/* 고정 우주 배경 */}
      <StarsCanvas />

      {/* 스크롤할수록 어두워짐 */}
      <div
        aria-hidden
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 1,
          background: `
            radial-gradient(1200px 800px at 50% 15%, rgba(0,0,0,0.0), rgba(0,0,0,0.55) 60%),
            linear-gradient(180deg, rgba(0,0,0,0.10), rgba(0,0,0,1))
          `,
          opacity: overlayOpacity,
          transition: "opacity 120ms linear",
        }}
      />

      {/* 콘텐츠 */}
      <div style={{ position: "relative", zIndex: 2 }}>
        {/* 인트로(타자기) */}
        <section id="intro" style={{ height: "100dvh", position: "relative" }}>
          <TypeIntro
            lines={[
              "👽 긴급 통신!",
              "중부대 캠퍼스에 외계 생명체 착륙.",
              "2025년 9월 20일 —",
              "금지된 만남이 시작된다."
            ]}
            typeSpeed={38}
            linePause={600}
            startDelay={200}
          />
        </section>

        {/* 히어로: START 누르면 메뉴 페이지로 이동 */}
        <NeonHero onStart={() => navigate("/menu")} />
      </div>
    </main>
  );
}