import { useEffect, useRef } from 'react';

/**
 * Firework - 투명 캔버스 폭죽 배경 (배경 위에 그대로 겹쳐 보임)
 * 기존과 동일한 props: rate, colors, gravity, friction, sparks, opacity, maxConcurrent
 */
export default function Firework({
  rate = 2.4,
  colors = ['#8ef9ff', '#9fffcb', '#ffd6e7', '#d1b3ff', '#f7ff8e'],
  gravity = 520,
  friction = 0.985,
  sparks = 90,
  opacity = 1,
  maxConcurrent = 6,
}) {
  const ref = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d', { alpha: true }); // ✅ 투명 캔버스
    const dpr = Math.max(1, window.devicePixelRatio || 1);

    function resize() {
      canvas.width  = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = '100vw';
      canvas.style.height = '100vh';
      ctx.setTransform(1,0,0,1,0,0);
      ctx.scale(dpr, dpr);
    }
    resize();
    window.addEventListener('resize', resize);

    const prefersReduce = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

    // ===== 엔진 =====
    const fireworks = [];
    let nextLaunch = now() + expo(rate);
    function now(){ return performance.now()/1000; }
    function expo(mean){ return -Math.log(1 - Math.random()) * mean; }

    function launch() {
      if (fireworks.length >= maxConcurrent) return;
      const x = 60 + Math.random() * (window.innerWidth - 120);
      const y = window.innerHeight + 8;
      const peakY = window.innerHeight * (0.35 + Math.random() * 0.45);
      fireworks.push({
        phase: 'ascend',
        x, y,
        vx: (Math.random() - 0.5) * 70,
        vy: -(600 + Math.random() * 320),
        peakY,
        color: colors[(Math.random()*colors.length)|0],
        sparks: [],
      });
    }

    function explode(fw) {
      const angleStep = (Math.PI * 2) / sparks;
      const base = Math.random() * Math.PI * 2;
      const speedBase = 120 + Math.random() * 260;
      for (let i=0;i<sparks;i++){
        const ang = base + i*angleStep + (Math.random()-0.5)*0.15;
        const spd = speedBase * (0.8 + Math.random()*0.5);
        fw.sparks.push({
          x: fw.x, y: fw.y,
          vx: Math.cos(ang)*spd,
          vy: Math.sin(ang)*spd,
          life: 0.9 + Math.random()*0.7,
          t0: now(),
          size: 1 + Math.random()*2,
          color: fw.color,
          trail: [],
        });
      }
      fw.phase = 'explode';
    }

    let last = now();
    function tick(){
      const t = now();
      const dt = Math.min(0.033, t - last);
      last = t;

      // ✅ 투명 페이드: 이전 프레임만 살짝 지움(배경은 전혀 건드리지 않음)
      ctx.globalCompositeOperation = 'destination-out';
      ctx.globalAlpha = 0.12; // ↑ 크게 = 잔상 빨리 사라짐 / ↓ 작게 = 오래 남김
      ctx.fillStyle = 'rgba(0,0,0,1)';
      ctx.fillRect(0,0,window.innerWidth,window.innerHeight);

      // 파티클은 가산합성으로 반짝이게 그리기
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = opacity;

      // 발사 타이밍
      if (!prefersReduce && t > nextLaunch) {
        launch();
        nextLaunch = t + expo(rate);
      }

      // 업데이트/그리기
      for (let i = fireworks.length-1; i>=0; i--){
        const fw = fireworks[i];
        if (fw.phase === 'ascend'){
          fw.x += fw.vx*dt;
          fw.y += fw.vy*dt;
          fw.vy += gravity*0.35*dt;

          // 로켓 헤드/트레일
          ctx.fillStyle = '#c8fff3';
          ctx.fillRect(fw.x, fw.y, 2, 2);

          if (fw.y <= fw.peakY || fw.vy > -30) explode(fw);
        } else {
          let allDead = true;
          for (let j = fw.sparks.length-1; j>=0; j--){
            const s = fw.sparks[j];
            const age = t - s.t0;
            if (age > s.life){ fw.sparks.splice(j,1); continue; }
            allDead = false;

            s.vx *= friction;
            s.vy = s.vy*friction + gravity*dt;
            s.x += s.vx*dt;
            s.y += s.vy*dt;

            s.trail.push([s.x,s.y]);
            if (s.trail.length > 8) s.trail.shift();

            const fade = 1 - age/s.life;
            ctx.globalAlpha = Math.max(0, Math.min(1, fade)) * opacity;

            // 꼬리
            ctx.lineWidth = 2;
            const grad = ctx.createLinearGradient(s.x, s.y, s.x, s.y+1);
            grad.addColorStop(0, s.color);
            grad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.strokeStyle = grad;

            ctx.beginPath();
            for (let k=0;k<s.trail.length;k++){
              const [tx,ty] = s.trail[k];
              if (k===0) ctx.moveTo(tx,ty); else ctx.lineTo(tx,ty);
            }
            ctx.stroke();

            // 헤드
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size, 0, Math.PI*2);
            ctx.fillStyle = s.color;
            ctx.fill();
          }
          if (allDead) fireworks.splice(i,1);
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    }

    ctx.clearRect(0,0,window.innerWidth,window.innerHeight);
    rafRef.current = requestAnimationFrame(tick);

    return ()=> {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [rate, colors, gravity, friction, sparks, opacity, maxConcurrent]);

  return (
    <canvas
      ref={ref}
      className="fireworks-canvas"
      aria-hidden="true"
    />
  );
}