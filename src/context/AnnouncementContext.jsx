import { createContext, useContext, useMemo, useState } from "react";
import { initialAnnouncements } from "../data/announcements";

const AnnouncementContext = createContext(null);

function readAnnouncements() {
  try {
    const saved = localStorage.getItem("uni_announcements");
    return saved ? JSON.parse(saved) : initialAnnouncements;
  } catch { return initialAnnouncements; }
}

export function AnnouncementProvider({ children }) {
  const [announcements, setAnnouncements] = useState(readAnnouncements);

  function save(next) {
    setAnnouncements(next);
    localStorage.setItem("uni_announcements", JSON.stringify(next));
  }

  function createAnnouncement(form, user, publishDirectly = false) {
    const item = {
      id: `a${Date.now()}`,
      ...form,
      author: user.name,
      department: user.department || "All Departments",
      date: new Date().toISOString().slice(0, 10),
      status: publishDirectly ? "published" : "pending",
    };
    save([item, ...announcements]);
    return item;
  }

  function updateStatus(id, status) {
    save(announcements.map((item) => item.id === id ? { ...item, status } : item));
  }

  const value = useMemo(() => ({ announcements, createAnnouncement, updateStatus }), [announcements]);
  return <AnnouncementContext.Provider value={value}>{children}</AnnouncementContext.Provider>;
}

export function useAnnouncements() {
  const context = useContext(AnnouncementContext);
  if (!context) throw new Error("useAnnouncements must be used inside AnnouncementProvider");
  return context;
}