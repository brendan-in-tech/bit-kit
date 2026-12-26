// Product name. Used by the page title, the heading and the smoke test.
export const APP_NAME = 'Starter App';

// Escape the name for the text contexts in index.html and substitute it literally.
export function renderAppName(html: string, name: string): string {
  const escaped = name.replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
  return html.replaceAll('%APP_NAME%', () => escaped);
}
