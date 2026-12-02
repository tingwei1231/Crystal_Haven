import { useRef, useState } from 'react';
import { siteConfig } from '../config/site';
import { buildLineInquiryUrl, officialAccountUrl } from '../lib/line';
import { assetUrl } from '../lib/assets';

export function LineInquiry({ message, label = '開啟 LINE 詢價' }: { message: string; label?: string }) {
  const [notice, setNotice] = useState('');
  const [manual, setManual] = useState(false);
  const [idNotice, setIdNotice] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const draftUrl = buildLineInquiryUrl(siteConfig.lineOfficialId, message);
  const accountUrl = officialAccountUrl(siteConfig.lineOfficialId, siteConfig.lineAddFriendUrl);
  const long = (draftUrl?.length || 0) > 2000;
  async function copy() {
    try {
      if (!navigator.clipboard) throw new Error('clipboard unavailable');
      await navigator.clipboard.writeText(message);
      setNotice('已複製詢價內容。請在 LINE 貼上，確認後自行傳送。');
    } catch {
      setManual(true);
      setNotice('無法自動複製，請選取下方文字手動複製。');
    }
  }
  async function copyId() {
    try {
      await navigator.clipboard.writeText(siteConfig.lineOfficialId.trim());
      setIdNotice('已複製 LINE 官方帳號 ID。');
    } catch {
      setIdNotice('請選取上方的 ID 手動複製。');
    }
  }
  const manualCopy = manual && <label>手動複製摘要<textarea readOnly value={message} rows={6} onFocus={event => event.currentTarget.select()} /></label>;
  return <div className="line-actions">
    <p>下一步將開啟 LINE，請在對話視窗確認後按下傳送。</p>
    {!draftUrl && <p className="notice">LINE 尚未設定。Demo 無法開啟官方帳號，您仍可複製詢價內容。</p>}
    {long && <p className="notice">內容較長，建議先複製，再開啟官方帳號貼上，避免草稿被截斷。</p>}
    <div className="actions">
      {draftUrl ? <a className="button" href={long && accountUrl ? accountUrl : draftUrl} target="_blank" rel="noopener noreferrer" onClick={() => dialog.current?.showModal()}>{label} ↗</a> : <button className="button" disabled>{label}（未設定）</button>}
      <button className="button secondary" type="button" onClick={copy}>複製詢價內容</button>
      {accountUrl ? <a href={accountUrl} target="_blank" rel="noopener noreferrer" className="text-link" onClick={() => dialog.current?.showModal()}>開啟 LINE 官方帳號 ↗</a> : <button className="text-link" disabled>官方帳號未設定</button>}
    </div>
    <p role="status" className="copy-status">{notice}</p>
    {manualCopy}
    {accountUrl && <dialog className="line-dialog" aria-label="詢問草稿已準備就緒" ref={dialog}>
      <h2>詢問草稿已準備就緒</h2>
      <p>如果 LINE 沒有開啟，請複製摘要，切換至 LINE 官方帳號貼上並傳送。</p>
      <button type="button" className="button" onClick={copy}>複製詢問摘要</button>
      <p role="status">{notice}</p>
      {manualCopy}
      <p>LINE {siteConfig.lineOfficialId.trim()}</p>
      <button type="button" className="text-link" onClick={copyId}>複製 LINE 官方帳號 ID</button>
      {idNotice && <p role="status">{idNotice}</p>}
      {siteConfig.lineQrImage && <img src={assetUrl(siteConfig.lineQrImage)} alt="鎮晶坊 LINE 官方帳號 QR Code" width="144" height="144" />}
      <form method="dialog"><button type="submit" className="button secondary">關閉</button></form>
    </dialog>}
    <p className="muted">網站不會自動傳送訊息、成立訂單或保留商品；價格與交期由店家人工確認。</p>
  </div>;
}
