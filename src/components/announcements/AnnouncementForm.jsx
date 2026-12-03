import { useState } from "react";
import { Send } from "lucide-react";

const emptyForm = { title: "", summary: "", category: "Academic", audience: "All Students", priority: "Normal" };

export default function AnnouncementForm({ onSubmit, submitLabel = "Submit for approval" }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (form.title.trim().length < 5 || form.summary.trim().length < 15) {
      setError("Add a clear title and a description of at least 15 characters.");
      return;
    }
    onSubmit(form);
    setForm(emptyForm);
    setError("");
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <div className="form-card-heading"><div><h3>Create announcement</h3><p>Share an update with the university community.</p></div><span className="form-step">NEW</span></div>
      <label>Announcement title<input name="title" value={form.title} onChange={update} placeholder="e.g. Semester examination routine" required /></label>
      <label>Description<textarea name="summary" value={form.summary} onChange={update} rows="4" placeholder="Write the announcement details..." required /></label>
      <div className="form-grid">
        <label>Category<select name="category" value={form.category} onChange={update}><option>Academic</option><option>Examination</option><option>Event</option><option>General</option><option>Urgent</option></select></label>
        <label>Audience<select name="audience" value={form.audience} onChange={update}><option>All Students</option><option>Everyone</option><option>IT Students</option><option>Teachers</option><option>Administration</option></select></label>
      </div>
      <label>Priority<select name="priority" value={form.priority} onChange={update}><option>Normal</option><option>High</option></select></label>
      {error && <p className="form-error">{error}</p>}
      <button className="button button-primary" type="submit"><Send size={16} /> {submitLabel}</button>
    </form>
  );
}