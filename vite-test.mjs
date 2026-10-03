import { createServer } from 'vite';

async function run() {
  const vite = await createServer({
    root: process.cwd(),
    server: { middlewareMode: true },
    appType: 'custom'
  });

  try {
    const { render } = await vite.ssrLoadModule('/src/test-render.jsx');
    const html = render();
    console.log('HTML Length:', html.length);
    console.log(html.substring(0, 500));
  } catch (e) {
    console.error('RENDER ERROR:\n', e);
  } finally {
    vite.close();
  }
}

run();
