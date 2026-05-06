import { continueRender, delayRender, staticFile } from 'remotion';

export const loadFonts = () => {
  const handle = delayRender('Loading fonts');

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = staticFile('fonts/fonts.css');
  link.onload = () => {
    document.fonts.ready.then(() => continueRender(handle));
  };
  link.onerror = () => continueRender(handle);
  document.head.appendChild(link);
};
