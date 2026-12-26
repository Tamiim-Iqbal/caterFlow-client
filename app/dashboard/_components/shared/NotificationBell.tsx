"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bell } from "lucide-react";
import { api } from "@/lib/api/home/client";

type Note = { _id: string; message: string; read: boolean; createdAt: string };

export default function NotificationBell() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const load = () => api<Note[]>("/notifications").then(setNotes).catch(() => {});
    load();
    const timer = setInterval(load, 30000);
    return () => clearInterval(timer);
  }, []);

  const unread = notes.filter((n) => !n.read).length;
  const toggle = () => {
    setOpen(!open);
    if (open && unread) {
      api("/notifications/read", "PATCH")
        .then(() => setNotes((list) => list.map((n) => ({ ...n, read: true }))))
        .catch(() => {});
    }
  };

  return (
    <div className="relative">
      <button onClick={toggle} aria-label={`Notifications, ${unread} unread`} aria-expanded={open}
        className="relative flex size-10 cursor-pointer items-center justify-center rounded-xl hover:bg-primary-soft">
        <Bell size={19} />
        {unread > 0 && <span className="absolute right-1 top-1 rounded-full bg-primary px-1.5 text-[10px] font-bold text-primary-foreground">{unread}</span>}
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="absolute right-0 top-12 max-h-80 w-72 space-y-2 overflow-y-auto rounded-2xl border border-border bg-card p-2 shadow-lg">
            {!notes.length && <li className="p-3 text-sm text-muted-foreground">No notifications yet.</li>}
            {notes.map((n) => (
              <li key={n._id} className={`rounded-xl p-3 text-sm ${n.read ? "bg-muted/50" : "bg-primary-soft"}`}>
                {n.message}
                <p className="text-xs text-muted-foreground">{new Date(n.createdAt).toLocaleString()}</p>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}