import { assetUrl } from '../lib/assets';
import { siteConfig } from '../config/site';

// Display the original supplied logo through a viewport; retain its lettering and stone silhouette.
export function BrandMark({ className = '' }: { className?: string }) {
  return <svg className={`brand-mark ${className}`} viewBox="160 56 170 340" aria-hidden="true" focusable="false">
    <image href={assetUrl(siteConfig.visuals.logoImage)} width="448" height="448" />
  </svg>;
}
