import React from "react";
import "../../styles/romance/royal.css";
import R_Frame from "../romance_components/common/R_Frame";
import Login from "../../1_Alien/alien_pages/Login.jsx";

export default function R_Login(){
  return (
    <main className="r-shell">
      <header className="r-header">
        <h1 className="r-title">성문 통행증</h1>
        <p className="r-sub">로그인 후 더 많은 기능을 즐겨요</p>
      </header>
      <R_Frame title="로그인">
        <Login />
      </R_Frame>
    </main>
  );
}