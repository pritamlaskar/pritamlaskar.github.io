import { hydrateRoot, createRoot } from 'react-dom/client';
import Studio from './studio/Studio';
import './studio/studio.css';

const root = document.getElementById('root')!;
const page = <Studio page={document.body.dataset.page ?? 'index'} />;
if (root.firstElementChild) hydrateRoot(root, page);
else createRoot(root).render(page);
