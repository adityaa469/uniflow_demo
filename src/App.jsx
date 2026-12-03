import { Navigate, Route, Routes } from "react-router-dom";
import PublicLayout from "./components/layout/PublicLayout";
import ProtectedRoute from "./routes/ProtectedRoute";
import Home from "./pages/public/Home";
import Login from "./pages/auth/Login";
import NotFound from "./pages/NotFound";
import Portal from "./pages/Portal";
import { useAuth } from "./context/AuthContext";
function LandingRedirect(){const {user}=useAuth();return <Navigate to={user?`/dashboard/${user.role}`:"/"} replace/>}
function RolePortal({role}){return <ProtectedRoute allowedRoles={[role]}><Portal role={role}/></ProtectedRoute>}
export default function App(){return <Routes><Route element={<PublicLayout/>}><Route path="/" element={<Home/>}/><Route path="/login" element={<Login/>}/></Route><Route path="/dashboard/admin/*" element={<RolePortal role="admin"/>}/><Route path="/dashboard/teacher/*" element={<RolePortal role="teacher"/>}/><Route path="/dashboard/student/*" element={<RolePortal role="student"/>}/><Route path="/dashboard" element={<LandingRedirect/>}/><Route path="*" element={<NotFound/>}/></Routes>}
