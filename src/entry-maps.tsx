import { hydrateRoot, createRoot } from 'react-dom/client';
import EducationMaps from './EducationMaps';
import './styles.css';

const root = document.getElementById('root')!;
if (root.firstElementChild) hydrateRoot(root, <EducationMaps />);
else createRoot(root).render(<EducationMaps />);
