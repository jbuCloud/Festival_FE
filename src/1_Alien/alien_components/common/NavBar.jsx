// src/components_Neon/common/NavBar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import { FaUser } from "react-icons/fa";
import { FaGamepad } from "react-icons/fa";
import "../../../styles/alien/NavBar.css";

export default function NavBar({ hidden = false }) {
  const cls = ["navwrap", hidden ? "is-hidden" : ""].join(" ");

  return (
    <nav className={cls} role="navigation" aria-label="주요 메뉴">
      <div className="nav-inner simple">
        {/* 로고 */}
        <NavLink to="/" className="nav-item nav-logo">
          <span className="logo-dot" /> 중부대 축제
        </NavLink>

        {/* 메뉴 */}
        <NavLink to="/menu" className="nav-item">
          <FaGamepad size={20} />
          <span>메뉴</span>
        </NavLink>

        {/* 마이페이지 */}
        <NavLink to="/mypage" className="nav-item">
          <FaUser size={20} />
          <span>My</span>
        </NavLink>
      </div>
    </nav>
  );
}