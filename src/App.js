// src/App.js
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";

/* ----------------- Alien (네온) ----------------- */
import NavBar from "./1_Alien/alien_components/common/NavBar";
import NeonLanding from "./1_Alien/alien_pages/NeonLanding.jsx";
import NeonMenu from "./1_Alien/alien_components/neon/NeonMenu";
import NeonGames from "./1_Alien/alien_components/neon/NeonGames";
import Board from "./1_Alien/alien_pages/Board.jsx";
import Festival from "./1_Alien/alien_pages/Festival.jsx";
import Ranking from "./1_Alien/alien_pages/Ranking.jsx";
import Login from "./1_Alien/alien_pages/Login.jsx";
import Signup from "./1_Alien/alien_pages/Signup.jsx";
import Mypage from "./1_Alien/alien_pages/Mypage.jsx";

/* ----------------- Romance (로판) ----------------- */
import R_Navbar from "./2_Romance/romance_components/common/R_Navbar.jsx";
import RomanceLanding from "./2_Romance/romance_pages/RomanceLanding.jsx";

/* 로판 상단 메뉴/페이지 */
import R_Menu from "./2_Romance/romance_pages/R_Menu.jsx";
import R_Board from "./2_Romance/romance_pages/R_Board.jsx";
import R_Festival from "./2_Romance/romance_pages/R_Festival.jsx";
import R_Ranking from "./2_Romance/romance_pages/R_Ranking.jsx";
import R_Login from "./2_Romance/romance_pages/R_Login.jsx";
import R_Signup from "./2_Romance/romance_pages/R_Signup.jsx";
import R_Mypage from "./2_Romance/romance_pages/R_Mypage.jsx";

/* 로판 미니게임 허브 + 개별 게임 */
import R_Games from "./2_Romance/romance_pages/R_Games.jsx";           // ✅ 추가
import R_TTS from "./2_Romance/romance_components/game/R_TTS.jsx";
import R_Crocodile from "./2_Romance/romance_components/game/R_Crocodile.jsx";
import R_Joke from "./2_Romance/romance_components/game/R_Joke.jsx";
import R_Quiz from "./2_Romance/romance_components/game/R_Quiz.jsx";
import R_Balance from "./2_Romance/romance_components/game/R_Balance.jsx";
import R_Game2048 from "./2_Romance/romance_components/game/R_Game2048.jsx";

/* ----------------- Layout: 네비 전환 ----------------- */
function Layout() {
  const { pathname } = useLocation();
  const isRomance = pathname === "/rp" || pathname.startsWith("/r/");

  return (
    <>
      {isRomance ? <R_Navbar /> : <NavBar />}

      <Routes>
        {/* ---------- Alien routes ---------- */}
        <Route path="/" element={<NeonLanding />} />
        <Route path="/menu" element={<NeonMenu />} />
        <Route path="/menu/games" element={<NeonGames />} />
        <Route path="/board" element={<Board />} />
        <Route path="/festival" element={<Festival />} />
        <Route path="/ranking" element={<Ranking />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/mypage" element={<Mypage />} />

        {/* ---------- Romance routes ---------- */}
        <Route path="/rp" element={<RomanceLanding />} />
        <Route path="/r/menu" element={<R_Menu />} />
        <Route path="/r/games" element={<R_Games />} />            {/* ✅ 허브 라우트 추가 */}
        <Route path="/r/board" element={<R_Board />} />
        <Route path="/r/festival" element={<R_Festival />} />
        <Route path="/r/ranking" element={<R_Ranking />} />
        <Route path="/r/login" element={<R_Login />} />
        <Route path="/r/signup" element={<R_Signup />} />
        <Route path="/r/mypage" element={<R_Mypage />} />

        {/* 로판 게임 상세 */}
        <Route path="/r/game/tts" element={<R_TTS />} />
        <Route path="/r/game/crocodile" element={<R_Crocodile />} />
        <Route path="/r/game/joke" element={<R_Joke />} />
        <Route path="/r/game/quiz" element={<R_Quiz />} />
        <Route path="/r/game/balance" element={<R_Balance />} />
        <Route path="/r/game/2048" element={<R_Game2048 />} />

        {/* ---------- Fallback ---------- */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}