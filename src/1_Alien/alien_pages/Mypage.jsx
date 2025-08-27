import React, { useEffect, useMemo, useState } from 'react';
import "../../styles/alien/Mypage.css";
// 🔌 API 엔드포인트 (있다면 채워넣으세요)
const API = {
  me:         '/api/me',                 // 사용자 프로필
  myPosts:    '/api/board/mine',         // 내가 쓴 글
  myGameStat: '/api/games/stats',        // 게임별 누적 요약
  sessions:   '/api/games/sessions',     // 최근 게임 세션들
};

// 🎯 6개 게임 키(라우팅/명칭 맞춰 사용)
const GAME_KEYS = [
  { key: 'tts',         name: 'TTS' },
  { key: 'dadjoke',     name: '아재개그' },
  { key: 'game2048',    name: '2048' },
  { key: 'balance',     name: '밸런스' },
  { key: 'crocodile',   name: '악어룰렛' },
  { key: 'schoolquiz',  name: '학교퀴즈' },
];

// 🧪 목업 데이터 (API 없으면 자동 사용)
const MOCK = {
  me: { id: 1, nickname: '전주은', email: 'user@example.com', major: '컴퓨터공학', joinedAt: '2025-06-01' },
  posts: [
    { id: 101, title: '축제 부스 아이디어 모음', createdAt: '2025-08-01', likes: 12, comments: 4 },
    { id: 102, title: '2048 고점 공략 공유합니다', createdAt: '2025-08-08', likes: 8, comments: 3 },
    { id: 103, title: '아재개그 추천 좀 ㅋㅋ', createdAt: '2025-08-10', likes: 5, comments: 7 },
  ],
  stats: {
    tts:        { plays: 7,   best: 98,  avg: 75 },
    dadjoke:    { plays: 15,  best: 20,  avg: 12 }, // 예: 성공개수/포인트 등
    game2048:   { plays: 9,   best: 4096, avg: 1536 },
    balance:    { plays: 6,   best: 10,  avg: 6 },
    crocodile:  { plays: 11,  best: 1,   avg: 3 },  // 예: 최소 벌칙 횟수가 best
    schoolquiz: { plays: 8,   best: 9,   avg: 6 },
  },
  sessions: [
    { id: 1, game: 'game2048',  result: '2048 달성!',   score: 2048,  playedAt: '2025-08-12 21:10' },
    { id: 2, game: 'dadjoke',   result: '성공 15문제',  score: 15,    playedAt: '2025-08-12 20:31' },
    { id: 3, game: 'schoolquiz',result: '9점',         score: 9,     playedAt: '2025-08-11 23:05' },
    { id: 4, game: 'crocodile', result: '벌칙 2회',     score: 2,     playedAt: '2025-08-11 22:40' },
  ],
};

