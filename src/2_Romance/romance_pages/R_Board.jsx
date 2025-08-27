import React from "react";
import "../../styles/romance/royal.css";
import R_Frame from "../romance_components/common/R_Frame";
import Board from "../../1_Alien/alien_pages/Board.jsx";

export default function R_Board(){
  return (
    <main className="r-shell">
      <header className="r-header">
        <h1 className="r-title">왕궁 게시판</h1>
        <p className="r-sub">읽기는 자유, 글/좋아요/댓글은 로그인 필요</p>
      </header>
      <R_Frame title="게시판" badge="Royal Board">
        <Board />
      </R_Frame>
    </main>
  );
}