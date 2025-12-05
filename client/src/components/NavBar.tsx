import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const links = [
  { path: '/', label: 'Arena' },
  { path: '/playbook', label: 'Playbook' },
  { path: '/analytics', label: 'Analytics' },
  { path: '/locker-room', label: 'Locker Room' },
];

interface NavBarProps {
  onInstall?: () => void;
  installAvailable: boolean;
  installed: boolean;
}

const NavBar = ({ onInstall, installAvailable, installed }: NavBarProps) => {
  const { user, logout } = useAuth();

  return (
    <header className="glass" style={{ margin: '1.5rem', padding: '1rem 1.5rem' }}>
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <span
            style={{
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            Sports Playbook
          </span>
          <span className="pill">Live</span>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive ? 'pill' : ''
              }
              style={{
                padding: '0.35rem 0.6rem',
                borderRadius: '999px',
                fontWeight: 500,
              }}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
          {installAvailable && (
            <button className="cta" onClick={onInstall}>
              Install PWA
            </button>
          )}
          {installed && <span className="pill">Installed</span>}
          {user ? (
            <>
              <div className="pill">
                <strong>{user.name}</strong>
                <span style={{ opacity: 0.8 }}>{user.favoriteSport}</span>
              </div>
              <button
                onClick={logout}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.3)',
                  color: '#fff',
                  padding: '0.35rem 0.75rem',
                  borderRadius: '999px',
                  cursor: 'pointer',
                }}
              >
                Sign out
              </button>
            </>
          ) : (
            <span className="pill">Guest</span>
          )}
        </div>
      </nav>
    </header>
  );
};

export default NavBar;


