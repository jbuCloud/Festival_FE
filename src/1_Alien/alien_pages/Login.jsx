import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login as doLogin } from "../../utils/auth";
import kakaoLogo from "../../assets/kakao.png";
import "../../styles/alien/auth.css";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [nickname, setNickname] = useState("");

  const handleKakaoLogin = () => {
    // TODO: 카카오 SDK/백엔드 연동
    alert("카카오 로그인 기능이 연결되어야 합니다.");
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !nickname.trim()) {
      alert("이메일과 닉네임을 입력해주세요.");
      return;
    }
    doLogin({ email: email.trim(), nickname: nickname.trim() });
    navigate("/");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">로그인</h2>
        <p className="auth-sub">이메일과 닉네임만으로 간단 로그인 (데모)</p>

        <form onSubmit={onSubmit} className="auth-form">
          <div className="input-row">
            <input
              type="email"
              className="input"
              placeholder="이메일"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="input-row">
            <input
              type="text"
              className="input"
              placeholder="닉네임"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              maxLength={20}
              required
            />
          </div>

          <button type="submit" className="btn primary">로그인</button>

          <div className="divider"><span>또는</span></div>

          <button type="button" className="btn kakao" onClick={handleKakaoLogin}>
            <img src={kakaoLogo} alt="Kakao" />
            카카오로 로그인
          </button>

          <div className="helper">
            계정이 없으신가요?{" "}
            <button type="button" className="link" onClick={() => navigate("/signup")}>
              회원가입
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}