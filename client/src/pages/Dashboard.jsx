import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTasks } from "../hooks/useTasks";
import TaskCard from "../Components/TaskCard";
import TaskForm from "../Components/TaskForm";
import TaskTable from "../Components/TaskTable";

function SkeletonCard() {
  return (
    <div className="bg-[#141b2d] rounded-2xl border border-[#1e293b] p-5 space-y-3 overflow-hidden">
      <div className="h-4 w-3/4 rounded-lg bg-[#1e293b] animate-pulse" />
      <div className="h-3 w-full rounded-lg bg-[#1a2340] animate-pulse" />
      <div className="h-3 w-1/2 rounded-lg bg-[#1a2340] animate-pulse" />
      <div className="flex gap-2 pt-1">
        <div className="h-5 w-16 rounded-full bg-[#1e293b] animate-pulse" />
        <div className="h-5 w-14 rounded-full bg-[#1a2340] animate-pulse" />
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { tasks, loading, error, submitting, addTask, removeTask } = useTasks();
  const [view, setView] = useState("cards");

  const completedCount = tasks.filter((t) => t.status === "Completed").length;
  const inProgressCount = tasks.filter((t) => t.status === "In Progress").length;

  const stats = [
    { label: "Total Tasks", value: tasks.length, color: "from-indigo-400 to-violet-500", glow: "shadow-indigo-500/10", icon: "list" },
    { label: "In Progress", value: inProgressCount, color: "from-blue-400 to-cyan-400", glow: "shadow-blue-500/10", icon: "loader" },
    { label: "Completed", value: completedCount, color: "from-emerald-400 to-green-400", glow: "shadow-emerald-500/10", icon: "check" },
  ];

  const StatIcon = ({ type }) => {
    if (type === "list") return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/></svg>;
    if (type === "loader") return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="animate-spin"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>;
    return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="mb-10"
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="text-3xl sm:text-4xl font-extrabold tracking-tight"
              >
                <span className="bg-gradient-to-r from-slate-100 via-indigo-300 to-violet-300 bg-clip-text text-transparent">
                  Task Dashboard
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-slate-500 text-sm mt-1"
              >
                Manage and track your tasks effortlessly
              </motion.p>
            </div>

            <div className="flex items-center gap-1.5 bg-[#141b2d] rounded-2xl border border-[#1e293b] p-1 shadow-lg">
              {[
                { key: "cards", icon: "grid" },
                { key: "table", icon: "table" },
              ].map(({ key, icon }) => (
                <motion.button
                  key={key}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setView(key)}
                  className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-1.5 ${
                    view === key ? "text-white" : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  {view === key && (
                    <motion.div
                      layoutId="view-bg"
                      className="absolute inset-0 bg-gradient-to-r from-indigo-500/30 to-violet-500/30 rounded-xl border border-indigo-500/20"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {icon === "grid" ? (
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/></svg>
                    ) : (
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" x2="21" y1="6" y2="6"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="3" x2="21" y1="18" y2="18"/></svg>
                    )}
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="grid grid-cols-3 gap-3 sm:gap-4 mb-10"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.08, type: "spring", stiffness: 260, damping: 24 }}
              whileHover={{
                y: -4,
                borderColor: "#6366f1",
                boxShadow: "0 20px 40px -12px rgba(99, 102, 241, 0.2)",
              }}
              className={`relative bg-[#141b2d] rounded-2xl border border-[#1e293b] p-4 sm:p-5 overflow-hidden group cursor-default transition-colors duration-200 ${stat.glow}`}
            >
              <div className={`absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 rounded-full bg-gradient-to-br ${stat.color} opacity-[0.04] group-hover:opacity-[0.08] transition-opacity duration-500`} />
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
              <div className="relative flex items-start justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                    {stat.label}
                  </p>
                  <motion.p
                    key={stat.value}
                    initial={{ scale: 1.3, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className={`text-2xl sm:text-3xl font-extrabold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                  >
                    {stat.value}
                  </motion.p>
                </div>
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-lg shadow-indigo-500/10`}>
                  <StatIcon type={stat.icon} />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center gap-3 text-sm text-rose-300"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
            <span>{error}</span>
          </motion.div>
        )}

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="skeleton"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <SkeletonCard key={i} />
              ))}
            </motion.div>
          ) : tasks.length === 0 && !error ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center py-20"
            >
              <motion.div
                animate={{ y: [0, -6, 0], opacity: [0.3, 0.6, 0.3] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="text-6xl mb-4"
              >
                ✨
              </motion.div>
              <h3 className="text-lg font-semibold text-slate-300 mb-1">No tasks yet</h3>
              <p className="text-sm text-slate-500 mb-6">Create your first task to get started</p>
            </motion.div>
          ) : view === "cards" ? (
            <motion.div
              key="cards"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              <AnimatePresence>
                {tasks.map((task, i) => (
                  <TaskCard key={task._id} task={task} index={i} onDelete={removeTask} />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="table"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
            >
              <TaskTable tasks={tasks} onDelete={removeTask} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <TaskForm onSubmit={addTask} submitting={submitting} />
    </div>
  );
}
