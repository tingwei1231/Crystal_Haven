import type { Inquiry } from '../types';

const examples = [
  { text: '王小明', columns: ['王', '小明'] },
  { text: '林子安', columns: ['林', '子安'] },
  { text: '陳予心', columns: ['陳', '予', '心'] },
];

export function SealPreview({ text, font, shape, cut, variant }: Pick<Inquiry, 'text' | 'font' | 'shape' | 'cut'> & { variant: boolean }) {
  const letters = Array.from(text.replace(/\s/g, '') || '鎮晶坊');
  const count = Math.ceil(Math.sqrt(letters.length));
  const columns: string[][] = [];
  for (let i = 0; i < letters.length; i += count) columns.push(letters.slice(i, i + count));
  const example = variant && examples.find(item => item.text === text);
  const layout = example ? example.columns.map(column => Array.from(column)) : columns;
  const red = '#952e27';
  const paper = '#faf8f5';
  const incised = cut === '陰刻';
  const family = /篆/.test(font) ? 'Noto Serif TC, MingLiU, serif' : /印相/.test(font) ? 'Microsoft JhengHei, sans-serif' : 'DFKai-SB, KaiTi, serif';
  return <svg className="seal-preview" viewBox="0 0 160 160" role="img" aria-label={`${shape || '方章'}${cut || '陽刻'}預覽，${letters.join('')}`}>
    <rect x="6" y="6" width="148" height="148" rx={shape === '圓章' ? 74 : 5} fill={incised ? red : paper} stroke={red} strokeWidth="4" />
    {layout.map((column, x) => column.map((letter, y) => <text key={`${x}-${y}`} x={80 + ((layout.length - 1) / 2 - x) * 98 / layout.length}
      y={80 + (y - (column.length - 1) / 2) * 98 / column.length} textAnchor="middle" dominantBaseline="central"
      fontFamily={family} fontWeight={/篆|印相/.test(font) ? 700 : 400} fontSize={Math.min(49, 98 / Math.max(layout.length, column.length))}
      fill={incised ? paper : red}>{letter}</text>))}
  </svg>;
}

export { examples as sealExamples };
