import { useTasks } from '../hooks/useTasks';
import RealtimeBadge from '../components/RealtimeBadge';

const AnalyticsPage = () => {
  const { stats, tasks, isOnline } = useTasks();

  return (
    <div className="page grid">
      <section className="glass" style={{ padding: '2rem' }}>
        <RealtimeBadge isOnline={isOnline} />
        <h1 className="page-title">Game Analytics</h1>
        <p className="subtitle">Track completion rates and pressure across the season.</p>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', marginTop: '1.5rem' }}>
          <article className="stat-card">
            <p className="subtitle">Total plays</p>
            <h2>{stats.total}</h2>
          </article>
          {Object.entries(stats.breakdown).map(([key, value]) => (
            <article key={key} className="stat-card">
              <p className="subtitle">{key}</p>
              <h3>{value}</h3>
            </article>
          ))}
        </div>
      </section>
      <section className="glass" style={{ padding: '2rem' }}>
        <h3>Momentum Tracker</h3>
        <div className="grid">
          {tasks.map((task) => (
            <article key={task._id || task.offlineId} className="stat-card">
              <strong>{task.title}</strong>
              <p className="subtitle">{task.status}</p>
            </article>
          ))}
          {!tasks.length && <p>No plays logged yet.</p>}
        </div>
      </section>
    </div>
  );
};

export default AnalyticsPage;


