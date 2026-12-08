import { useEffect, useRef, useState } from "react";
import { registerUser, loginUser, getCurrentUser } from "./api";
import "./AuthPanel.css";

export default function AuthPanel({ user, setUser, onClose }) {
  const dialog = useRef(null);
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  useEffect(() => { dialog.current.showModal(); }, []);
  async function submit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true); setError(""); setNotice("");
    try {
      if (mode === "register") {
        await registerUser(data);
        setMode("login"); setNotice("Account created! Sign in to continue.");
      } else {
        const result = await loginUser(data);
        const profile = await getCurrentUser(result.access_token);
        setUser({ ...profile, token: result.access_token });
      }
    } catch (err) { setError(err.message === "Failed to fetch" ? "Cannot reach Memora's backend. Check that it is running." : err.message); }
    finally { setBusy(false); }
  }
  return <dialog ref={dialog} className="memora-auth" onCancel={e => { e.preventDefault(); if (!busy) onClose(); }}>
    <button className="auth-close" onClick={onClose} disabled={busy} aria-label="Close">×</button>
    <div className="auth-symbol" aria-hidden="true">✧</div>
    <p className="auth-kicker">YOUR PERSONAL MEMORY UNIVERSE</p>
    {user ? <>
      <h2>Hello, {user.username}.</h2><p>Your personal space awaits.</p>
      <dl><dt>Email</dt><dd>{user.email}</dd><dt>Account</dt><dd>{user.is_active ? "Active" : "Inactive"}</dd></dl>
      <button className="auth-primary" onClick={() => { setUser(null); setMode("login"); onClose(); }}>Sign out</button>
    </> : <>
      <h2>{mode === "login" ? "Welcome back." : "Begin your journey."}</h2>
      <form key={mode} onSubmit={submit}>
        {mode === "register" && <label>Username<input name="username" required minLength={3} maxLength={50} autoComplete="username" /></label>}
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
        <label>Password<input name="password" type="password" required minLength={mode === "register" ? 8 : 1} maxLength={128} autoComplete={mode === "register" ? "new-password" : "current-password"} /></label>
        {error && <p role="alert" className="auth-error">{error}</p>}
        {notice && <p role="status">{notice}</p>}
        <button className="auth-primary" disabled={busy}>{busy ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}</button>
      </form>
      <button className="auth-switch" disabled={busy} onClick={() => {setMode(mode === "login" ? "register" : "login"); setError(""); setNotice("");}}>{mode === "login" ? "New here? Create an account" : "Already a member? Sign in"}</button>
    </>}
  </dialog>;
}
