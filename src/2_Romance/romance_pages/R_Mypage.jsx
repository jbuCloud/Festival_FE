import React from "react";
import "../../styles/romance/royal.css";
import R_Frame from "../romance_components/common/R_Frame";
import Mypage from "../../1_Alien/alien_pages/Mypage.jsx";

export default function R_Mypage(){
  return (
    <main className="r-shell">
      <header className="r-header">
        <h1 className="r-title">나의 살롱</h1>
        <p className="r-sub">프로필과 기록을 관리해요</p>
      </header>
      <R_Frame title="마이페이지">
        <Mypage />
      </R_Frame>
    </main>
  );
}