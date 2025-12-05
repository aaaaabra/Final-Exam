import { useEffect, useState } from 'react';
import NavBar from './NavBar';

const PageShell = ({ children }: { children: React.ReactNode }) => {
  const [installPrompt, setInstallPrompt] = useState<Event | null>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const handlePrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };

    const handleInstalled = () => setInstalled(true);

    window.addEventListener('beforeinstallprompt', handlePrompt);
    window.addEventListener('appinstalled', handleInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handlePrompt);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;
    const promptEvent = installPrompt as any;
    promptEvent.prompt();
    await promptEvent.userChoice;
    setInstallPrompt(null);
  };

  return (
    <div>
      <NavBar onInstall={handleInstall} installAvailable={Boolean(installPrompt)} installed={installed} />
      <main>{children}</main>
    </div>
  );
};

export default PageShell;


