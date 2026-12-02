import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { filterCrystals, statusLabels } from '../lib/catalog';
import { buildCrystalListMessage } from '../lib/line';
import { crystals } from '../store';
import type { Crystal } from '../types';
import { LineInquiry } from './LineInquiry';

const key = 'crystal-haven:crystal-ids';
const limit = 3;
const catalog = filterCrystals(crystals);

const InquiryListContext = createContext<{
  ids: string[]; items: Crystal[]; notice: string; toggle: (item: Crystal) => void;
}>(null!);

export function CrystalInquiryProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(() => {
    try {
      const stored: unknown = JSON.parse(window.localStorage.getItem(key) || '[]');
      return Array.isArray(stored) ? catalog.filter(item => stored.includes(item.id)).slice(0, limit).map(item => item.id) : [];
    } catch {
      return [];
    }
  });
  const [notice, setNotice] = useState('');
  function toggle(item: Crystal) {
    const remove = ids.includes(item.id);
    if (!remove && ids.length >= limit) {
      setNotice('詢問清單最多可放 3 件，請先移除一件。');
      return;
    }
    const next = remove ? ids.filter(id => id !== item.id) : [...ids, item.id];
    setIds(next);
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
      setNotice(remove ? '已從詢問清單移除。' : '已加入詢問清單。');
    } catch {
      setNotice('瀏覽器無法保存詢問清單。');
    }
  }
  const items = catalog.filter(item => ids.includes(item.id));
  return <InquiryListContext.Provider value={{ ids, items, notice, toggle }}>{children}</InquiryListContext.Provider>;
}

export function useCrystalInquiryList() {
  return useContext(InquiryListContext);
}

export function CrystalInquiryList() {
  const { items, toggle, notice } = useCrystalInquiryList();
  const message = buildCrystalListMessage(items);
  return <div className="page paper-page"><div className="page-intro"><h1>水晶詢問清單</h1><p>最多選 3 件原礦，合併成一則 LINE 訊息詢問。</p></div>
    <Link to="/crystals" className="text-link back-link">← 返回水晶選品</Link>
    {items.length ? <>
      <ul className="crystal-inquiry-list">{items.map(item => <li key={item.id}>
        <Link className="text-link" to={`/crystals/${item.slug}`}>{item.name}</Link>
        <span>{statusLabels[item.status]} · {item.priceTwd === null ? '價格請詢問' : `NT$ ${item.priceTwd.toLocaleString('zh-TW')}`}</span>
        <button className="text-link" type="button" onClick={() => toggle(item)} aria-label={`移除${item.name}`}>移除</button>
      </li>)}</ul>
      <p className="summary-text">{message}</p><LineInquiry key={message} message={message} label="開啟 LINE 詢問清單" />
    </> : <p>詢問清單目前是空的。</p>}
    {notice && <p role="status">{notice}</p>}
  </div>;
}
