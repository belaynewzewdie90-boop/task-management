import { motion } from "framer-motion";

const statusColors = {
  "To Do": {
    bg: "bg-slate-500/10 text-slate-300 border-slate-500/20",
    dot: "bg-slate-400",
  },
  "In Progress": {
    bg: "bg-blue-500/10 text-blue-300 border-blue-500/20",
    dot: "bg-blue-400",
  },
  Completed: {
    bg: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
    dot: "bg-emerald-400",
  },
};

const priorityAccents = {
  Low: {
    border: "border-l-emerald-500/50",
    glow: "shadow-emerald-500/5",
    text: "text-emerald-400",
  },
  Medium: {
    border: "border-l-amber-500/50",
    glow: "shadow-amber-500/5",
    text: "text-amber-400",
  },
  High: {
    border: "border-l-rose-500/50",
    glow: "shadow-rose-500/5",
    text: "text-rose-400",
  },
};

export default function TaskCard({ task, onDelete, onEdit, index = 0 }) {
  const s = statusColors[task.status] || statusColors["To Do"];
  const p = priorityAccents[task.priority] || priorityAccents.Medium;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16, scale: 0.96 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 24,
        delay: index * 0.05,
      }}
      whileHover={{
        y: -6,
        scale: 1.02,
        borderColor: "#6366f1",
        boxShadow: "0 24px 48px -12px rgba(99, 102, 241, 0.25)",
      }}
      whileTap={{ scale: 0.98 }}
      className={`group relative bg-[#141b2d] rounded-2xl border border-[#1e293b] shadow-lg 
                  cursor-pointer overflow-hidden transition-colors duration-200
                  border-l-[5px] ${p.border}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
      <div className="absolute -inset-x-4 -top-4 h-20 bg-gradient-to-b from-indigo-500/[0.03] to-transparent pointer-events-none" />

      <div className="relative p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-[15px] font-semibold text-slate-200 leading-snug flex-1 capitalize tracking-tight">
            {task.title}
          </h3>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-2 group-hover:translate-x-0">
            {onEdit && (
              <motion.button
                whileHover={{ scale: 1.15, backgroundColor: "rgba(129,140,248,0.15)" }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => { e.stopPropagation(); onEdit(task); }}
                className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-300 transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>
              </motion.button>
            )}
            {onDelete && (
              <motion.button
                whileHover={{ scale: 1.15, backgroundColor: "rgba(251,113,133,0.15)" }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => { e.stopPropagation(); onDelete(task._id); }}
                className="p-1.5 rounded-lg text-slate-500 hover:text-rose-300 transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
              </motion.button>
            )}
          </div>
        </div>

        {task.description && (
          <p className="text-sm text-slate-400 leading-relaxed mb-4 line-clamp-2">
            {task.description}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-2.5">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${s.bg}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
            {task.status || "To Do"}
          </span>

          {task.dueDate && (
            <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
              {new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            </span>
          )}

          {task.priority && (
            <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${p.text}`}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
              {task.priority}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
