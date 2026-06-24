import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const spring = { type: "spring", stiffness: 400, damping: 28 };

export default function TaskForm({ onSubmit, submitting = false }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", status: "To Do", priority: "Medium", dueDate: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = "Title is required";
    if (!form.description.trim()) errs.description = "Description is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      await onSubmit(form);
      setForm({ title: "", description: "", status: "To Do", priority: "Medium", dueDate: "" });
      setErrors({});
      setOpen(false);
    } catch (err) {
      setErrors({ title: err.message || "Failed to create task" });
    }
  };

  const shake = errors.title || errors.description;

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.08, boxShadow: "0 0 30px rgba(129,140,248,0.35)" }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setOpen(true)}
        className="fixed bottom-8 right-8 z-40 bg-gradient-to-br from-indigo-500 to-violet-600 text-white 
                   p-4 rounded-full shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40
                   transition-shadow duration-300"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-float">
          <line x1="12" x2="12" y1="5" y2="19"/><line x1="5" x2="19" y1="12" y2="12"/>
        </svg>
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={spring}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <motion.form
                onSubmit={handleSubmit}
                onClick={(e) => e.stopPropagation()}
                animate={shake ? { x: [0, -6, 6, -6, 6, 0] } : {}}
                transition={{ duration: 0.35 }}
                className="w-full max-w-lg bg-[#0f172a] rounded-3xl border border-[#1e293b] shadow-2xl shadow-indigo-500/5 overflow-hidden"
              >
                <div className="relative bg-gradient-to-r from-indigo-600/20 via-violet-600/10 to-transparent px-6 py-5 border-b border-[#1e293b]">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM2MzY2ZjEiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
                  <h2 className="text-lg font-semibold text-slate-200 flex items-center gap-2.5 relative">
                    <span className="w-7 h-7 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#818cf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                    </span>
                    New Task
                  </h2>
                  <motion.button
                    whileHover={{ rotate: 90, color: "#f1f5f9" }}
                    whileTap={{ scale: 0.9 }}
                    type="button"
                    onClick={() => setOpen(false)}
                    className="absolute top-4 right-4 text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
                  </motion.button>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1.5 tracking-wide">Title</label>
                    <input
                      type="text"
                      placeholder="What needs to be done?"
                      value={form.title}
                      onChange={(e) => { setForm({ ...form, title: e.target.value }); setErrors({ ...errors, title: undefined }); }}
                      className={`w-full px-4 py-2.5 rounded-xl border ${
                        errors.title
                          ? "border-rose-500/50 ring-1 ring-rose-500/20"
                          : "border-[#1e293b] focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/15"
                      } bg-[#0b1120] text-slate-200 placeholder-slate-500 outline-none transition-all duration-200 text-sm`}
                    />
                    {errors.title && <p className="text-xs text-rose-400 mt-1.5">{errors.title}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1.5 tracking-wide">Description</label>
                    <textarea
                      rows={3}
                      placeholder="Add details..."
                      value={form.description}
                      onChange={(e) => { setForm({ ...form, description: e.target.value }); setErrors({ ...errors, description: undefined }); }}
                      className={`w-full px-4 py-2.5 rounded-xl border ${
                        errors.description
                          ? "border-rose-500/50 ring-1 ring-rose-500/20"
                          : "border-[#1e293b] focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/15"
                      } bg-[#0b1120] text-slate-200 placeholder-slate-500 outline-none transition-all duration-200 text-sm resize-none`}
                    />
                    {errors.description && <p className="text-xs text-rose-400 mt-1.5">{errors.description}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-1.5 tracking-wide">Status</label>
                      <select
                        value={form.status}
                        onChange={(e) => setForm({ ...form, status: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-[#1e293b] bg-[#0b1120] text-slate-200 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/15 outline-none transition-all duration-200 text-sm"
                      >
                        <option>To Do</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-1.5 tracking-wide">Priority</label>
                      <select
                        value={form.priority}
                        onChange={(e) => setForm({ ...form, priority: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-[#1e293b] bg-[#0b1120] text-slate-200 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/15 outline-none transition-all duration-200 text-sm"
                      >
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1.5 tracking-wide">Due Date</label>
                    <input
                      type="date"
                      value={form.dueDate}
                      onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#1e293b] bg-[#0b1120] text-slate-200 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/15 outline-none transition-all duration-200 text-sm [color-scheme:dark]"
                    />
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <motion.button
                    whileHover={{ scale: 1.01, boxShadow: "0 0 30px rgba(129,140,248,0.2)" }}
                    whileTap={{ scale: 0.98 }}
                    disabled={submitting}
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white 
                               font-semibold text-sm shadow-lg shadow-indigo-500/15 hover:shadow-indigo-500/30
                               disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200
                               flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="animate-spin"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                    )}
                    {submitting ? "Creating..." : "Create Task"}
                  </motion.button>
                </div>
              </motion.form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
