import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios"; // 백엔드 연결 시 사용
import { FaEye, FaEyeSlash } from "react-icons/fa";
import kakaoLogo from "../../assets/kakao.png"; // 없으면 삭제 가능
import "../../styles/alien/auth.css";

export default function Signup() {
  const navigate = useNavigate();

  // .env에 REACT_APP_API_BASE_URL=http://localhost:8000 처럼 설정 가능
  const API_BASE = process.env.REACT_APP_API_BASE_URL || "";
  const CHECK_EMAIL_URL = `${API_BASE}/auth/check-email`;
  const SIGNUP_URL = `${API_BASE}/auth/signup`;

  const [form, setForm] = useState({ nickname: "", major: "", email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  // email 중복확인 상태: idle | checking | available | taken | error
  const [emailStatus, setEmailStatus] = useState("idle");
  const [emailMsg, setEmailMsg] = useState("");

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (name === "email") {
      setEmailStatus("idle");
      setEmailMsg("");
    }
  };

  const validate = () => {
    if (!form.nickname.trim()) return "닉네임을 입력해주세요.";
    if (!form.major.trim()) return "전공을 입력해주세요.";
    if (!form.email.trim()) return "이메일을 입력해주세요.";
    if (!/\S+@\S+\.\S+/.test(form.email)) return "이메일 형식이 올바르지 않습니다.";
    if (!form.password || form.password.length < 6) return "비밀번호는 6자 이상이어야 합니다.";
    if (emailStatus !== "available") return "이메일 중복확인을 완료해주세요.";
    return null;
  };

  const checkEmailDup = async () => {
    if (!form.email.trim()) {
      setEmailStatus("error"); setEmailMsg("이메일을 입력한 뒤 중복확인을 눌러주세요."); return;
    }
    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setEmailStatus("error"); setEmailMsg("이메일 형식이 올바르지 않습니다."); return;
    }
    try {
      setEmailStatus("checking"); setEmailMsg("");

      // ✅ 백엔드 연결 시
      // const res = await axios.get(CHECK_EMAIL_URL, { params: { email: form.email } });
      // const available = !!res?.data?.available;

      // 🔧 임시 목업: 이메일에 'taken'이 포함되면 사용중 처리
      const available = !form.email.includes("taken");

      if (available) {
        setEmailStatus("available");
        setEmailMsg("사용 가능한 이메일입니다.");
      } else {
        setEmailStatus("taken");
        setEmailMsg("이미 사용 중인 이메일입니다.");
      }
    } catch (e) {
      console.error(e);
      setEmailStatus("error");
      setEmailMsg("중복확인 중 오류가 발생했습니다.");
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) { alert(err); return; }
    try {
      setLoading(true);
      const payload = {
        nickname: form.nickname.trim(),
        major: form.major.trim(),
        email: form.email.trim(),
        password: form.password,
      };

      // ✅ 백엔드 연결 시
      // await axios.post(SIGNUP_URL, payload);

      // 🔧 임시 성공
      console.log("SIGNUP MOCK:", payload);
      alert("회원가입이 완료되었습니다. 로그인해주세요.");
      navigate("/login");
    } catch (e) {
      console.error(e);
      alert(e?.response?.data?.message || "회원가입 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  const onKakaoSignup = () => {
    const kakaoAuthURL = `${API_BASE}/auth/kakao`;
    if (!API_BASE) {
      alert("Kakao OAuth: .env에 REACT_APP_API_BASE_URL을 설정해주세요.");
      return;
    }
    window.location.href = kakaoAuthURL;
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">회원가입</h2>

        <form onSubmit={onSubmit} className="auth-form">
          <div className="input-row">
            <input
              type="text" name="nickname" value={form.nickname} onChange={onChange}
              placeholder="닉네임" maxLength={20} required className="input"
            />
          </div>

          <div className="input-row">
            <input
              type="text" name="major" value={form.major} onChange={onChange}
              placeholder="전공 (예: 컴퓨터공학)" maxLength={30} required className="input"
            />
          </div>

          <div className="input-row has-button">
            <input
              type="email" name="email" value={form.email} onChange={onChange}
              placeholder="이메일" required className="input"
              autoComplete="email"
            />
            <button type="button" className="btn small" onClick={checkEmailDup} disabled={emailStatus === "checking"}>
              {emailStatus === "checking" ? "확인 중…" : "중복확인"}
            </button>
          </div>

          {emailMsg && (
            <div
              className={
                emailStatus === "available" ? "email-help ok"
                : emailStatus === "taken" ? "email-help warn"
                : emailStatus === "error" ? "email-help err"
                : "email-help"
              }
            >
              {emailMsg}
            </div>
          )}

          <div className="input-row pw-row">
            <input
              type={showPw ? "text" : "password"}
              name="password" value={form.password} onChange={onChange}
              placeholder="비밀번호 (6자 이상)" minLength={6} required className="input"
              autoComplete="new-password"
            />
            <button type="button" className="pw-toggle" onClick={() => setShowPw(s => !s)}>
              {showPw ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          <button type="submit" className="btn primary" disabled={loading}>
            {loading ? "가입 중…" : "회원가입"}
          </button>

          <div className="divider"><span>또는</span></div>

          <button type="button" className="btn kakao" onClick={onKakaoSignup}>
            <img src={kakaoLogo} alt="kakao" />
            카카오로 회원가입
          </button>

          <div className="helper">
            이미 계정이 있나요?{" "}
            <button type="button" className="link" onClick={() => navigate("/login")}>로그인</button>
          </div>
        </form>
      </div>
    </div>
  );
}