import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const statusColors = {
  "To Do": "bg-slate-500/10 text-slate-300",
  "In Progress": "bg-blue-500/10 text-blue-300",
  Completed: "bg-emerald-500/10 text-emerald-300",
};

const priorityDots = {
  Low: "bg-emerald-400",
  Medium: "bg-amber-400",
  High: "bg-rose-400",
};

const priorityText = {
  Low: "text-emerald-400",
  Medium: "text-amber-400",
  High: "text-rose-400",
};

export default function TaskTable({ tasks, onDelete, onEdit }) {
  const [sortBy, setSortBy] = useState(null);
  const [asc, setAsc] = useState(true);

  const sorted = [...tasks].sort((a, b) => {
    if (!sortBy) return 0;
    const va = (a[sortBy] || "").toString().toLowerCase();
    const vb = (b[sortBy] || "").toString().toLowerCase();
    return asc ? va.localeCompare(vb) : vb.localeCompare(va);
  });

  const toggleSort = (key) => {
    if (sortBy === key) setAsc(!asc);
    else { setSortBy(key); setAsc(true); }
  };

  const SortIcon = ({ col }) => {
    if (sortBy !== col) {
      return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-0 group-hover:opacity-40"><polyline points="6 9 12 15 18 9"/></svg>;
    }
    return asc
      ? <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#818cf8" strokeWidth="2.5"><polyline points="18 15 12 9 6 15"/></svg>
      : <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#818cf8" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>;
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#1e293b] bg-[#141b2d]/80 shadow-lg">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1e293b]">
              {["title", "status", "priority", "dueDate"].map((col) => (
                <th
                  key={col}
                  onClick={() => toggleSort(col)}
                  className="group px-5 py-3.5 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500 cursor-pointer hover:text-indigo-400 transition-colors select-none"
                >
                  <div className="flex items-center gap-1.5">
                    {col === "dueDate" ? "Due Date" : col}
                    <SortIcon col={col} />
                  </div>
                </th>
              ))}
              <th className="px-5 py-3.5 text-right text-[11px] font-semibold uppercase tracking-wider text-slate-500 w-24">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1e293b]">
            <AnimatePresence mode="popLayout">
              {sorted.map((task, i) => (
                <motion.tr
                  key={task._id}
                  layout
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ type: "spring", stiffness: 300, damping: 28, delay: i * 0.03 }}
                  className="group/row transition-colors hover:bg-indigo-500/[0.03] cursor-default"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className={`w-2 h-2 rounded-full ${priorityDots[task.priority] || priorityDots.Medium} flex-shrink-0 shadow-sm`} />
                      <span className="text-sm font-medium text-slate-200 capitalize">{task.title}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border border-transparent ${statusColors[task.status] || statusColors["To Do"]}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${task.status === "Completed" ? "bg-emerald-400" : task.status === "In Progress" ? "bg-blue-400" : "bg-slate-500"}`} />
                      {task.status || "To Do"}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`text-sm font-medium ${priorityText[task.priority] || priorityText.Medium}`}>
                      {task.priority || "Medium"}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    {task.dueDate ? (
                      <span className="text-sm text-slate-500 flex items-center gap-1.5">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
                        {new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </span>
                    ) : (
                      <span className="text-sm text-slate-600">—</span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover/row:opacity-100 transition-all duration-150 translate-x-2 group-hover/row:translate-x-0">
                      {onEdit && (
                        <motion.button
                          whileHover={{ scale: 1.15, backgroundColor: "rgba(129,140,248,0.15)" }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => onEdit(task)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-300 transition-colors"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>
                        </motion.button>
                      )}
                      {onDelete && (
                        <motion.button
                          whileHover={{ scale: 1.15, backgroundColor: "rgba(251,113,133,0.15)" }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => onDelete(task._id)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-rose-300 transition-colors"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c0 1 2 1 2 2v2"/></svg>
                        </motion.button>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {tasks.length === 0 && (
        <div className="py-16 text-center">
          <div className="text-4xl mb-3 opacity-30">📋</div>
          <p className="text-slate-500 text-sm">No tasks yet. Create your first one!</p>
        </div>
      )}
    </div>
  );
}
