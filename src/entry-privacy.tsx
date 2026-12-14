import { hydrateRoot, createRoot } from 'react-dom/client';
import Privacy from './Privacy';
import './styles.css';

const root = document.getElementById('root')!;
if (root.firstElementChild) hydrateRoot(root, <Privacy />);
else createRoot(root).render(<Privacy />);
