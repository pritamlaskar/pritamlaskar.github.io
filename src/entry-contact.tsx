import { hydrateRoot, createRoot } from 'react-dom/client';
import Contact from './Contact';
import './styles.css';

const root = document.getElementById('root')!;
if (root.firstElementChild) hydrateRoot(root, <Contact />);
else createRoot(root).render(<Contact />);
