import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { App } from './app/App';
import { notFound, pages } from './app/routes';
import { renderHead, type PageMeta } from './lib/seo';

export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}

export const routes: PageMeta[] = pages.map((p) => p.meta);
export const notFoundMeta: PageMeta = notFound.meta;
export { renderHead };
