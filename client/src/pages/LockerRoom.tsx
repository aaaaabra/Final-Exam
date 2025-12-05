import OfflineQueue from '../components/OfflineQueue';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../hooks/useTasks';

const LockerRoomPage = () => {
  const { user, logout, refreshProfile } = useAuth();
  const { offlineQueue, syncOffline, isOnline } = useTasks();

  return (
    <div className="page grid">
      <section className="glass" style={{ padding: '2rem' }}>
        <h1 className="page-title">Locker Room</h1>
        <p className="subtitle">Review your profile, tweak rituals, and keep data synced.</p>
        <div className="grid" style={{ marginTop: '1rem', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))' }}>
          <article className="stat-card">
            <p className="subtitle">Name</p>
            <strong>{user?.name}</strong>
          </article>
          <article className="stat-card">
            <p className="subtitle">Email</p>
            <strong>{user?.email}</strong>
          </article>
          <article className="stat-card">
            <p className="subtitle">Favorite sport</p>
            <strong>{user?.favoriteSport}</strong>
          </article>
          <article className="stat-card">
            <p className="subtitle">Provider</p>
            <strong>{user?.provider}</strong>
          </article>
        </div>
        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button className="cta" onClick={refreshProfile}>
            Refresh profile
          </button>
          <button
            onClick={logout}
            style={{
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '999px',
              color: '#ff6b6b',
              padding: '0.6rem 1.4rem',
              cursor: 'pointer',
            }}
          >
            Sign out
          </button>
        </div>
      </section>
      <OfflineQueue queue={offlineQueue} onSync={syncOffline} isOnline={isOnline} />
    </div>
  );
};

export default LockerRoomPage;


