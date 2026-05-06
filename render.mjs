import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const outDir = path.join(__dirname, 'out');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const outputPath = path.join(outDir, 'betspecialist-launch.mp4');

// Use existing Playwright Chromium to avoid downloading
const CHROME_PATH = '/opt/pw-browsers/chromium_headless_shell-1194/chrome-linux/headless_shell';

console.log('🎬 Bundling Remotion project...');
const bundleLocation = await bundle({
  entryPoint: path.join(__dirname, 'src', 'index.tsx'),
  webpackOverride: (config) => config,
  onProgress: (progress) => {
    process.stdout.write(`\r  Bundling: ${progress}%`);
  },
});
console.log('\n✅ Bundle complete');

console.log('🎨 Selecting composition...');
const composition = await selectComposition({
  serveUrl: bundleLocation,
  id: 'BetSpecialistLaunch',
  browserExecutable: CHROME_PATH,
});
console.log(`  Duration: ${composition.durationInFrames} frames at ${composition.fps}fps (${composition.durationInFrames / composition.fps}s)`);

console.log('🖥️  Rendering video...');
await renderMedia({
  composition,
  serveUrl: bundleLocation,
  codec: 'h264',
  outputLocation: outputPath,
  crf: 18,
  browserExecutable: CHROME_PATH,
  onProgress: ({ progress, renderedFrames, encodedFrames }) => {
    process.stdout.write(
      `\r  Rendered: ${renderedFrames}/${composition.durationInFrames} | Encoded: ${encodedFrames} | ${Math.round(progress * 100)}%`
    );
  },
  puppeteerTimeout: 60000,
  concurrency: 4,
  envVariables: {},
});

console.log(`\n✅ Render complete! Output: ${outputPath}`);
