import { hydrateRoot, createRoot } from 'react-dom/client';
import Studio from './studio/Studio';
import './studio/studio.css';

const root = document.getElementById('root')!;
if (root.firstElementChild) hydrateRoot(root, <Studio />);
else createRoot(root).render(<Studio />);
