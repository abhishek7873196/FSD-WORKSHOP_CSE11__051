import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, UserRound, Mail, LockKeyhole } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [form,setForm] = useState({name:"",email:"",password:""});
  const [error,setError] = useState(""); const [success,setSuccess] = useState("");
  const { register, loading } = useAuth(); const navigate = useNavigate();
  const change = e => setForm({...form,[e.target.name]:e.target.value});
  const submit = async e => { e.preventDefault(); setError(""); setSuccess("");
    try { await register(form); setSuccess("Account created. You can now sign in."); setTimeout(()=>navigate("/login"),900); }
    catch(err) { setError(err.response?.data?.message || err.message || "Registration failed."); }
  };
  return <div className="auth-page"><div className="auth-decoration"><div className="auth-brand"><span className="brand-mark">P</span> people<span className="brand-light">desk</span></div><div className="auth-message"><span className="pill">A BETTER WAY TO WORK</span><h1>Build a workplace<br/>that works for all.</h1><p>Bring your people, processes and everyday work together.</p></div><div className="auth-foot">PEOPLEDESK HRMS · YOUR WORKSPACE</div></div>
    <div className="auth-panel"><form className="auth-form" onSubmit={submit}><div className="form-kicker">GET STARTED</div><h2>Create your account</h2><p className="muted">Register with your organization details.</p>
      {error&&<div className="alert error">{error}</div>}{success&&<div className="alert success">{success}</div>}
      <label>Full name</label><div className="input-wrap"><UserRound size={18}/><input name="name" placeholder="Your full name" value={form.name} onChange={change} required minLength="2"/></div>
      <label>Work email</label><div className="input-wrap"><Mail size={18}/><input name="email" type="email" placeholder="you@company.com" value={form.email} onChange={change} required/></div>
      <label>Password</label><div className="input-wrap"><LockKeyhole size={18}/><input name="password" type="password" placeholder="At least 6 characters" value={form.password} onChange={change} required minLength="6"/></div>
      <p className="hint">New registrations are assigned the Employee role by the server.</p>
      <button className="primary-btn full" disabled={loading}>{loading?"Creating account…":"Create account"} <ArrowRight size={17}/></button>
      <div className="auth-switch">Already registered? <Link to="/login">Sign in</Link></div>
    </form><div className="auth-legal">Secure access · Authorized personnel only</div></div></div>;
}