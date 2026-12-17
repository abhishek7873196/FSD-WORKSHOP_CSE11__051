import { NavLink, Outlet, useLocation } from "react-router-dom";
import { LayoutDashboard, Users, Building2, Clock3, CalendarDays, LogOut, Menu, X, UserRound, Bell } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { to: "/employees", label: "Employees", icon: Users, roles: ["admin"] },
  { to: "/departments", label: "Departments", icon: Building2, roles: ["admin"] },
  { to: "/attendance", label: "Attendance", icon: Clock3 },
  { to: "/leaves", label: "Leave requests", icon: CalendarDays }
];

export default function AppLayout() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const page = links.find(x => x.to === location.pathname)?.label || "PeopleDesk";
  const visible = links.filter(x => !x.roles || x.roles.includes(user?.role));

  return <div className="app-shell">
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <div className="brand"><span className="brand-mark">P</span><span>people<span className="brand-light">desk</span><small>HUMAN RESOURCE SUITE</small></span></div>
      <div className="side-label">WORKSPACE</div>
      <nav>{visible.map(({to,label,icon:Icon}) => <NavLink onClick={() => setOpen(false)} className={({isActive}) => `nav-link ${isActive ? "active" : ""}`} to={to} key={to}><Icon size={18}/>{label}</NavLink>)}</nav>
      <div className="sidebar-bottom">
        <div className="profile-mini"><div className="avatar">{(user?.name || "U").slice(0,1).toUpperCase()}</div><div className="profile-copy"><b>{user?.name || "User"}</b><span>{user?.role || "employee"}</span></div></div>
        <button className="logout-btn" onClick={logout}><LogOut size={17}/> Sign out</button>
      </div>
    </aside>
    {open && <button className="scrim" onClick={() => setOpen(false)} aria-label="Close menu"/>}
    <main className="main-area">
      <header className="topbar">
        <button className="mobile-menu icon-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
        <div><div className="eyebrow">WORKSPACE / {page.toUpperCase()}</div><h1>{page}</h1></div>
        <div className="top-actions"><button className="icon-btn" aria-label="Notifications"><Bell size={18}/><i/></button><div className="top-user"><div className="avatar small">{(user?.name || "U").slice(0,1).toUpperCase()}</div><span>{user?.name || "User"}</span></div></div>
      </header>
      <section className="page-content"><Outlet/></section>
    </main>
  </div>;
}