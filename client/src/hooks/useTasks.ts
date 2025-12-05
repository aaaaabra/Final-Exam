import { useEffect, useMemo, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { api } from '../api/http';
import type { TaskPriority, TaskRecord, TaskStatus } from '../types';
import { useAuth } from '../context/AuthContext';
import { addOfflineTask, clearOfflineTasks, getOfflineTasks } from '../utils/offlineQueue';

const wsTarget =
  import.meta.env.VITE_API_URL ||
  (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:4000');

interface TaskInput {
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string;
  tags?: string[];
}

export const useTasks = () => {
  const { token } = useAuth();
  const [tasks, setTasks] = useState<TaskRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [offlineQueue, setOfflineQueue] = useState<TaskRecord[]>([]);
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const socketRef = useRef<Socket | null>(null);

  const fetchTasks = async () => {
    if (!token) {
      setTasks([]);
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const { data } = await api.get<{ tasks: TaskRecord[] }>('/api/tasks');
      setTasks(data.tasks);
      setError(null);
    } catch (err) {
      console.error(err);
      setError('Unable to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const loadOfflineQueue = async () => {
    const queue = await getOfflineTasks();
    setOfflineQueue(queue);
  };

  useEffect(() => {
    loadOfflineQueue();
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [token]);

  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  useEffect(() => {
    if (!token) {
      socketRef.current?.disconnect();
      return;
    }
    const socket = io(wsTarget, {
      transports: ['websocket'],
      auth: { token },
    });
    socketRef.current = socket;

    socket.on('task:created', (task: TaskRecord) => {
      setTasks((prev) => {
        const exists = prev.find((t) => (t._id && t._id === task._id) || t.offlineId === task.offlineId);
        if (exists) return prev;
        return [task, ...prev];
      });
    });

    socket.on('task:updated', (task: TaskRecord) => {
      setTasks((prev) => prev.map((t) => (t._id === task._id ? task : t)));
    });

    socket.on('task:deleted', ({ id }: { id: string }) => {
      setTasks((prev) => prev.filter((t) => t._id !== id));
    });

    return () => {
      socket.disconnect();
    };
  }, [token]);

  const createTask = async (input: TaskInput) => {
    try {
      const { data } = await api.post<{ task: TaskRecord }>('/api/tasks', input);
      setTasks((prev) => [data.task, ...prev]);
      return { offline: false, task: data.task };
    } catch (err) {
      console.warn('Offline mode, caching task', err);
      const offlineId = typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : `${Date.now()}`;
      const offlineTask: TaskRecord = {
        ...input,
        offlineId,
        status: input.status ?? 'todo',
        priority: input.priority ?? 'medium',
        isOffline: true,
      };
      const queue = await addOfflineTask(offlineTask);
      setOfflineQueue(queue);
      setTasks((prev) => [offlineTask, ...prev]);
      return { offline: true, task: offlineTask };
    }
  };

  const updateTask = async (id: string, updates: Partial<TaskInput>) => {
    const { data } = await api.put<{ task: TaskRecord }>(`/api/tasks/${id}`, updates);
    setTasks((prev) => prev.map((task) => (task._id === id ? data.task : task)));
    return data.task;
  };

  const deleteTask = async (id: string) => {
    await api.delete(`/api/tasks/${id}`);
    setTasks((prev) => prev.filter((task) => task._id !== id));
  };

  const syncOffline = async () => {
    const queue = await getOfflineTasks();
    if (!queue.length) return [];
    const { data } = await api.post<{ synced: Array<{ offlineId: string; persistedId: string }> }>(
      '/api/tasks/sync/offline',
      { outbox: queue }
    );
    await clearOfflineTasks();
    setOfflineQueue([]);
    fetchTasks();
    return data.synced;
  };

  useEffect(() => {
    if (isOnline && token && offlineQueue.length) {
      syncOffline().catch((err) => console.error('Sync failed', err));
    }
  }, [isOnline, token, offlineQueue.length]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const breakdown: Record<TaskStatus, number> = {
      todo: 0,
      in_progress: 0,
      live: 0,
      done: 0,
    };
    const priorities: Record<TaskPriority, number> = {
      low: 0,
      medium: 0,
      high: 0,
    };

    tasks.forEach((task) => {
      breakdown[task.status] = (breakdown[task.status] || 0) + 1;
      priorities[task.priority] = (priorities[task.priority] || 0) + 1;
    });

    return { total, breakdown, priorities };
  }, [tasks]);

  return {
    tasks,
    loading,
    error,
    createTask,
    updateTask,
    deleteTask,
    stats,
    offlineQueue,
    syncOffline,
    isOnline,
  };
};


