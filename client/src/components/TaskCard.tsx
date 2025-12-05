import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import type { TaskRecord } from '../types';

interface TaskCardProps {
  task: TaskRecord;
  onUpdate: (id: string, updates: Partial<TaskRecord>) => void;
  onDelete: (id: string) => void;
}

const TaskCard = ({ task, onUpdate, onDelete }: TaskCardProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [draftDescription, setDraftDescription] = useState(task.description || '');

  // Debug: Log when component renders
  console.log('TaskCard rendered:', task.title, 'has _id:', !!task._id);

  useEffect(() => {
    // Keep local draft in sync if the task is updated elsewhere (e.g. via socket)
    setDraftTitle(task.title);
    setDraftDescription(task.description || '');
  }, [task.title, task.description]);

  const handleSave = () => {
    if (!task._id) return;
    onUpdate(task._id, {
      title: draftTitle.trim() || task.title,
      description: draftDescription,
    });
    setIsEditing(false);
  };

  return (
    <article className="stat-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem' }}>
        {isEditing ? (
          <input
            className="input"
            style={{ flex: 1 }}
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
          />
        ) : (
          <strong>{task.title}</strong>
        )}
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          <span className={`status-pill ${task.status}`}>{task.status.replace('_', ' ')}</span>
          <span className={`priority-pill ${task.priority}`}>{task.priority}</span>
        </div>
      </div>
      {isEditing ? (
        <textarea
          className="input"
          style={{ minHeight: '60px' }}
          value={draftDescription}
          onChange={(e) => setDraftDescription(e.target.value)}
        />
      ) : (
        <p style={{ margin: 0, color: 'rgba(255,255,255,0.75)' }}>{task.description}</p>
      )}
      {task.tags?.length ? (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {task.tags.map((tag) => (
            <span key={tag} className="pill">
              #{tag}
            </span>
          ))}
        </div>
      ) : null}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <small>
          Due:{' '}
          {task.dueDate ? format(new Date(task.dueDate), 'MMM dd') : 'Not scheduled'}
        </small>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.3)',
                  color: '#1dd1a1',
                  borderRadius: '10px',
                  padding: '0.3rem 0.8rem',
                  cursor: 'pointer',
                }}
                disabled={!task._id}
              >
                Save
              </button>
              <button
                onClick={() => {
                  setDraftTitle(task.title);
                  setDraftDescription(task.description || '');
                  setIsEditing(false);
                }}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#ff6b6b',
                  borderRadius: '10px',
                  padding: '0.3rem 0.8rem',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => {
                  if (!task._id) {
                    alert('Please sync this task first before editing');
                    return;
                  }
                  setIsEditing(true);
                }}
                style={{
                  background: '#1dd1a1',
                  border: '2px solid #1dd1a1',
                  color: '#000000',
                  borderRadius: '10px',
                  padding: '0.4rem 1rem',
                  cursor: task._id ? 'pointer' : 'not-allowed',
                  opacity: 1,
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  minWidth: '60px',
                }}
                disabled={!task._id}
                title={!task._id ? 'Sync first before editing' : 'Edit play'}
              >
                ✏️ Edit
              </button>
              <button
                onClick={() => task._id && onUpdate(task._id, { status: 'done' })}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.3)',
                  color: '#1dd1a1',
                  borderRadius: '10px',
                  padding: '0.3rem 0.8rem',
                  cursor: 'pointer',
                }}
                disabled={!task._id}
              >
                Mark done
              </button>
              <button
                onClick={() => onDelete(task._id || '')}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#ff6b6b',
                  borderRadius: '10px',
                  padding: '0.3rem 0.8rem',
                  cursor: 'pointer',
                }}
                disabled={!task._id}
                title={!task._id ? 'Sync first before deleting' : 'Delete play'}
              >
                Remove
              </button>
            </>
          )}
        </div>
      </div>
      {task.isOffline && <span className="pill">Offline draft</span>}
    </article>
  );
};

export default TaskCard;


