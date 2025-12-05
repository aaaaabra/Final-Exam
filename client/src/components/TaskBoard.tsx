import { useMemo } from 'react';
import TaskCard from './TaskCard';
import type { TaskRecord, TaskStatus } from '../types';

interface TaskBoardProps {
  tasks: TaskRecord[];
  onUpdate: (id: string, updates: Partial<TaskRecord>) => void;
  onDelete: (id: string) => void;
}

const columns: { key: TaskStatus; label: string }[] = [
  { key: 'todo', label: 'Backlog' },
  { key: 'in_progress', label: 'Practice' },
  { key: 'live', label: 'Game Day' },
  { key: 'done', label: 'Highlights' },
];

const TaskBoard = ({ tasks, onUpdate, onDelete }: TaskBoardProps) => {
  const grouped = useMemo(() => {
    return columns.reduce<Record<TaskStatus, TaskRecord[]>>(
      (acc, column) => ({ ...acc, [column.key]: tasks.filter((task) => task.status === column.key) }),
      {
        todo: [],
        in_progress: [],
        live: [],
        done: [],
      }
    );
  }, [tasks]);

  return (
    <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
      {columns.map((column) => (
        <section key={column.key} className="glass" style={{ padding: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <h4 style={{ margin: 0 }}>{column.label}</h4>
            <span className="pill">{grouped[column.key].length}</span>
          </div>
          <div className="grid">
            {grouped[column.key].map((task) => (
              <TaskCard key={task._id || task.offlineId} task={task} onUpdate={onUpdate} onDelete={onDelete} />
            ))}
            {!grouped[column.key].length && (
              <p style={{ opacity: 0.6, fontSize: '0.9rem' }}>No plays yet.</p>
            )}
          </div>
        </section>
      ))}
    </div>
  );
};

export default TaskBoard;


