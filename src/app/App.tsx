import { Route, Routes } from 'react-router';
import { Layout } from './Layout';
import { Seo } from './Seo';
import { notFound, pages, type PageModule } from './routes';

function render({ default: Page, meta }: PageModule) {
  return (
    <>
      <Seo meta={meta} />
      <Page />
    </>
  );
}

export function App() {
  return (
    <Layout>
      <Routes>
        {pages.map((p) => (
          <Route key={p.meta.path} path={p.meta.path} element={render(p)} />
        ))}
        <Route path="*" element={render(notFound)} />
      </Routes>
    </Layout>
  );
}
