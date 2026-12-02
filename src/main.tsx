import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);

if (import.meta.env.DEV && new URLSearchParams(location.search).has('benchmark')) {
  import('./dev/ScrollBenchmark').then(({ ScrollBenchmark }) => {
    const panel = document.createElement('div');
    document.body.append(panel);
    createRoot(panel).render(<ScrollBenchmark />);
  });
}
