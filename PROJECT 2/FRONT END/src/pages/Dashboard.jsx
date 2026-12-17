import { Users, Clock3, CalendarCheck, Building2, ArrowUpRight, CircleDot } from "lucide-react";
import StatCard from "../components/StatCard";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const role = user?.role || "employee";
  return <div className="stack-lg">
    <div className="welcome-row"><div><div className="section-kicker">YOUR PEOPLE OVERVIEW</div><h2>Welcome back, {user?.name?.split(" ")[0] || "there"} <span className="wave">✦</span></h2><p className="muted">Here’s what’s happening across your workspace today.</p></div><div className="date-chip"><CircleDot size={14}/> Workspace active</div></div>
    <div className="stat-grid">
      {role==="admin" && <StatCard label="Total employees" value="—" note="Connect employee API to load" icon={Users} tone="blue"/>}
      {role==="admin" && <StatCard label="Departments" value="—" note="Connect department API to load" icon={Building2} tone="violet"/>}
      <StatCard label="Attendance today" value="—" note="Live attendance data pending" icon={Clock3} tone="green"/>
      <StatCard label="Leave requests" value="—" note="Live leave data pending" icon={CalendarCheck} tone="amber"/>
    </div>
    <div className="content-grid">
      <article className="panel"><div className="panel-heading"><div><h3>Quick actions</h3><p className="muted">Jump into your everyday tasks.</p></div></div><div className="quick-grid">
        <a href="/attendance" className="quick-action"><span className="quick-icon green"><Clock3/></span><b>Attendance</b><small>View check-in and check-out</small><ArrowUpRight size={16}/></a>
        <a href="/leaves" className="quick-action"><span className="quick-icon amber"><CalendarCheck/></span><b>Leave requests</b><small>Manage time away</small><ArrowUpRight size={16}/></a>
        {role==="admin"&&<a href="/employees" className="quick-action"><span className="quick-icon blue"><Users/></span><b>Employees</b><small>People directory</small><ArrowUpRight size={16}/></a>}
        {role==="admin"&&<a href="/departments" className="quick-action"><span className="quick-icon violet"><Building2/></span><b>Departments</b><small>Organization structure</small><ArrowUpRight size={16}/></a>}
      </div></article>
      <article className="panel activity-panel"><div className="panel-heading"><div><h3>Getting started</h3><p className="muted">Your HRMS workspace</p></div></div><div className="check-row"><span className="check-dot done">✓</span><div><b>Account authenticated</b><small>You are signed in as {role}.</small></div></div><div className="check-row"><span className="check-dot">2</span><div><b>Connect HR modules</b><small>Employee, attendance and leave APIs.</small></div></div><div className="check-row"><span className="check-dot">3</span><div><b>Load organization data</b><small>Configure departments and employee records.</small></div></div></article>
    </div>
    <div className="notice"><b>Integration note</b><span>Authentication is connected to the existing backend. The remaining HR modules will become live as their backend routes are added and verified.</span></div>
  </div>;
}