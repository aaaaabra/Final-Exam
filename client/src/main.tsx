import React from 'react';
import ReactDOM from 'react-dom/client';
import { GoogleOAuthProvider } from '@react-oauth/google';
import App from './App';
import './styles/global.css';
import { registerSW } from './swRegistration';

const rootElement = document.getElementById('app') as HTMLElement;
// Prefer env var, but fall back to your known Google client ID so login works even
// if .env isn't wired up perfectly in the dev environment.
const clientId =
  import.meta.env.VITE_GOOGLE_CLIENT_ID ||
  '770341103630-c2le0qi1kdrcdmuhkkmsbcg28shncb73.apps.googleusercontent.com';

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId={clientId}>
      <App />
    </GoogleOAuthProvider>
  </React.StrictMode>
);

registerSW();

