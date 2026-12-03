import { useMemo, useState } from "react";
import { Megaphone, Clock3, CheckCircle2 } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import StatCard from "../../components/common/StatCard";
import AnnouncementForm from "../../components/announcements/AnnouncementForm";
import AnnouncementTable from "../../components/announcements/AnnouncementTable";
import { useAnnouncements } from "../../context/AnnouncementContext";
import { useAuth } from "../../context/AuthContext";

export default function TeacherDashboard() {
  const { announcements, createAnnouncement } = useAnnouncements();
  const { user } = useAuth();
  const mine = announcements.filter((item) => item.author === user.name);
  const pending = mine.filter((item) => item.status === "pending");
  const published = mine.filter((item) => item.status === "published");
  const [notice, setNotice] = useState("");
  function submit(form) {
    createAnnouncement(form, user, false);
    setNotice("Your announcement has been submitted to the Admin for approval.");
    setTimeout(() => setNotice(""), 3500);
  }
  return <><PageHeader title="Teacher workspace" description="Create academic updates and submit them for administrative approval." />
    <div className="stats-grid">
      <StatCard label="My announcements" value={mine.length} note="Total submissions" icon={Megaphone} tone="blue" />
      <StatCard label="Pending approval" value={pending.length} note="Waiting for Admin" icon={Clock3} tone="orange" />
      <StatCard label="Published" value={published.length} note="Visible on homepage" icon={CheckCircle2} tone="green" />
    </div>
    {notice && <div className="success-message">{notice}</div>}
    <div className="teacher-work-grid"><section id="compose"><AnnouncementForm onSubmit={submit} submitLabel="Submit for approval" /></section><section className="content-panel" id="announcements"><div className="panel-heading"><div><h2>My submissions</h2><p>Track the status of your announcements.</p></div></div><AnnouncementTable items={mine} /></section></div>
    <div className="info-banner"><Clock3 size={19} /><div><strong>Approval process</strong><p>All teacher announcements are reviewed by an Admin before they appear on the public homepage.</p></div></div>
  </>;
}