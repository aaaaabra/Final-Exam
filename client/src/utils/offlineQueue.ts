import { get, set } from 'idb-keyval';
import type { TaskRecord } from '../types';

const KEY = 'playbook-offline-outbox';

const readQueue = async () => {
  const stored = await get<TaskRecord[]>(KEY);
  return stored ?? [];
};

export const addOfflineTask = async (task: TaskRecord) => {
  const queue = await readQueue();
  queue.unshift(task);
  await set(KEY, queue);
  return queue;
};

export const clearOfflineTasks = async () => set(KEY, []);

export const getOfflineTasks = async () => readQueue();


