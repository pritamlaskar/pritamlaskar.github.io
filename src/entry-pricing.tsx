import { hydrateRoot, createRoot } from 'react-dom/client';
import Pricing from './Pricing';
import './styles.css';

const root = document.getElementById('root')!;
if (root.firstElementChild) hydrateRoot(root, <Pricing />);
else createRoot(root).render(<Pricing />);
