import React from "react";
import "../../styles/romance/royal.css";
import R_Frame from "../romance_components/common/R_Frame";
import Signup from "../../1_Alien/alien_pages/Signup.jsx";

export default function R_Signup(){
  return (
    <main className="r-shell">
      <header className="r-header">
        <h1 className="r-title">무도회 초대장 발급</h1>
        <p className="r-sub">간단한 절차로 가입하세요</p>
      </header>
      <R_Frame title="회원가입">
        <Signup />
      </R_Frame>
    </main>
  );
}