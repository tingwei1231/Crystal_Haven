# 鎮晶坊品牌視覺對齊

本次依使用者確認的店名「鎮晶坊」與 `image/card.jpg`、`image/logo.png` 進行品牌對齊。保留 React／Tailwind、路由、商品資料與詢價行為。

## 方向與概念

使用已安裝的 design-taste-frontend，抽取 Page is the object／One motif／Split stage，選擇 **The page is the object**，seed **1095719459**，無重新抽取。執行時使用 `--keep palette,type`，由既有品牌決定色彩與中文字體，restyle 保留原資訊架構。

概念句：在這個網站，鎮晶坊名片上的風景石印章與清明上河圖式街景，展成一張可閱讀、可詢價的畫卷。

專屬素材盤點：鎮晶坊三字、石形朱紅輪廓、白色店名字樣、名片紙色、淡墨山水、河岸街屋、橋舟、小幅直式印記、原礦稜面、刻印筆畫。沒有虛構店址、年資、服務或庫存。

頁面論證／文案順序：品牌與兩項業務（一方石景。一枚好印。）→ 刻印需討論的細節（一方小印，有自己的分量。）→ 礦石個體差異（礦石，各有性格。）→ 人工詢價步驟（從想法，到印記。）→ 流程與庫存疑問（詢問之前。）→ 開始整理需求。關於頁以店家名片與標誌說明品牌視覺來源。

Live thing 沿用可實際操作的刻印表單：選擇項目、產生可檢查的摘要、複製，再由使用者開啟 LINE。沒有因視覺改版而加入不可信的印文成品預覽。

## 視覺與實作

- 紙色 `#f2ede2`、墨色 `#302f29`、印色 `#a33832`。朱紅取自既有品牌，是印泥色，不採用通用奶油色配陶土色方案。
- 本機明體作標題、正黑體作內文；沒有外部中文字型下載。品牌 logo 內文字使用原圖，沒有重新生成或換字。
- Header、首頁與 Footer 使用 `BrandMark`，以 SVG viewport 顯示原始 `logo.png` 的主石形區域；`mix-blend-mode: multiply` 讓來源紙底融入網頁，原檔像素未修改。
- 首頁的紙色畫卷保留可讀標題與詢價按鈕。河岸長卷是新繪製的原創 SVG，藉街屋、橋舟、山水延續名片意境，非《清明上河圖》原作複製。
- 商品繪圖重新輸出為紙色底 WebP，印章示意中的印色改成朱紅。所有商品示意與非即時庫存提示保留。
- 未採用抽取方向中的門市照片背景與釘選故事：沒有店家場景實拍，且本次為品牌 restyle，維持既有閱讀與詢價流程。使用原生 reveal、主圖緩縮放與控制項回饋，保留 reduced-motion。
- favicon 採簡化石形朱印與「鎮」字，主品牌 logo 仍沿用原圖。

## 素材紀錄

| 素材 | 來源／作者資訊 | 使用位置 |
| --- | --- | --- |
| 鎮晶坊風景石形印章標誌 | 使用者提供 `image/logo.png`，未另提供作者；依本次指示沿用原圖 | Header／首頁／Footer，公開副本 `public/images/brand/logo.png` |
| 清明上河圖風格名片 | 使用者提供 `image/card.jpg`，未另提供作者；本次未宣稱額外商用授權 | 關於頁及 OG 分享圖，公開副本 `public/images/brand/card.jpg` |
| 河岸長卷 | 本專案原創 SVG；可由 `scripts/brand-art.mjs` 重建 | 首頁主圖 `public/images/brand/river-scroll.svg` |
| 原礦／刻印示意 | 本專案原創向量轉 WebP；`scripts/art.mjs`、`scripts/rasterize.mjs` | 服務、選品與商品詳情；待換店家實拍 |

沒有新增外部圖庫照片或影片。素材來源在關於頁、圖說及頁尾標示。

## 截圖 critique

ROUND 1

Seen in one second: 淺紙色畫卷、原有朱紅石形印記與鎮晶坊店名。

Idea (one sentence): 將店家名片展成可瀏覽的河岸畫卷。

Live thing: 刻印詢價摘要與複製備援。

Layout words by section: hero=畫卷／service=圖文對照／collection=錯位陳列／process=開放清單／faq=問答對照／footer=落款。

Scores: design 6 · usability 6 · creativity 7.5 · content 7 → overall 6.4

Caps applied: 無四張商品實拍，design 上限 6.5；桌面說明文字被擠窄，必須修正。

Top three problems (most visible first), each with the screenshot it shows in and the fix:

1. `brand-after/home-1440.png` 首屏說明受 flex 與百分比 padding 擠壓 → 改兩欄 grid 與明確的說明欄寬。
2. `brand-after/home-390.png` 刻印示意仍是綠色印面 → 原創圖的印色改朱紅並重新輸出 WebP。
3. 商品仍是幾何示意，與名片實際細節有落差 → 暫保留誠實的 Demo 標示，待店家提供作品與礦石實拍。

ROUND 2

Seen in one second: 鎮晶坊石形 logo、紙上河岸與清楚的刻印詢價入口。

Idea (one sentence): 名片上的石印與街景成為網站的畫卷與落款。

Live thing: 完整刻印需求、可檢查的摘要、LINE 與複製備援。

Layout words by section: hero=畫卷／service=圖文對照／collection=錯位陳列／process=開放清單／faq=問答對照／footer=落款。

Scores: design 6.5 · usability 8 · creativity 7.5 · content 7 → overall 7.2

Caps applied: 商品圖仍為示意，design 上限 6.5；skill inspector 仍 CDP timeout，未聲稱取得其 0 FAIL 證明。

Top three problems (most visible first), each with the screenshot it shows in and the fix:

1. `brand-final/home-1440.png` 商品仍缺少真實紋理 → 待商品實拍，保留示意標示。
2. `brand-final/about-390.png` 原始名片解析度較低 → 目前保留原圖，未重繪店名；日後可換高解析原始檔。
3. `brand-final/detail-390.png` 規格與價格仍待提供 → 不以設計填補不明商家資訊，維持待確認文字。

最終設計自評 7.2/10，未達 skill 的 7.5 成品門檻；這次品牌對齊已完成，照片與商品內容仍需店家提供。

## 驗證

已保存 before／after／final 的正式 build 截圖，開啟各尺寸檢視。新增品牌樣式未改動核心流程。skill 原始碼 lint 為 0 FAIL、2 WARN（兩處合法日期補零）。skill inspector 前後皆回報 `CDP timeout: Page.enable`，以 Playwright／Edge 的 390／768／1440px 截圖、路由與流程測試替代。
