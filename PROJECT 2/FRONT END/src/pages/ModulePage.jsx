import { useEffect, useState } from "react";
import api from "../api/client";
import { Plus, RefreshCw, Search, Info } from "lucide-react";

const configs = {
  employees: { title:"Employee directory", endpoint:"/employees", description:"Manage employee records and organization details.", columns:["name","email","department","role"] },
  departments: { title:"Departments", endpoint:"/departments", description:"Organize teams and department ownership.", columns:["name","description","manager"] },
  attendance: { title:"Attendance", endpoint:"/attendance", description:"Track daily check-ins, check-outs and attendance history.", columns:["date","checkIn","checkOut","status"] },
  leaves: { title:"Leave requests", endpoint:"/leaves", description:"Submit requests and review leave decisions.", columns:["type","from","to","status"] }
};

export default function ModulePage({ module }) {
  const config = configs[module];
  const [items,setItems] = useState([]); const [loading,setLoading] = useState(true);
  const [error,setError] = useState(""); const [query,setQuery] = useState("");
  const [notice,setNotice] = useState("");
  const load = async () => { setLoading(true); setError(""); setNotice("");
    try { const {data}=await api.get(config.endpoint); const rows=Array.isArray(data)?data:(data.items||data.data||data[ module ]||[]); setItems(rows); }
    catch(err) { setItems([]); setError(err.response?.data?.message || `The ${module} API is not available yet. The frontend is ready to connect when the backend route is implemented.`); }
    finally { setLoading(false); }
  };
  useEffect(()=>{load();},[module]);
  const filtered=items.filter(item=>JSON.stringify(item).toLowerCase().includes(query.toLowerCase()));
  const label = key => key.replace(/([A-Z])/g," $1").replace(/^./,s=>s.toUpperCase());
  const value = (item,key) => { const raw=item?.[key]; if(raw && typeof raw==="object") return raw.name || raw.fullName || raw.email || "—"; return raw ?? "—"; };
  return <div className="stack-lg">
    <div className="module-intro"><div><div className="section-kicker">PEOPLE OPERATIONS</div><h2>{config.title}</h2><p className="muted">{config.description}</p></div><button className="outline-btn" onClick={load}><RefreshCw size={16}/> Refresh</button></div>
    <div className="panel table-panel"><div className="table-toolbar"><div className="search-box"><Search size={17}/><input placeholder={`Search ${module}…`} value={query} onChange={e=>setQuery(e.target.value)}/></div><span className="result-count">{items.length} records</span></div>
      {loading?<div className="empty-state">Loading {module}…</div>:error?<div className="module-error"><Info size={19}/><div><b>Backend endpoint not connected</b><p>{error}</p><small>Expected endpoint: <code>{config.endpoint}</code></small></div></div>:filtered.length===0?<div className="empty-state">No records found.</div>:
      <div className="table-scroll"><table><thead><tr>{config.columns.map(c=><th key={c}>{label(c)}</th>)}</tr></thead><tbody>{filtered.map((item,i)=><tr key={item._id||item.id||i}>{config.columns.map(c=><td key={c}>{value(item,c)}</td>)}</tr>)}</tbody></table></div>}
    </div>
    <div className="notice"><b>Next integration step</b><span>Once the matching Express route is available, this page will load its records from MongoDB through the configured API.</span></div>
  </div>;
}