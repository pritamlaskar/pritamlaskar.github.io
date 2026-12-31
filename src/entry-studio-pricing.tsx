import { hydrateRoot, createRoot } from 'react-dom/client';
import StudioPricing from './studio/StudioPricing';
import './studio/studio.css';

const root = document.getElementById('root')!;
if (root.firstElementChild) hydrateRoot(root, <StudioPricing />);
else createRoot(root).render(<StudioPricing />);