export default function MyPage() {
  const [loading, setLoading] = useState(true);
  const [me, setMe] = useState(null);
  const [posts, setPosts] = useState([]);
  const [stats, setStats] = useState({});
  const [sessions, setSessions] = useState([]);
  const [range, setRange] = useState('7d'); // 기록 필터 (UI용, 실제 API에 파라미터로 넘겨도 됨)

  // 총 플레이 수/최근 활동 등 상단 요약
  const totals = useMemo(() => {
    const totalPosts = posts.length;
    const totalPlays = Object.values(stats).reduce((acc, s) => acc + (s?.plays || 0), 0);
    const bestCounts = GAME_KEYS.map(g => !!stats[g.key]?.best).filter(Boolean).length;
    return { totalPosts, totalPlays, bestCounts };
  }, [posts, stats]);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);

        // 병렬 fetch (실패 시 목업 사용)
        const [meRes, postsRes, statsRes, sessionsRes] = await Promise.allSettled([
          fetch(API.me),
          fetch(API.myPosts),
          fetch(API.myGameStat),
          fetch(API.sessions),
        ]);

        // 사용자
        if (meRes.status === 'fulfilled' && meRes.value.ok) {
          setMe(await meRes.value.json());
        } else setMe(MOCK.me);

        // 글
        if (postsRes.status === 'fulfilled' && postsRes.value.ok) {
          setPosts(await postsRes.value.json());
        } else setPosts(MOCK.posts);

        // 통계
        if (statsRes.status === 'fulfilled' && statsRes.value.ok) {
          setStats(await statsRes.value.json());
        } else setStats(MOCK.stats);

        // 세션
        if (sessionsRes.status === 'fulfilled' && sessionsRes.value.ok) {
          setSessions(await sessionsRes.value.json());
        } else setSessions(MOCK.sessions);

      } catch (e) {
        console.error(e);
        // 모든 걸 목업으로
        setMe(MOCK.me);
        setPosts(MOCK.posts);
        setStats(MOCK.stats);
        setSessions(MOCK.sessions);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const meterWidth = (value, max) => `${Math.min(100, Math.round((value / max) * 100))}%`;

  return (
    <div className="mypage">
      {/* 헤더 */}
      <div className="mypage__header">
        <div className="profile">
          <div className="avatar" aria-hidden>👤</div>
          <div className="info">
            <div className="nickname">{me?.nickname ?? '게스트'}</div>
            <div className="meta">
              <span>{me?.email}</span>
              <span>전공: {me?.major ?? '-'}</span>
              <span>가입: {me?.joinedAt}</span>
            </div>
          </div>
        </div>

        <div className="summary-cards">
          <div className="summary">
            <div className="summary__label">내 게시글</div>
            <div className="summary__value">{totals.totalPosts}</div>
          </div>
          <div className="summary">
            <div className="summary__label">총 플레이</div>
            <div className="summary__value">{totals.totalPlays}</div>
          </div>
          <div className="summary">
            <div className="summary__label">기록 보유 게임</div>
            <div className="summary__value">{totals.bestCounts}/6</div>
          </div>
          <div className="summary">
            <div className="summary__label">기간</div>
            <div className="summary__value">
              <select value={range} onChange={(e)=>setRange(e.target.value)}>
                <option value="7d">최근 7일</option>
                <option value="30d">최근 30일</option>
                <option value="all">전체</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* 본문: 3열 그리드 (좌:글, 중:게임요약, 우:최근 세션) */}
      <div className="mypage__grid">
        {/* 내가 쓴 글 */}
        <section className="panel">
          <div className="panel__title">내가 쓴 글</div>
          <div className="table">
            <div className="thead">
              <div>제목</div>
              <div>작성일</div>
              <div>좋아요</div>
              <div>댓글</div>
            </div>
            <div className="tbody">
              {posts.map(p => (
                <div key={p.id} className="trow">
                  <div className="ellipsis">{p.title}</div>
                  <div>{p.createdAt}</div>
                  <div>{p.likes}</div>
                  <div>{p.comments}</div>
                </div>
              ))}
              {posts.length === 0 && (
                <div className="empty">작성한 글이 없어요.</div>
              )}
            </div>
          </div>
        </section>

        {/* 게임 요약 (6개 카드) */}
        <section className="panel">
          <div className="panel__title">게임 요약</div>
          <div className="games">
            {GAME_KEYS.map(g => {
              const s = stats[g.key] || { plays: 0, best: 0, avg: 0 };
              // 막대 최대값은 대략적으로 잡아 둠(실데이터에 맞게 조정 가능)
              const maxForBar = Math.max(s.best, s.avg, 10);
              return (
                <div key={g.key} className="game-card">
                  <div className="game-card__head">
                    <div className="game-name">{g.name}</div>
                    <div className="plays">플레이 {s.plays}</div>
                  </div>
                  <div className="meter">
                    <span className="label">BEST</span>
                    <div className="bar">
                      <div className="fill" style={{ width: meterWidth(s.best, maxForBar) }} />
                    </div>
                    <span className="value">{s.best}</span>
                  </div>
                  <div className="meter">
                    <span className="label">AVG</span>
                    <div className="bar">
                      <div className="fill muted" style={{ width: meterWidth(s.avg, maxForBar) }} />
                    </div>
                    <span className="value">{s.avg}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 최근 게임 세션 */}
        <section className="panel">
          <div className="panel__title">최근 게임 기록</div>
          <ul className="sessions">
            {sessions.map(s => (
              <li key={s.id} className="session">
                <div className="badge">{(GAME_KEYS.find(g=>g.key===s.game)?.name) || s.game}</div>
                <div className="result ellipsis">{s.result}</div>
                <div className="score">{s.score}</div>
                <div className="when">{s.playedAt}</div>
              </li>
            ))}
            {sessions.length === 0 && <li className="empty">최근 기록이 없어요.</li>}
          </ul>
        </section>
      </div>

      {loading && <div className="loading">로딩 중…</div>}
    </div>
  );
}