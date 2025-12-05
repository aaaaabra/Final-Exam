const RealtimeBadge = ({ isOnline }: { isOnline: boolean }) => {
  return (
    <div
      className="pill"
      style={{
        background: isOnline ? 'rgba(29, 209, 161, 0.2)' : 'rgba(255, 118, 117, 0.2)',
        color: isOnline ? '#1dd1a1' : '#ff7675',
      }}
    >
      {isOnline ? 'Connected • Live updates on' : 'Offline • Working from cache'}
    </div>
  );
};

export default RealtimeBadge;


