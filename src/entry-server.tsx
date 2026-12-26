import { renderToString } from 'react-dom/server';
import Home from './Home';
import Privacy from './Privacy';
import Contact from './Contact';
import Terms from './Terms';
import Pricing from './Pricing';
import EducationMaps from './EducationMaps';

export const pages = {
  'education-maps.html': () => renderToString(<EducationMaps />),
  'index.html': () => renderToString(<Home />),
  'pricing.html': () => renderToString(<Pricing />),
  'terms.html': () => renderToString(<Terms />),
  'contact.html': () => renderToString(<Contact />),
  'privacy-policy.html': () => renderToString(<Privacy />),
};
