import { renderToString } from 'react-dom/server';
import Home from './Home';
import Privacy from './Privacy';

export const pages = {
  'index.html': () => renderToString(<Home />),
  'privacy-policy.html': () => renderToString(<Privacy />),
};
