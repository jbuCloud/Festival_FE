import React, { useEffect, useRef, useState } from "react";
import '../../../styles/alien/TypeIntro.css';

/**
 * 타자기 인트로
 * - lines: 출력할 문장 배열
 * - typeSpeed: 글자당 ms
 * - linePause: 한 줄 끝나고 다음 줄로 넘어가기 전 대기 ms
 * - onDone: 모두 출력 후 콜백(옵션)
 */
export default function TypeIntro({
  lines = [
    "👽 긴급 통신!",
    "중부대 캠퍼스에 외계 생명체 착륙.",
    "2025년 9월 20일 —",
    "금지된 만남이 시작된다."
  ],
  typeSpeed = 38,
  linePause = 600,
  startDelay = 200,
  onDone,
}) {
  const [typed, setTyped] = useState(lines.map(() => "")); // 각 줄의 진행 상태
  const [iLine, setILine] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    let mounted = true;

    const typeNext = (li, ci) => {
      if (!mounted) return;
      // 모든 라인 완료
      if (li >= lines.length) {
        setIsDone(true);
        onDone?.();
        return;
      }
      const full = lines[li];
      // 해당 줄 타이핑 진행
      if (ci <= full.length) {
        setTyped(prev => {
          const c = [...prev];
          c[li] = full.slice(0, ci);
          return c;
        });
        timerRef.current = setTimeout(() => typeNext(li, ci + 1), typeSpeed);
      } else {
        // 줄 완료 → 다음 줄로
        setILine(li + 1);
        timerRef.current = setTimeout(() => typeNext(li + 1, 0), linePause);
      }
    };

    timerRef.current = setTimeout(() => typeNext(0, 0), startDelay);

    return () => {
      mounted = false;
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [lines, typeSpeed, linePause, startDelay, onDone]);

  return (
    <div className="typeintro">
      {typed.map((t, idx) => (
        <div key={idx} className={`typeintro__line ${idx === 0 ? "is-accent" : ""}`}>
          <span>{t}</span>
          {/* 현재 타이핑 중인 줄 또는 전체 완료 후 마지막 줄에 커서 표시 */}
          {(idx === iLine || (isDone && idx === lines.length - 1)) && (
            <span className="typeintro__caret" aria-hidden />
          )}
        </div>
      ))}
    </div>
  );
}