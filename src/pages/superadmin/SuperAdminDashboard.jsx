import { useMemo } from "react";
import { Users, Building2, Megaphone, ShieldCheck } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import StatCard from "../../components/common/StatCard";
import AnnouncementTable from "../../components/announcements/AnnouncementTable";
import { useAnnouncements } from "../../context/AnnouncementContext";
import { demoUsers } from "../../data/users";

export default function SuperAdminDashboard() {
  const { announcements, updateStatus } = useAnnouncements();
  const pending = announcements.filter((item) => item.status === "pending");
  const stats = [
    { label: "Total users", value: demoUsers.length, note: "Across all roles", icon: Users, tone: "blue" },
    { label: "Departments", value: 4, note: "Academic units", icon: Building2, tone: "purple" },
    { label: "Announcements", value: announcements.length, note: "All system records", icon: Megaphone, tone: "green" },
    { label: "Pending review", value: pending.length, note: "Awaiting admin action", icon: ShieldCheck, tone: "orange" },
  ];
  return <><PageHeader title="System overview" description="Monitor university communication and manage the portal at a glance." /><div className="stats-grid">{stats.map((stat) => <StatCard key={stat.label} {...stat} />)}</div>
    <section className="content-panel" id="announcements"><div className="panel-heading"><div><h2>All announcements</h2><p>System-wide announcement activity and status.</p></div><span className="panel-count">{announcements.length} total</span></div><AnnouncementTable items={announcements} canReview onStatusChange={updateStatus} /></section>
    <div className="two-column-panels"><section className="content-panel" id="users"><div className="panel-heading"><div><h2>User accounts</h2><p>Demo user directory by role.</p></div></div>{demoUsers.map((user) => <div className="user-row" key={user.id}><span className="avatar">{user.name.split(" ").map((part) => part[0]).slice(0,2).join("")}</span><div><strong>{user.name}</strong><small>{user.email}</small></div><span className="role-label">{user.role}</span></div>)}</section>
    <section className="content-panel" id="departments"><div className="panel-heading"><div><h2>Departments</h2><p>Academic units in the portal.</p></div></div>{["Information Technology","Education","Management","Science"].map((name) => <div className="department-row" key={name}><Building2 size={17} /><strong>{name}</strong><span>Active</span></div>)}</section></div>
  </>;
}