// R_Balance.jsx
import React from "react";
import "../../../styles/romance/royal.css";
import R_Frame from "../common/R_Frame";
import Balance from "../../../1_Alien/alien_components/game/Balance.jsx";

export default function R_Balance(){
  return (
    <main className="r-shell">
      <header className="r-header">
        <h1 className="r-title">선택의 저울</h1>
        <p className="r-sub">두 가지 길, 하나의 결말</p>
      </header>
      <R_Frame title="밸런스 게임" badge="Choice">
        <Balance />
      </R_Frame>
    </main>
  );
}