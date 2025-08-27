import React, { useEffect, useRef } from "react";

export default function StarsCanvas(){
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d", { alpha: true });

    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

    const DPR = Math.max(window.devicePixelRatio || 1, 1);
    canvas.width = w * DPR; canvas.height = h * DPR;
    canvas.style.width = w + "px"; canvas.style.height = h + "px";
    ctx.scale(DPR, DPR);

    // 별들
    const stars = Array.from({ length: 140 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.2 + 0.3,
      a: Math.random() * Math.PI * 2,
      s: Math.random() * 0.6 + 0.1, // 반짝임 속도
    }));

    // 별똥별 목록
    const meteors = [];

    let rafId;
    const spawnMeteor = () => {
      // 왼쪽 상단/상단 랜덤 스폰 → 오른쪽 하단으로
      const fromTop = Math.random() < 0.6;
      const x = fromTop ? Math.random() * w : -50;
      const y = fromTop ? -20 : Math.random() * (h * 0.3);
      const speed = 4 + Math.random() * 3;     // 속도
      const len = 120 + Math.random() * 120;   // 꼬리 길이
      const ang = (Math.PI / 180) * (fromTop ? (20 + Math.random() * 25) : (30 + Math.random() * 20));
      meteors.push({ x, y, vx: Math.cos(ang) * speed, vy: Math.sin(ang) * speed, len, life: 0, maxLife: 160 });
    };

    let spawnTimer = 0;

    const draw = () => {
      rafId = requestAnimationFrame(draw);

      // 배경 살짝 어둡게 덮어 잔상 유지
      ctx.clearRect(0, 0, w, h);

      // 별: 반짝임
      stars.forEach(s => {
        s.a += s.s * 0.02;
        const tw = 0.6 + Math.sin(s.a) * 0.4; // 0.2 ~ 1.0
        ctx.globalAlpha = 0.5 * tw;
        ctx.fillStyle = "#cfe9ff";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // 별똥별 스폰
      spawnTimer--;
      if (spawnTimer <= 0 && meteors.length < 2) {
        spawnMeteor();
        spawnTimer = 180 + Math.random() * 220; // 다음 스폰 간격
      }

      // 별똥별 렌더
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life++;

        // 꼬리
        const tx = m.x - m.vx * (m.len / 10);
        const ty = m.y - m.vy * (m.len / 10);

        const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
        grad.addColorStop(0, "rgba(255,255,255,0.95)");
        grad.addColorStop(0.2, "rgba(0,255,200,0.8)");
        grad.addColorStop(1, "rgba(138,43,226,0)"); // 보라빛 네온 꼬리

        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.globalAlpha = 0.9;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();

        // 수명 종료/화면 밖
        if (m.life > m.maxLife || m.x > w + 200 || m.y > h + 200) {
          meteors.splice(i, 1);
        }
      }
    };

    draw();

    const onResize = () => {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * DPR; canvas.height = h * DPR;
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.scale(DPR, DPR);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        width: "100%",
        height: "100%",
        backgroundImage: "url('/src/assets/bg.png')", // 우주 배경
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        pointerEvents: "none",
      }}
    />
  );
}