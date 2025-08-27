import React from "react";
import "../../../styles/romance/royal.css";

export default function R_Frame({ title, badge, right, children }) {
  return (
    <div className="r-frame">
      <div className="r-frame__head">
        <div className="r-frame__title">
          <span>🕯️</span>
          <span>{title}</span>
          {badge && <span className="r-badge">{badge}</span>}
        </div>
        {right ? <div>{right}</div> : null}
      </div>
      <div className="r-frame__body">{children}</div>
    </div>
  );
}