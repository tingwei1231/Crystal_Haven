import { useState } from 'react';
import type { Crystal } from '../types';
import { assetUrl } from '../lib/assets';
import { Media } from './Media';

export function CrystalGallery({ item }: { item: Crystal }) {
  const [selected, setSelected] = useState(0);
  const [failed, setFailed] = useState(false);
  const media = [
    ...item.images.map(src => ({ src, video: false })),
    ...(item.videos || []).map(src => ({ src, video: true })),
  ];
  const current = media[selected];
  const alt = `${item.name}${item.isSample ? '原創繪製示意圖' : '商品照片'}`;
  return <div>
    {current?.video
      ? failed
        ? <p className="media-fallback detail-image" role="status">影片暫時無法播放，請切換至商品照片。</p>
        : <video key={current.src} className="detail-image detail-video" src={assetUrl(current.src)} autoPlay={!window.matchMedia('(prefers-reduced-motion: reduce)').matches}
          loop muted playsInline controls aria-label={`${item.name} 轉動短片`} onError={() => setFailed(true)} />
      : <Media key={current?.src} src={current?.src} alt={alt} priority className="detail-image" />}
    {media.length > 1 && <div className="image-options">{media.map(({ src, video }, i) => <button type="button" key={`${i}-${src}`}
      aria-label={video ? `播放第 ${i + 1} 個項目的短片` : `查看第 ${i + 1} 張圖片`} aria-pressed={selected === i}
      onClick={() => { setSelected(i); setFailed(false); }}>{video ? '▶ 短片' : <Media src={src} alt="" />}</button>)}</div>}
    <p className="muted">{item.isSample ? 'Demo 原創繪製示意，非店內實物。' : '天然礦石的顏色與紋理請以實物確認。'}</p>
  </div>;
}

export function CrystalScale({ dimensions, sample }: { dimensions: Crystal['dimensionsMm']; sample: boolean }) {
  if (!dimensions || !Object.values(dimensions).every(value => Number.isFinite(value) && value > 0)) return null;
  const { width, height, depth } = dimensions;
  const coinDiameter = 26;
  const scale = 88 / Math.max(width + coinDiameter, height, coinDiameter);
  return <figure className="crystal-scale">
    <div className="scale-objects" aria-hidden="true">
      <span className="scale-crystal" style={{ width: `${width * scale}cqw`, height: `${height * scale}cqw` }} />
      <span className="scale-coin" style={{ width: `${coinDiameter * scale}cqw`, height: `${coinDiameter * scale}cqw` }}>10</span>
    </div>
    <figcaption>{sample ? 'Demo ' : ''}尺寸比較示意・{width} × {height} × {depth} mm（寬 × 高 × 深），右側為 10 元硬幣（直徑 26 mm）。</figcaption>
  </figure>;
}
