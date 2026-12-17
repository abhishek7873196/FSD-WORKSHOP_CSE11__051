import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [show,setShow] = useState(false);
  const [error,setError] = useState("");
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault(); setError("");
    try { await login(email.trim(), password); navigate("/dashboard"); }
    catch (err) { setError(err.response?.data?.message || err.message || "Unable to sign in. Check your details and try again."); }
  };

  return <div className="auth-page"><div className="auth-decoration"><div className="auth-brand"><span className="brand-mark">P</span> people<span className="brand-light">desk</span></div><div className="auth-message"><span className="pill">PEOPLE FIRST. ALWAYS.</span><h1>Good work starts<br/>with great people.</h1><p>A clearer, simpler way to manage your people operations — all in one place.</p><div className="auth-orbit"><div className="orbit-card"><b>People operations,</b><span>made simpler.</span></div></div></div><div className="auth-foot">PEOPLEDESK HRMS · YOUR WORKSPACE</div></div>
    <div className="auth-panel"><form className="auth-form" onSubmit={submit}><div className="form-kicker">WELCOME BACK</div><h2>Sign in to your account</h2><p className="muted">Enter your work credentials to continue.</p>
      {error && <div className="alert error">{error}</div>}
      <label>Email address</label><div className="input-wrap"><Mail size={18}/><input type="email" placeholder="you@company.com" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="email"/></div>
      <label>Password</label><div className="input-wrap"><LockKeyhole size={18}/><input type={show?"text":"password"} placeholder="Enter your password" value={password} onChange={e=>setPassword(e.target.value)} required autoComplete="current-password"/><button type="button" className="reveal" onClick={()=>setShow(!show)}>{show?<EyeOff size={17}/>:<Eye size={17}/>}</button></div>
      <button className="primary-btn full" disabled={loading}>{loading?"Signing in…":"Sign in"} <ArrowRight size={17}/></button>
      <div className="auth-switch">New to PeopleDesk? <Link to="/register">Create an account</Link></div>
    </form><div className="auth-legal">Secure access · Authorized personnel only</div></div></div>;
}