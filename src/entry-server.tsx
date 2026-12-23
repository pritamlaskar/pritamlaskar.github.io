import { renderToString } from 'react-dom/server';
import Home from './Home';
import Privacy from './Privacy';
import Contact from './Contact';
import Terms from './Terms';

export const pages = {
  'index.html': () => renderToString(<Home />),
  'terms.html': () => renderToString(<Terms />),
  'contact.html': () => renderToString(<Contact />),
  'privacy-policy.html': () => renderToString(<Privacy />),
};
