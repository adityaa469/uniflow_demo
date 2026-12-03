import { NavLink, useNavigate } from "react-router-dom";
import {
  Bell, LayoutDashboard, Megaphone, Users, Building2, ClipboardList,
  Settings, LogOut, GraduationCap, CalendarDays, ShieldCheck, Menu, X
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { roleLabels } from "../../data/users";

const menuByRole = {
  superadmin: [
    { label: "Overview", to: "/dashboard/superadmin", icon: LayoutDashboard },
    { label: "Users & roles", to: "/dashboard/superadmin#users", icon: Users },
    { label: "Departments", to: "/dashboard/superadmin#departments", icon: Building2 },
    { label: "Announcements", to: "/dashboard/superadmin#announcements", icon: Megaphone },
  ],
  admin: [
    { label: "Overview", to: "/dashboard/admin", icon: LayoutDashboard },
    { label: "Announcements", to: "/dashboard/admin#announcements", icon: Megaphone },
    { label: "Approval queue", to: "/dashboard/admin#approvals", icon: ClipboardList },
    { label: "Users", to: "/dashboard/admin#users", icon: Users },
  ],
  teacher: [
    { label: "Overview", to: "/dashboard/teacher", icon: LayoutDashboard },
    { label: "My announcements", to: "/dashboard/teacher#announcements", icon: Megaphone },
    { label: "Create announcement", to: "/dashboard/teacher#compose", icon: ClipboardList },
  ],
  student: [
    { label: "Overview", to: "/dashboard/student", icon: LayoutDashboard },
    { label: "Announcements", to: "/dashboard/student#announcements", icon: Bell },
    { label: "Events", to: "/dashboard/student#events", icon: CalendarDays },
  ],
};

export default function DashboardLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const links = menuByRole[user.role] || [];

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div className="dashboard-shell">
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <span className="brand-mark"><GraduationCap size={23} /></span>
          <span><strong>UniNotice</strong><small>Management Portal</small></span>
          <button className="icon-button mobile-close" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button>
        </div>
        <div className="sidebar-label">WORKSPACE</div>
        <nav className="sidebar-nav">
          {links.map(({ label, to, icon: Icon }) => (
            <NavLink key={label} to={to} end={to === `/dashboard/${user.role}`} className={({ isActive }) => `side-link ${isActive ? "active" : ""}`} onClick={() => setOpen(false)}>
              <Icon size={18} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-help"><ShieldCheck size={19} /><div><strong>Role-based access</strong><small>{roleLabels[user.role]}</small></div></div>
          <button className="side-link logout-link" onClick={handleLogout}><LogOut size={18} /> <span>Sign out</span></button>
        </div>
      </aside>
      {open && <button className="sidebar-scrim" onClick={() => setOpen(false)} aria-label="Close navigation" />}
      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <button className="icon-button mobile-menu" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
          <div className="breadcrumb">Workspace <span>/</span> {roleLabels[user.role]}</div>
          <div className="topbar-user">
            <div className="avatar">{user.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</div>
            <div><strong>{user.name}</strong><small>{roleLabels[user.role]}</small></div>
          </div>
        </header>
        <div className="dashboard-content">{children}</div>
      </main>
    </div>
  );
}