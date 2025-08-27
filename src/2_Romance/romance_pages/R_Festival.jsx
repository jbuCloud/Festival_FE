import React from "react";
import "../../styles/romance/royal.css";
import R_Frame from "../romance_components/common/R_Frame";
import Festival from "../../1_Alien/alien_pages/Festival.jsx";

export default function R_Festival(){
  return (
    <main className="r-shell">
      <header className="r-header">
        <h1 className="r-title">무도회 안내</h1>
        <p className="r-sub">부스 / 이벤트 / 무대 / 타임라인</p>
      </header>
      <R_Frame title="축제 정보" badge="Timetable">
        <Festival />
      </R_Frame>
    </main>
  );
}