import { renderToString } from 'react-dom/server';
import Home from './Home';
import Privacy from './Privacy';
import Contact from './Contact';

export const pages = {
  'index.html': () => renderToString(<Home />),
  'contact.html': () => renderToString(<Contact />),
  'privacy-policy.html': () => renderToString(<Privacy />),
};
