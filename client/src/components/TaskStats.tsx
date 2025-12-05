import type { TaskPriority, TaskStatus } from '../types';

interface TaskStatsProps {
  total: number;
  breakdown: Record<TaskStatus, number>;
  priorities: Record<TaskPriority, number>;
}

const TaskStats = ({ total, breakdown, priorities }: TaskStatsProps) => {
  return (
    <section className="glass" style={{ padding: '1.5rem' }}>
      <h3>Team Pulse</h3>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
        <div className="stat-card">
          <p className="subtitle">Total plays</p>
          <h2>{total}</h2>
        </div>
        {Object.entries(breakdown).map(([key, value]) => (
          <div key={key} className="stat-card">
            <p className="subtitle">{key.replace('_', ' ')}</p>
            <h3>{value}</h3>
          </div>
        ))}
        {Object.entries(priorities).map(([key, value]) => (
          <div key={key} className="stat-card">
            <p className="subtitle">{key} intensity</p>
            <h3>{value}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TaskStats;


