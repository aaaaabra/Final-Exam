import { useState } from 'react';
import type { FormEvent } from 'react';
import type { TaskPriority, TaskStatus } from '../types';

interface TaskComposerProps {
  onSubmit: (body: {
    title: string;
    description?: string;
    status: TaskStatus;
    priority: TaskPriority;
    dueDate?: string;
    tags?: string[];
  }) => Promise<unknown>;
}

const defaultState = {
  title: '',
  description: '',
  status: 'todo' as TaskStatus,
  priority: 'medium' as TaskPriority,
  dueDate: '',
  tags: '',
};

const TaskComposer = ({ onSubmit }: TaskComposerProps) => {
  const [form, setForm] = useState(defaultState);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!form.title) return;
    setSubmitting(true);
    try {
      await onSubmit({
        title: form.title,
        description: form.description,
        status: form.status,
        priority: form.priority,
        dueDate: form.dueDate,
        tags: form.tags
          ? form.tags
              .split(',')
              .map((tag) => tag.trim())
              .filter(Boolean)
          : [],
      });
      setMessage('Play added to the board!');
      setForm({ ...defaultState });
    } catch (error: any) {
      setMessage(error?.response?.data?.message || 'Unable to add task');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="glass grid" style={{ padding: '1.5rem' }} onSubmit={handleSubmit}>
      <h3>Create a Play</h3>
      <input
        className="input"
        placeholder="Give your play a title"
        value={form.title}
        onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
        required
      />
      <textarea
        className="input"
        placeholder="Scouting report, matchups, or motivation"
        value={form.description}
        onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
        rows={3}
      />
      <div className="form-row">
        <select
          className="input"
          value={form.status}
          onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value as TaskStatus }))}
        >
          <option value="todo">Backlog</option>
          <option value="in_progress">Practice</option>
          <option value="live">Game Day</option>
          <option value="done">Celebration</option>
        </select>
        <select
          className="input"
          value={form.priority}
          onChange={(e) => setForm((prev) => ({ ...prev, priority: e.target.value as TaskPriority }))}
        >
          <option value="high">High urgency</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <input
          className="input"
          type="date"
          value={form.dueDate}
          onChange={(e) => setForm((prev) => ({ ...prev, dueDate: e.target.value }))}
        />
      </div>
      <input
        className="input"
        placeholder="Tags (comma separated)"
        value={form.tags}
        onChange={(e) => setForm((prev) => ({ ...prev, tags: e.target.value }))}
      />
      <button className="cta" type="submit" disabled={submitting}>
        {submitting ? 'Calling play...' : 'Add play'}
      </button>
      {message && <p style={{ color: '#48dbfb', margin: 0 }}>{message}</p>}
    </form>
  );
};

export default TaskComposer;


