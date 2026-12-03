import { Check, X, Clock3 } from "lucide-react";

export default function AnnouncementTable({ items, canReview = false, onStatusChange }) {
  if (!items.length) return <div className="empty-state"><div className="empty-icon"><Clock3 /></div><strong>Nothing to show yet</strong><p>New announcements will appear here.</p></div>;
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead><tr><th>Announcement</th><th>Category</th><th>Submitted by</th><th>Date</th><th>Status</th>{canReview && <th>Action</th>}</tr></thead>
        <tbody>{items.map((item) => (
          <tr key={item.id}>
            <td><strong>{item.title}</strong><small className="table-subtitle">{item.summary}</small></td>
            <td>{item.category}</td><td>{item.author}</td><td>{new Date(`${item.date}T00:00:00`).toLocaleDateString()}</td>
            <td><span className={`status-pill ${item.status}`}>{item.status}</span></td>
            {canReview && <td><div className="table-actions">
              {item.status === "pending" && <><button className="mini-action approve" onClick={() => onStatusChange(item.id, "published")} title="Approve"><Check size={16} /></button><button className="mini-action reject" onClick={() => onStatusChange(item.id, "rejected")} title="Reject"><X size={16} /></button></>}
            </div></td>}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}