import { useMemo, useState } from "react";
import { Bell, CalendarDays, Search } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import AnnouncementCard from "../../components/announcements/AnnouncementCard";
import { useAnnouncements } from "../../context/AnnouncementContext";

export default function StudentDashboard() {
  const { announcements } = useAnnouncements();
  const [search, setSearch] = useState("");
  const published = announcements.filter((item) => item.status === "published");
  const visible = published.filter((item) => `${item.title} ${item.summary} ${item.category}`.toLowerCase().includes(search.toLowerCase()));
  return <><PageHeader title="Student dashboard" description="Your space for academic notices, examination updates and campus events." />
    <div className="student-welcome"><div><span className="eyebrow">YOUR UNIVERSITY, YOUR UPDATES</span><h2>Good to see you!</h2><p>Here are the latest updates from your university.</p></div><div className="student-welcome-icon"><Bell size={30} /></div></div>
    <div className="stats-grid student-stats"><article className="stat-card"><div className="stat-icon blue"><Bell size={20} /></div><div className="stat-label">Published notices</div><div className="stat-value">{published.length}</div><div className="stat-note">Available to view</div></article><article className="stat-card"><div className="stat-icon purple"><CalendarDays size={20} /></div><div className="stat-label">Upcoming events</div><div className="stat-value">{published.filter((item) => item.category === "Event").length}</div><div className="stat-note">Campus activities</div></article></div>
    <section className="content-panel" id="announcements"><div className="panel-heading"><div><h2>University announcements</h2><p>All currently published university notices.</p></div></div><div className="search-field dashboard-search"><Search size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search notices..." /></div>
      {visible.length ? <div className="announcement-grid student-announcement-grid">{visible.map((item) => <AnnouncementCard key={item.id} item={item} />)}</div> : <div className="empty-state"><strong>No matching announcements</strong><p>Try another keyword.</p></div>}
    </section>
  </>;
}