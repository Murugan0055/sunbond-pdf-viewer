import { useEffect, useRef } from "react";
import "./LoginPage.css";

export default function LoginPage({ onSuccess }) {
  const googleBtnRef = useRef();

  useEffect(() => {
    if (window.google && window.google.accounts) {
      window.google.accounts.id.initialize({
        client_id:
          "275829713195-fmrfeod7k0o250cu750go9m4arc0ope5.apps.googleusercontent.com",
        callback: handleCredentialResponse,
      });

      window.google.accounts.id.renderButton(googleBtnRef.current, {
        theme: "outline",
        size: "large",
      });
    }
  }, []);

  function handleCredentialResponse(response) {
    console.log("Google JWT:", response.credential);
    onSuccess({ token: response.credential });
    localStorage.setItem("token", response.credential);
  }

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Logo */}
        <div className="logo-container">
          <img src="sunbond-logo.png" alt="Logo" className="logo" />
        </div>

        {/* Google Sign-In Button */}
        <div className="google-btn-wrapper" ref={googleBtnRef}></div>
      </div>
    </div>
  );
}
