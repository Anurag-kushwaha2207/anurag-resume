import { ImagePlus } from 'lucide-react';
import { getImageAsset } from '../utils/media';

/**
 * Resolves images from portfolio/images/ via @images Vite alias.
 * Never uses stock photos — renders a clean placeholder with the exact
 * path to replace when the local asset hasn't been added yet.
 */
export function SmartImage({
  imageKey,
  alt,
  recommendedSize,
  className = '',
  imgClassName = 'h-full w-full object-cover',
  placeholderClassName = '',
  loading = 'lazy',
  fetchPriority,
}) {
  const src = getImageAsset(imageKey);
  const fullPath = `portfolio/images/${imageKey.replace(/^\/+/, '')}`;

  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        fetchpriority={fetchPriority}
        className={`${imgClassName} ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`Placeholder for ${alt}: add file at ${fullPath}`}
      className={`flex h-full w-full flex-col items-center justify-center border-2 border-dashed border-[#E11D2E]/40 bg-gradient-to-br from-slate-100 via-white to-rose-50/70 p-4 text-center dark:border-[#E11D2E]/50 dark:from-[#13192B] dark:via-[#0B0F1A] dark:to-[#1F121A] ${className} ${placeholderClassName}`}
    >
      <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#E11D2E]/10 text-[#E11D2E] ring-1 ring-[#E11D2E]/25">
        <ImagePlus className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="text-sm font-semibold text-[#0B0F1A] dark:text-white">Add your photo here</p>
      <p className="mt-1 max-w-full break-all rounded-md bg-[#0B0F1A]/5 px-2 py-0.5 font-mono text-xs text-slate-600 dark:bg-white/10 dark:text-slate-300">
        {fullPath}
      </p>
      {recommendedSize && (
        <p className="mt-1 text-xs font-medium text-slate-400 dark:text-slate-500">
          Recommended: {recommendedSize}
        </p>
      )}
    </div>
  );
}
