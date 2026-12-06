import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from '../src/App';
import { PrerenderHead } from '../src/components/SEOHead';
import type { ContextType } from 'react';

export function renderPage(path: string) {
  type Collect = NonNullable<ContextType<typeof PrerenderHead>>;
  let head: Parameters<Collect>[0] | undefined;
  const body = renderToString(
    <PrerenderHead.Provider value={value => { head = value; }}>
      <StaticRouter location={path}><App /></StaticRouter>
    </PrerenderHead.Provider>
  );
  return { head, body };
}
