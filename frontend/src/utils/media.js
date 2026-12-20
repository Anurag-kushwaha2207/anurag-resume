/**
 * Dynamically imports local image and video assets from portfolio/images/
 * using the @images Vite alias.
 *
 * When a file is not present on disk yet, lookup returns null so components
 * display a clean "Add your photo here" placeholder showing the exact file path.
 */
const imageModules = import.meta.glob('@images/**/*.{png,jpg,jpeg,webp,avif,svg}', {
  eager: true,
  import: 'default',
});

const videoModules = import.meta.glob('@images/**/*.{mp4,webm}', {
  eager: true,
  import: 'default',
});

function findAsset(modulesMap, targetRelativePath, allowAltExtensions = false) {
  if (!targetRelativePath) return null;
  const cleanTarget = targetRelativePath.replace(/^\/+/, '').replace(/\\/g, '/').toLowerCase();

  const entries = Object.entries(modulesMap).map(([key, mod]) => ({
    key: key.replace(/\\/g, '/').toLowerCase(),
    mod,
  }));

  for (const { key, mod } of entries) {
    if (key.endsWith(`/${cleanTarget}`) || key === cleanTarget) {
      return mod;
    }
  }

  if (allowAltExtensions) {
    const baseWithoutExt = cleanTarget.replace(/\.[^.]+$/, '');
    const altExts = ['.jpg', '.jpeg', '.png', '.webp', '.avif'];
    for (const ext of altExts) {
      const candidate = `${baseWithoutExt}${ext}`;
      for (const { key, mod } of entries) {
        if (key.endsWith(`/${candidate}`) || key === candidate) {
          return mod;
        }
      }
    }
  }

  return null;
}

export function getImageAsset(relativePath) {
  return findAsset(imageModules, relativePath, true);
}

export function getHeroVideoAsset() {
  return (
    findAsset(videoModules, 'hero-bg.mp4') ||
    findAsset(videoModules, 'hero/hero-bg.mp4') ||
    findAsset(videoModules, 'hero/hero-bg.webm') ||
    null
  );
}
