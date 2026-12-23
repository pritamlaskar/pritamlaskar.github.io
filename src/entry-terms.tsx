import { hydrateRoot, createRoot } from 'react-dom/client';
import Terms from './Terms';
import './styles.css';

const root = document.getElementById('root')!;
if (root.firstElementChild) hydrateRoot(root, <Terms />);
else createRoot(root).render(<Terms />);
