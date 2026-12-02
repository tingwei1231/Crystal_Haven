export const siteConfig = {
  brandName: '鎮晶坊', tagline: '天然水晶・專業刻印', demoMode: true,
  description: '鎮晶坊，天然水晶原礦與專業印章刻印。整理刻印需求、檢視詢價摘要，再自行透過 LINE 聯繫店家。',
  visuals: {
    logoImage: 'images/brand/logo.png', cardImage: 'images/brand/card.jpg',
    heroImage: 'images/brand/river-scroll.svg', heroAlt: '依鎮晶坊名片意境繪製的河岸、拱橋、舟船與街屋長卷', heroCredit: '河岸長卷・原創線描',
    sealImage: 'images/seal.webp', sealAlt: '石材印章與印面原創繪製示意', sealCredit: '刻印工藝示意 · 非實際作品',
    credit: '品牌標誌與名片由店家提供・商品圖為示意',
    sourceNote: '風景石形印章標誌與名片沿用店家提供的 image/logo.png、image/card.jpg。河岸長卷為本專案依名片的清明上河圖風格繪製的原創線描，非歷史畫作複製。礦石與刻印圖仍為示意，待換店家實拍。',
  },
  tradePolicy: '交易、校稿、付款、修改／取消及售後政策待店家提供，請先與店家確認，勿依示意內容付款。',
  lineOfficialId: '', lineAddFriendUrl: '', instagramUrl: '', facebookUrl: '', phone: '', address: '', businessHours: '', mapUrl: '',
  lineQrImage: '',
  siteUrl: import.meta.env?.VITE_SITE_URL || '', shippingSupported: false, pickupSupported: false,
  inquiryLimits: { text: 40, notes: 300, quantity: 99 },
  story: '鎮晶坊的標誌以自然風景石的輪廓，收進「鎮晶坊」三字；名片則以清明上河圖風格的街景與山水為底。從一枚印記到一幅長卷，讓天然礦石與刻印工藝有了共同的風景。',
  privacyNote: '表單只在目前頁面的記憶體中處理，不儲存至瀏覽器或後端。請勿填寫身分證、電話、地址等敏感資料；刻印文字若包含個資，請自行評估是否適合透過 LINE 傳送。',
};
