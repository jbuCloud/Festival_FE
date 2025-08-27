// src/2_Romance/romance_components/common/R_Navbar.jsx
import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import "../../../styles/romance/R_Navbar.css";
import { FaCrown, FaGamepad, FaUser } from "react-icons/fa";

export default function R_Navbar() {
  const { pathname } = useLocation();

  // Romance 전용 라우트에서만 표시
  const isRomanceRoute = pathname === "/rp" || pathname.startsWith("/r/");
  if (!isRomanceRoute) return null;

  return (
    <nav className="rnav-bottom" aria-label="로맨스 주요 메뉴">
      <NavLink to="/rp" className="rnavb__item">
        <FaCrown />
        <span>중부대 축제</span>
      </NavLink>
      <NavLink to="/r/menu" className="rnavb__item">
        <FaGamepad />
        <span>메뉴</span>
      </NavLink>
      <NavLink to="/r/mypage" className="rnavb__item">
        <FaUser />
        <span>My</span>
      </NavLink>
    </nav>
  );
}