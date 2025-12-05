import type { TaskRecord } from '../types';

interface OfflineQueueProps {
  queue: TaskRecord[];
  onSync: () => Promise<unknown>;
  isOnline: boolean;
}

const OfflineQueue = ({ queue, onSync, isOnline }: OfflineQueueProps) => {
  if (!queue.length) return null;
  return (
    <section className="glass" style={{ padding: '1.5rem' }}>
      <div className="offline-banner">
        <span>{queue.length} plays waiting to sync</span>
        <span style={{ marginLeft: 'auto', opacity: 0.8 }}>
          {isOnline ? 'Syncing automatically' : 'Will sync when back online'}
        </span>
      </div>
      <div className="grid" style={{ marginTop: '1rem' }}>
        {queue.map((item) => (
          <article key={item.offlineId} className="stat-card">
            <strong>{item.title}</strong>
            <p style={{ opacity: 0.7 }}>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default OfflineQueue;


