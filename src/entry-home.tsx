import { hydrateRoot, createRoot } from 'react-dom/client';
import Home from './Home';
import './styles.css';

const root = document.getElementById('root')!;
if (root.firstElementChild) hydrateRoot(root, <Home />);
else createRoot(root).render(<Home />);
