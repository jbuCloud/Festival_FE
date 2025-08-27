import React, { useEffect, useMemo, useRef, useState } from "react";

const LYRICS = [
  { lyric: "우린 결국엔 다시 만날 거야 — 별처럼", answer: "Love Scenario" },
  { lyric: "꿈에서라도 널 만나면 — 난 괜찮아", answer: "밤편지" },
  { lyric: "오늘도 빛나는 너에게 — 이 노랠", answer: "Way Back Home" },
];

export default function TTS(){
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState("");
  const [muted, setMuted] = useState(false);
  const [result, setResult] = useState("");
  const current = LYRICS[idx];
  const synth = useMemo(() => window.speechSynthesis, []);
  const utterRef = useRef(null);

  const speak = (text) => {
    if (muted || !synth) return;
    if (synth.speaking) synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ko-KR";
    u.rate = 1.0;
    utterRef.current = u;
    synth.speak(u);
  };

  useEffect(() => { speak(current.lyric); /* 읽어주기 */ // eslint-disable-next-line
  }, [idx, muted]);

  const submit = (e) => {
    e.preventDefault();
    const ok = input.trim().toLowerCase() === current.answer.toLowerCase();
    setResult(ok ? "정답! ✅" : `오답! ❌ (정답: ${current.answer})`);
    if (ok) setTimeout(() => next(), 800);
  };

  const next = () => {
    setResult("");
    setInput("");
    setIdx((i) => (i + 1) % LYRICS.length);
  };

  return (
    <section style={box}>
      <h2 style={title}>TTS 가사 퀴즈</h2>
      <p style={lyric}>🎵 {current.lyric}</p>
      <form onSubmit={submit} style={{ display: "flex", gap: 8 }}>
        <input
          placeholder="노래 제목 입력"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={inputStyle}
        />
        <button style={btn}>정답</button>
        <button type="button" onClick={() => speak(current.lyric)} style={btnGhost}>다시 듣기</button>
      </form>
      <div style={{ marginTop: 10, minHeight: 24 }}>{result}</div>
      <div style={{ marginTop: 8 }}>
        <label>
          <input type="checkbox" checked={muted} onChange={() => setMuted(!muted)} /> 🔇 소리 끄기
        </label>
      </div>
    </section>
  );
}

const box={maxWidth:520,margin:"0 auto",padding:16,background:"rgba(255,255,255,.06)",border:"1px solid rgba(255,255,255,.15)",borderRadius:12,backdropFilter:"blur(6px)"};
const title={margin:"0 0 8px"};
const lyric={margin:"8px 0 12px"};
const inputStyle={flex:1,padding:"10px 12px",borderRadius:10,border:"1px solid #ddd"};
const btn={padding:"10px 12px",borderRadius:10,border:"1px solid #00ff9c",background:"rgba(0,255,156,.15)"};
const btnGhost={padding:"10px 12px",borderRadius:10,border:"1px solid #ccc",background:"transparent"};