import { useMemo, useState } from "react";
import { Megaphone, Clock3, CheckCircle2, Users } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import StatCard from "../../components/common/StatCard";
import AnnouncementForm from "../../components/announcements/AnnouncementForm";
import AnnouncementTable from "../../components/announcements/AnnouncementTable";
import { useAnnouncements } from "../../context/AnnouncementContext";
import { useAuth } from "../../context/AuthContext";

export default function AdminDashboard() {
  const { announcements, createAnnouncement, updateStatus } = useAnnouncements();
  const { user } = useAuth();
  const [notice, setNotice] = useState("");
  const pending = announcements.filter((item) => item.status === "pending");
  const published = announcements.filter((item) => item.status === "published");
  function publish(form) {
    createAnnouncement(form, user, true);
    setNotice("Announcement published successfully.");
    setTimeout(() => setNotice(""), 3000);
  }
  return <><PageHeader title="Admin dashboard" description="Publish university updates and review teacher-submitted announcements." />
    <div className="stats-grid">
      <StatCard label="Total announcements" value={announcements.length} note="Across the portal" icon={Megaphone} tone="blue" />
      <StatCard label="Awaiting approval" value={pending.length} note="Teacher submissions" icon={Clock3} tone="orange" />
      <StatCard label="Published" value={published.length} note="Visible to everyone" icon={CheckCircle2} tone="green" />
      <StatCard label="User accounts" value="4" note="Demo directory" icon={Users} tone="purple" />
    </div>
    {notice && <div className="success-message">{notice}</div>}
    <div className="admin-work-grid"><section id="compose"><AnnouncementForm onSubmit={publish} submitLabel="Publish announcement" /></section><section className="content-panel approval-panel" id="approvals"><div className="panel-heading"><div><h2>Approval queue</h2><p>Review announcements submitted by teachers.</p></div><span className="pending-count">{pending.length} pending</span></div><AnnouncementTable items={pending} canReview onStatusChange={updateStatus} /></section></div>
    <section className="content-panel" id="announcements"><div className="panel-heading"><div><h2>Announcement history</h2><p>Recently submitted and published notices.</p></div></div><AnnouncementTable items={announcements} /></section>
  </>;
}