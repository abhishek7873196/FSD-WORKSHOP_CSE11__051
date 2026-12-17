import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import AppLayout from "./components/AppLayout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ModulePage from "./pages/ModulePage";

export default function App() {
  const { user } = useAuth();
  return <Routes>
    <Route path="/login" element={user?<Navigate to="/dashboard" replace/>:<Login/>}/>
    <Route path="/register" element={user?<Navigate to="/dashboard" replace/>:<Register/>}/>
    <Route element={<ProtectedRoute/>}>
      <Route element={<AppLayout/>}>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/employees" element={<ModulePage module="employees"/>}/>
        <Route path="/departments" element={<ModulePage module="departments"/>}/>
        <Route path="/attendance" element={<ModulePage module="attendance"/>}/>
        <Route path="/leaves" element={<ModulePage module="leaves"/>}/>
      </Route>
    </Route>
    <Route path="*" element={<Navigate to={user?"/dashboard":"/login"} replace/>}/>
  </Routes>;
}