import { CalendarDays, ArrowUpRight, UserRound } from "lucide-react";

export default function AnnouncementCard({ item, compact = false }) {
  return (
    <article className={`announcement-card ${compact ? "compact" : ""}`}>
      <div className="announcement-card-top">
        <span className={`category-tag ${item.category.toLowerCase()}`}>{item.category}</span>
        {item.priority === "High" && <span className="priority-tag">Important</span>}
      </div>
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      <div className="announcement-meta">
        <span><CalendarDays size={14} /> {new Date(`${item.date}T00:00:00`).toLocaleDateString()}</span>
        <span><UserRound size={14} /> {item.author}</span>
      </div>
      {!compact && <div className="announcement-card-bottom"><span>{item.audience}</span><ArrowUpRight size={16} /></div>}
    </article>
  );
}