import { useState, useEffect, useCallback, useRef } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "../api/taskService";

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const fetchId = useRef(0);

  useEffect(() => {
    const id = ++fetchId.current;
    getTasks()
      .then((res) => { if (id === fetchId.current) setTasks(res.data); })
      .catch((err) => { if (id === fetchId.current) setError(err.message); })
      .finally(() => { if (id === fetchId.current) setLoading(false); });
  }, []);

  const refreshTasks = useCallback(() => {
    const id = ++fetchId.current;
    setLoading(true);
    setError(null);
    getTasks()
      .then((res) => { if (id === fetchId.current) setTasks(res.data); })
      .catch((err) => { if (id === fetchId.current) setError(err.message); })
      .finally(() => { if (id === fetchId.current) setLoading(false); });
  }, []);

  const addTask = useCallback(async (data) => {
    try {
      setSubmitting(true);
      setError(null);
      const res = await createTask(data);
      setTasks((prev) => [...prev, res.data]);
      return res.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setSubmitting(false);
    }
  }, []);

  const editTask = useCallback(async (id, data) => {
    try {
      setSubmitting(true);
      setError(null);
      const res = await updateTask(id, data);
      setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
      return res.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setSubmitting(false);
    }
  }, []);

  const removeTask = useCallback(async (id) => {
    const prev = tasks;
    setTasks((p) => p.filter((t) => t._id !== id));
    try {
      setError(null);
      await deleteTask(id);
    } catch (err) {
      setTasks(prev);
      setError(err.message);
      throw err;
    }
  }, [tasks]);

  return { tasks, loading, error, submitting, refreshTasks, addTask, editTask, removeTask };
}
