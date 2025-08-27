// src/pages/Board.jsx
import React, { useEffect, useMemo, useState } from "react";
import "../../styles/alien/Board.css";
import {
  Heart, MessageCircle, Edit3, Trash2, Search,
  Clock, User, Hash
} from "lucide-react";
import { isAuthed, getUser } from "../../utils/auth";

/* ----------------- 상수 ----------------- */
const LS_KEY = "sf_board_posts";
const PAGE_SIZE = 10;

const CATS = [
  { key: "all", label: "전체" },
  { key: "free", label: "자유" },
  { key: "qna",  label: "질문" },
];

const SORTS = [
  { key: "recent", label: "최신순" },
  { key: "likes",  label: "좋아요순" },
];

/* ----------------- 유틸 ----------------- */
function timeAgo(iso) {
  const t = new Date(iso);
  const diff = (Date.now() - t.getTime()) / 1000;
  if (diff < 60) return `${Math.floor(diff)}초 전`;
  if (diff < 3600) return `${Math.floor(diff/60)}분 전`;
  if (diff < 86400) return `${Math.floor(diff/3600)}시간 전`;
  const d = Math.floor(diff/86400);
  return d === 1 ? "어제" : `${d}일 전`;
}

const uuid = () =>
  (window?.crypto?.randomUUID?.() ||
    "id-" + Math.random().toString(36).slice(2) + Date.now());

/* ----------------- 샘플 데이터 ----------------- */
function genSamplePosts(n = 28) {
  const cats = ["free", "qna"];
  const names = ["은하수", "네온불빛", "우주여행자", "플라즈마", "스타더스트", "폴라리스"];
  return Array.from({ length: n }).map((_, i) => {
    const category = cats[i % cats.length];
    const anon = i % 3 !== 0;
    const anonId = Math.floor(1000 + Math.random() * 9000);
    const author = names[i % names.length];
    const authorId = "user" + ((i % 5) + 1);
    const likes = Math.floor(Math.random() * 12);
    const createdAt = new Date(Date.now() - (i * 3600 + (i % 5) * 600) * 1000).toISOString();
    return {
      id: uuid(),
      title: `[${category === "qna" ? "질문" : "자유"}] 샘플 글 #${i + 1}`,
      content:
        category === "qna"
          ? "이건 샘플 질문입니다. 축제 부스 위치는 어디인가요?\n(더미 데이터)"
          : "네온 감성 최고! 우주 배경과 폭죽 너무 예뻐요 ✦\n(더미 데이터)",
      category,
      anon,
      anonId,
      author,
      authorId,
      likes,
      likedBy: [],
      createdAt,
      comments: i % 4 === 0
        ? [{ by: "댓글러", byId: "user9", text: "와… 멋지다!", at: new Date().toISOString() }]
        : [],
    };
  });
}

