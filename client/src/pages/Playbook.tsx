import TaskComposer from '../components/TaskComposer';
import TaskBoard from '../components/TaskBoard';
import TaskStats from '../components/TaskStats';
import OfflineQueue from '../components/OfflineQueue';
import RealtimeBadge from '../components/RealtimeBadge';
import { useTasks } from '../hooks/useTasks';
import { useAuth } from '../context/AuthContext';

const PlaybookPage = () => {
  const { user } = useAuth();
  const { tasks, loading, error, createTask, updateTask, deleteTask, stats, offlineQueue, syncOffline, isOnline } =
    useTasks();

  return (
    <div className="page">
      <header style={{ marginBottom: '1.5rem' }}>
        <RealtimeBadge isOnline={isOnline} />
        <h1 className="page-title">Playbook</h1>
        <p className="subtitle">
          Prepare, run, and celebrate plays for {user?.favoriteSport || 'sports'} missions.
        </p>
      </header>
      <TaskComposer onSubmit={createTask} />
      <TaskStats {...stats} />
      <OfflineQueue queue={offlineQueue} onSync={syncOffline} isOnline={isOnline} />
      <section style={{ marginTop: '1.5rem' }}>
        {loading && <p>Loading board...</p>}
        {error && <p style={{ color: '#ff6b6b' }}>{error}</p>}
        <TaskBoard tasks={tasks} onUpdate={updateTask} onDelete={deleteTask} />
      </section>
    </div>
  );
};

export default PlaybookPage;


