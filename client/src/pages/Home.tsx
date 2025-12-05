import { useEffect, useState } from 'react';
import AuthGate from '../components/AuthGate';
import RealtimeBadge from '../components/RealtimeBadge';
import { useAuth } from '../context/AuthContext';

const features = [
  'Real-time task updates via Socket.IO',
  'Offline-first PWA with install prompts',
  'Secure local & Google authentication',
  'Sports-inspired analytics and rituals',
];

const HomePage = () => {
  const { user } = useAuth();
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <div className="page">
      <section className="glass" style={{ padding: '3rem', position: 'relative', overflow: 'hidden' }}>
        <RealtimeBadge isOnline={isOnline} />
        <h1 className="page-title text-gradient">Coach every play of your day</h1>
        <p className="subtitle" style={{ maxWidth: 600 }}>
          Sports Playbook brings the discipline of elite teams to your personal workflow. Drill tasks,
          monitor progress, and sync seamlessly from any device—even when the arena Wi-Fi drops.
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem' }}>
          <button className="cta">Start strategizing</button>
          {user ? <span className="pill">Welcome back, {user.name}</span> : <span className="pill">Guest mode</span>}
        </div>
        <div className="grid" style={{ marginTop: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
          {features.map((feature) => (
            <article key={feature} className="stat-card">
              <strong>{feature}</strong>
            </article>
          ))}
        </div>
      </section>
      {!user && <AuthGate />}
    </div>
  );
};

export default HomePage;