/* ----------------- 메인 컴포넌트 ----------------- */
export default function Board() {
  const authed = isAuthed();
  const user = getUser(); // { id, nickname } 가정

  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem(LS_KEY);
    return saved ? JSON.parse(saved) : genSamplePosts();
  });

  /* 작성 폼 상태 */
  const [title, setTitle]     = useState("");
  const [content, setContent] = useState("");
  const [cat, setCat]         = useState("free");
  const [anon, setAnon]       = useState(true);

  /* 목록 UI 상태 */
  const [tab, setTab]       = useState("all");     // all | hot | free | qna
  const [search, setSearch] = useState("");
  const [sort, setSort]     = useState("recent");  // recent | likes
  const [page, setPage]     = useState(1);         // 1-based

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(posts));
  }, [posts]);

  /* 필터링 */
  const hot = useMemo(() => posts.filter(p => (p.likes || 0) >= 5), [posts]);

  const filtered = useMemo(() => {
    let base = posts;
    if (tab === "hot") base = hot;
    else if (tab !== "all") base = posts.filter(p => p.category === tab);

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      base = base.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q)
      );
    }

    base = [...base].sort((a, b) => {
      if (sort === "likes") return (b.likes || 0) - (a.likes || 0);
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    return base;
  }, [posts, hot, tab, search, sort]);

  /* 페이지네이션 */
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  useEffect(() => { setPage(1); }, [tab, search, sort]);
  useEffect(() => { if (page > totalPages) setPage(totalPages); }, [page, totalPages]);

  const pageItems = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  /* 액션 */
  const addPost = () => {
    if (!authed) return alert("글 작성은 로그인 필요");
    if (!title.trim() || !content.trim()) return;

    const anonId = Math.floor(1000 + Math.random() * 9000); // 익명#1234
    const newPost = {
      id: uuid(),
      title: title.trim(),
      content: content.trim(),
      category: cat,
      anon,
      anonId,
      author: user?.nickname,
      authorId: user?.id,
      likes: 0,
      likedBy: [],
      createdAt: new Date().toISOString(),
      comments: [],
    };
    setPosts(prev => [newPost, ...prev]);
    setTitle(""); setContent("");
    setPage(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleLike = (id) => {
    if (!authed) return alert("좋아요는 로그인 필요");
    setPosts(prev => prev.map(p => {
      if (p.id !== id) return p;
      const uid = user?.id ?? user?.nickname ?? "guest";
      const already = p.likedBy?.includes(uid);
      const likedBy = already ? p.likedBy.filter(x => x !== uid) : [...(p.likedBy || []), uid];
      const likes = already ? Math.max(0, (p.likes || 0) - 1) : (p.likes || 0) + 1;
      return { ...p, likes, likedBy };
    }));
  };

  const addComment = (id, text) => {
    if (!authed) return alert("댓글은 로그인 필요");
    const t = text.trim();
    if (!t) return;
    setPosts(prev => prev.map(p => p.id === id
      ? {
          ...p,
          comments: [
            ...p.comments,
            {
              by: (p.anon && user?.id === p.authorId) ? `익명#${p.anonId}` : (user?.nickname || "익명"),
              byId: user?.id,
              text: t,
              at: new Date().toISOString(),
            },
          ],
        }
      : p
    ));
  };

  const removePost = (id) => {
    if (!authed) return;
    setPosts(prev => prev.filter(p => p.id !== id));
  };

  const editPost = (id, next) => {
    setPosts(prev => prev.map(p => (p.id === id ? { ...p, ...next } : p)));
  };

  /* 페이지네이션 버튼 */
  const pageButtons = useMemo(() => {
    const pages = [];
    const push = (v) => pages.push(v);
    const addRange = (s, e) => { for (let i = s; i <= e; i++) push(i); };

    if (totalPages <= 7) {
      addRange(1, totalPages);
    } else {
      const left = Math.max(2, page - 2);
      const right = Math.min(totalPages - 1, page + 2);
      push(1);
      if (left > 2) push("…");
      addRange(left, right);
      if (right < totalPages - 1) push("…");
      push(totalPages);
    }
    return pages;
  }, [page, totalPages]);

  return (
    <section className="board-wrap">
      {/* 헤더 */}
      <header className="board-hero">
        <h2 className="page-title">게시판</h2>
        <p className="board-sub">읽기는 자유 · 쓰기/좋아요/댓글은 로그인 필요</p>

        {/* 상단 컨트롤 박스 */}
        <div className="board-card board-controls">
          <div className="toolbar">
            <div className="toolbar-tabs">
              {["all", "hot", ...CATS.filter(c => c.key !== "all").map(c => c.key)].map(k => {
                const label = k === "hot" ? "🔥 HOT" : (CATS.find(c => c.key === k)?.label || k);
                return (
                  <button
                    key={k}
                    className={`btn tab ${tab === k ? "is-active" : ""}`}
                    onClick={() => setTab(k)}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="toolbar-right">
              <div className="input search">
                <Search size={16} />
                <input
                  placeholder="검색 (제목/내용)"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>

              <select
                className="input select"
                value={sort}
                onChange={e => setSort(e.target.value)}
                aria-label="정렬"
              >
                {SORTS.map(s => (
                  <option key={s.key} value={s.key}>{s.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* 글쓰기 */}
      <section className="board-card write">
        <h3 className="section-title">
          <Edit3 size={18} /> 글쓰기
        </h3>

        <div className="write-row">
          <select className="input select" value={cat} onChange={e => setCat(e.target.value)}>
            {CATS.filter(c => c.key !== "all").map(c => (
              <option key={c.key} value={c.key}>{c.label}</option>
            ))}
          </select>

          <label className="small check">
            <input
              type="checkbox"
              checked={anon}
              onChange={e => setAnon(e.target.checked)}
            />
            익명
          </label>
        </div>

        <input
          className="input"
          placeholder="제목을 입력하세요"
          value={title}
          onChange={e => setTitle(e.target.value)}
          maxLength={60}
        />

        <textarea
          className="textarea"
          placeholder="내용을 입력하세요 (에티켓을 지켜주세요)"
          value={content}
          onChange={e => setContent(e.target.value)}
          rows={5}
          maxLength={2000}
        />

        <button className="btn primary" onClick={addPost}>등록하기</button>
      </section>

      {/* 리스트 */}
      <div className="board-list">
        {pageItems.map(p => (
          <PostCard
            key={p.id}
            post={p}
            meId={user?.id}
            onLike={toggleLike}
            onRemove={removePost}
            onEdit={editPost}
            onAddComment={addComment}
          />
        ))}

        {!pageItems.length && (
          <div className="board-card empty">
            <MessageCircle size={42} />
            <p className="small">게시글이 없습니다</p>
          </div>
        )}

        {/* 페이지네이션 */}
        <nav className="board-card pager" aria-label="페이지네이션">
          <button className="btn" onClick={() => { setPage(1); window.scrollTo({top:0, behavior:"smooth"}); }} disabled={page===1}>« 처음</button>
          <button className="btn" onClick={() => { setPage(p => Math.max(1, p-1)); window.scrollTo({top:0, behavior:"smooth"}); }} disabled={page===1}>‹ 이전</button>

          {pageButtons.map((p, idx) =>
            p === "…" ? (
              <span key={`e-${idx}`} className="small ellipsis">…</span>
            ) : (
              <button
                key={p}
                className={`btn page ${p===page ? "is-active" : ""}`}
                onClick={() => { setPage(p); window.scrollTo({top:0, behavior:"smooth"}); }}
              >
                {p}
              </button>
            )
          )}

          <button className="btn" onClick={() => { setPage(p => Math.min(totalPages, p+1)); window.scrollTo({top:0, behavior:"smooth"}); }} disabled={page===totalPages}>다음 ›</button>
          <button className="btn" onClick={() => { setPage(totalPages); window.scrollTo({top:0, behavior:"smooth"}); }} disabled={page===totalPages}>끝 »</button>

          <span className="small pager-info">{page} / {totalPages}</span>
        </nav>
      </div>
    </section>
  );
}

/* ----------------- 하위 컴포넌트 ----------------- */
function PostCard({ post, meId, onLike, onRemove, onEdit, onAddComment }) {
  const [text, setText] = useState("");
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(post.title);
  const [content, setContent] = useState(post.content);

  const isMine  = meId && post.authorId && meId === post.authorId;
  const isLiked = post.likedBy?.includes(meId);
  const authorLabel = post.anon ? `익명#${post.anonId}` : (post.author || "익명");

  const saveEdit = () => {
    if (!editing) return;
    if (!title.trim() || !content.trim()) return;
    onEdit(post.id, { title: title.trim(), content: content.trim() });
    setEditing(false);
  };

  return (
    <article className="board-card post">
      {/* 헤더 */}
      <div className="post-head">
        <div className="post-head-left">
          <span className="badge">{post.category === "qna" ? "질문" : "자유"}</span>
          <h3 className="neon-title">{editing ? "글 수정 중..." : post.title}</h3>
        </div>
        <span className="small time" title={new Date(post.createdAt).toLocaleString()}>
          <Clock size={14} /> {timeAgo(post.createdAt)}
        </span>
      </div>

      {/* 작성자 */}
      <div className="post-meta small">
        <User size={14} />
        {post.anon ? (<><Hash size={12} /> {authorLabel}</>) : authorLabel}
      </div>

      {/* 내용 */}
      {editing ? (
        <>
          <input className="input" value={title} onChange={e => setTitle(e.target.value)} maxLength={60} />
          <textarea className="textarea" rows={4} value={content} onChange={e => setContent(e.target.value)} maxLength={2000} />
          <div className="post-edit-actions">
            <button className="btn primary" onClick={saveEdit}>저장</button>
            <button className="btn" onClick={() => { setEditing(false); setTitle(post.title); setContent(post.content); }}>취소</button>
          </div>
        </>
      ) : (
        <p className="post-body">{post.content}</p>
      )}

      {/* 액션 */}
      <div className="post-actions">
        <div className="post-actions-left">
          <button
            className={`btn like ${isLiked ? "is-liked" : ""}`}
            onClick={() => onLike(post.id)}
            aria-pressed={!!isLiked}
          >
            <Heart size={16} /> 좋아요 {post.likes || 0}
          </button>

          {isMine && !post.anon && (
            <>
              <button className="btn" onClick={() => setEditing(e => !e)}>
                <Edit3 size={16} /> 수정
              </button>
              <button
                className="btn"
                onClick={() => {
                  if (window.confirm("삭제할까요?")) onRemove(post.id);
                }}
              >
                <Trash2 size={16} /> 삭제
              </button>
            </>
          )}
        </div>
        <span className="small">
          <MessageCircle size={14} /> {post.comments.length} 댓글
        </span>
      </div>

      {/* 댓글 */}
      <Comments
        post={post}
        text={text}
        setText={setText}
        onAdd={(v) => onAddComment(post.id, v)}
      />
    </article>
  );
}

function Comments({ post, text, setText, onAdd }) {
  return (
    <div className="comments">
      <h4 className="section-title">댓글</h4>

      <ul className="comment-list">
        {post.comments.map((c, i) => (
          <li key={i} className="comment-item">
            <b>{c.by}</b>{" "}
            <span className="small">· {timeAgo(c.at || post.createdAt)}</span>{" "}
            {c.text}
          </li>
        ))}
      </ul>

      <div className="comment-form">
        <input
          className="input"
          placeholder="댓글을 입력하세요... (Enter 제출)"
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              const v = text.trim();
              if (v) { onAdd(v); setText(""); }
            }
          }}
        />
        <button
          className="btn"
          onClick={() => {
            const v = text.trim();
            if (v) { onAdd(v); setText(""); }
          }}
        >
          등록
        </button>
      </div>
    </div>
  );
}