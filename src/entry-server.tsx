import { renderToString } from 'react-dom/server';
import Studio from './studio/Studio';
import StudioPricing from './studio/StudioPricing';
import Home from './Home';
import Privacy from './Privacy';
import Contact from './Contact';
import Terms from './Terms';
import Pricing from './Pricing';
import EducationMaps from './EducationMaps';

export const pages = {
  'scranton-animation-lab/index.html': () => renderToString(<Studio />),
  'scranton-animation-lab/pricing.html': () => renderToString(<StudioPricing />),
  'education-maps.html': () => renderToString(<EducationMaps />),
  'index.html': () => renderToString(<Home />),
  'pricing.html': () => renderToString(<Pricing />),
  'terms.html': () => renderToString(<Terms />),
  'contact.html': () => renderToString(<Contact />),
  'privacy-policy.html': () => renderToString(<Privacy />),
};
