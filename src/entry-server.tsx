import { renderToString } from 'react-dom/server';
import Home from './Home';
import Privacy from './Privacy';
import Contact from './Contact';
import Terms from './Terms';
import Pricing from './Pricing';

export const pages = {
  'index.html': () => renderToString(<Home />),
  'pricing.html': () => renderToString(<Pricing />),
  'terms.html': () => renderToString(<Terms />),
  'contact.html': () => renderToString(<Contact />),
  'privacy-policy.html': () => renderToString(<Privacy />),
};
