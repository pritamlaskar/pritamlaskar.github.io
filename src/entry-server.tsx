import { renderToString } from 'react-dom/server';
import Studio from './studio/Studio';
import studio from './studio/pages.json';
import Home from './Home';
import Privacy from './Privacy';
import Contact from './Contact';
import Terms from './Terms';
import Pricing from './Pricing';
import EducationMaps from './EducationMaps';

export const pages = {
  ...Object.fromEntries(Object.keys(studio).map((n) => [`scranton-animation-lab/${n}.html`, () => renderToString(<Studio page={n} />)])),
  'education-maps.html': () => renderToString(<EducationMaps />),
  'index.html': () => renderToString(<Home />),
  'pricing.html': () => renderToString(<Pricing />),
  'terms.html': () => renderToString(<Terms />),
  'contact.html': () => renderToString(<Contact />),
  'privacy-policy.html': () => renderToString(<Privacy />),
};
