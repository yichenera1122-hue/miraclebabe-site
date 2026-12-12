/* ==========================================================================
   奇蹟寶貝 Miracle Babe — 價格方案設定檔（唯一資料來源）
   Pricing configuration — the ONLY place to change numbers.

   改數字、加方案、加幣別、開關「即將推出」都只改這個檔案，版面會自動跟著變。
   - 比例一律寫小數：0.20 = 20%
   - 金額以 baseCurrency（美元）為準，其他幣別用 rate 換算顯示
   - 文字裡的 {creatorShare} 這類大括號，會自動代入下面 fees 的數字
   - status: "live" 已開放 / "pilot" 試行中 / "coming" 即將推出；enabled:false 則完全不顯示
   ========================================================================== */
window.MB_PRICING = {
  version: "2026-12-08",
  draft: true,                    // true = 頁面顯示「階段 0 暫定」標示
  baseCurrency: "USD",
  ratesAsOf: "2026-12",           // 參考匯率月份（只供顯示換算，結帳以金流平台即時匯率為準）

  /* ---- 費率（全站共用） ---- */
  fees: {
    creatorCommission: 0.20,          // 一般作品成交：平台抽成 → 創作者實拿 80%
    foundingCommission: 0.15,         // 創始奇蹟寶貝（首批）：平台抽成 → 實拿 85%
    foundingMonths: 12,               // 創始優惠月數
    personalBuyerFee: 0,              // 個人買家：不另收費
    nonprofitBuyerFee: 0.05,          // 非營利、學校、公益團體：授權服務費
    businessBuyerFee: 0.10,           // 企業、品牌：授權服務＋ESG 影響力報告費
    ipCommission: 0.10,               // 大型 IP 開發（影視、遊戲、出版改編）
    ipCapUSD: 30000,                  // IP 開發案平台抽成上限（每案，美元）
    processingAbsorbed: true,         // 刷卡／金流手續費由平台從抽成內吸收，不再扣創作者
    payoutMinimumUSD: 20,             // 創作者最低撥款金額
    payoutSchedule: { zh: "每月一次", en: "monthly" }
  },

  /* ---- 顯示幣別（rate = 1 美元可換多少；僅供參考） ---- */
  currencies: [
    { code: "USD", rate: 1,      zh: "美元",   en: "US dollar" },
    { code: "TWD", rate: 32,     zh: "新台幣", en: "New Taiwan dollar" },
    { code: "HKD", rate: 7.8,    zh: "港幣",   en: "Hong Kong dollar" },
    { code: "CNY", rate: 7.2,    zh: "人民幣", en: "Chinese yuan" },
    { code: "JPY", rate: 150,    zh: "日圓",   en: "Japanese yen" },
    { code: "KRW", rate: 1380,   zh: "韓圜",   en: "Korean won" },
    { code: "SGD", rate: 1.33,   zh: "新加坡幣", en: "Singapore dollar" },
    { code: "MYR", rate: 4.4,    zh: "馬幣",   en: "Malaysian ringgit" },
    { code: "AUD", rate: 1.5,    zh: "澳幣",   en: "Australian dollar" },
    { code: "EUR", rate: 0.92,   zh: "歐元",   en: "Euro" },
    { code: "GBP", rate: 0.78,   zh: "英鎊",   en: "Pound sterling" },
    { code: "CAD", rate: 1.37,   zh: "加幣",   en: "Canadian dollar" }
  ],
  // 依訪客瀏覽器語系猜預設幣別（只在本機判斷，不查 IP、不追蹤）
  localeCurrency: { "zh-TW": "TWD", "zh-HK": "HKD", "zh-CN": "CNY", "ja": "JPY", "ko": "KRW",
    "en-SG": "SGD", "ms": "MYR", "en-AU": "AUD", "en-GB": "GBP", "en-CA": "CAD",
    "de": "EUR", "fr": "EUR", "es": "EUR", "it": "EUR", "nl": "EUR" },

  /* ---- 授權地區（商業授權的建議價格倍數；創作者可自訂每個地區的價格） ---- */
  territories: [
    { id: "one",    mult: 1,   zh: "單一國家／地區", en: "One country or region" },
    { id: "lang",   mult: 1.4, zh: "同語言市場（如全球繁中）", en: "One language market (e.g. all Traditional Chinese)" },
    { id: "apac",   mult: 1.8, zh: "亞太區",         en: "Asia-Pacific" },
    { id: "global", mult: 2.5, zh: "全球",           en: "Worldwide" }
  ],

  /* ---- 試算器的買家類型（fee 指向上面 fees 的欄位） ---- */
  buyerTypes: [
    { id: "personal",  buyerFee: "personalBuyerFee",  commission: "creatorCommission", territory: false,
      zh: "個人", en: "Individual" },
    { id: "nonprofit", buyerFee: "nonprofitBuyerFee", commission: "creatorCommission", territory: true,
      zh: "非營利／學校", en: "Nonprofit / school" },
    { id: "business",  buyerFee: "businessBuyerFee",  commission: "creatorCommission", territory: true,
      zh: "企業／品牌", en: "Company / brand" },
    { id: "ip",        buyerFee: null,                commission: "ipCommission", territory: true, cap: "ipCapUSD",
      zh: "IP 開發案", en: "IP development" }
  ],

  /* ---- 方案卡片（依順序顯示；要加會員層級、ESG 年度方案，複製一張改 status 即可） ---- */
  plans: [
    { id: "creator", audience: "creator", status: "live", featured: true,
      name: { zh: "創作者", en: "Creators" },
      price: { zh: "上架免費", en: "Free to list" },
      sub: { zh: "成交才收 {creatorCommission}，你實拿 {creatorShare}", en: "We take {creatorCommission} only when you sell. You keep {creatorShare}." },
      features: [
        { zh: "不收上架費、月費、審核費", en: "No listing, monthly or review fees" },
        { zh: "創始奇蹟寶貝首 {foundingMonths} 個月實拿 {foundingShare}", en: "Founding creators keep {foundingShare} for the first {foundingMonths} months" },
        { zh: "刷卡與金流手續費由平台吸收", en: "Card and payment fees are on us" },
        { zh: "全球買家，以你所在國家的幣別收款", en: "Buyers worldwide, paid out in your local currency" },
        { zh: "每件作品自動生成線上展廳", en: "Every work gets its own virtual gallery" }
      ],
      cta: { zh: "成為奇蹟寶貝", en: "Become a Miracle Babe", href: "/#join" } },

    { id: "personal", audience: "buyer", status: "live",
      name: { zh: "個人買家", en: "Individuals" },
      price: { zh: "0 服務費", en: "No service fee" },
      sub: { zh: "看到的價格就是作品價格（稅另依所在地計）", en: "You pay the work's price (local tax added at checkout)" },
      features: [
        { zh: "個人收藏與非商業使用授權", en: "Personal, non-commercial licence" },
        { zh: "以你的幣別付款，信用卡與行動支付", en: "Pay in your currency, by card or mobile wallet" },
        { zh: "可選擇公開署名支持，或保持匿名", en: "Be credited as a supporter, or stay anonymous" }
      ],
      cta: { zh: "逛奇蹟樂園", en: "Visit the Park", href: "/#park" } },

    { id: "business", audience: "buyer", status: "live",
      name: { zh: "企業與品牌", en: "Companies & brands" },
      price: { zh: "授權服務費 {businessBuyerFee}", en: "{businessBuyerFee} licensing service fee" },
      sub: { zh: "含 ESG 影響力證明；非營利與學校 {nonprofitBuyerFee}", en: "Includes ESG impact proof; nonprofits and schools {nonprofitBuyerFee}" },
      features: [
        { zh: "商業授權，可依地區、期間、用途選擇", en: "Commercial licence by territory, term and use" },
        { zh: "影響力證明：支持了幾位創作者、金額流向", en: "Impact certificate: who you supported and where the money went" },
        { zh: "可列入企業 ESG／永續報告（社會面 S）", en: "Ready for your ESG / sustainability report (the S in ESG)" },
        { zh: "可在冠名藝廊公開致謝", en: "Optional public thanks in the Patron Gallery" },
        { zh: "多幣別發票，跨國稅務由金流夥伴處理", en: "Multi-currency invoices; cross-border tax handled by our payment partner" }
      ],
      cta: { zh: "看冠名藝廊", en: "See the Patron Gallery", href: "/#patrons" } },

    { id: "ip", audience: "buyer", status: "pilot",
      name: { zh: "大型 IP 開發", en: "IP development" },
      price: { zh: "個案洽談", en: "Let's talk" },
      sub: { zh: "影視、遊戲、出版改編：平台抽 {ipCommission}，每案上限 {ipCap}", en: "Film, games, publishing: {ipCommission} commission, capped at {ipCap} per deal" },
      features: [
        { zh: "選項權（option）與分階段授權", en: "Options and staged licensing" },
        { zh: "創作者保有署名權與故事尊重條款", en: "Creators keep credit and story-respect terms" },
        { zh: "可依國家／語言分區授權", en: "Licensing split by country or language" }
      ],
      cta: { zh: "跟我們聊聊", en: "Talk to us", href: "mailto:hello@miraclebabe.com?subject=IP%20development" } },

    /* ---- 以下為未來擴編預留，status 改成 "live" 就會變成正式方案 ---- */
    { id: "membership", audience: "buyer", status: "coming",
      name: { zh: "奇蹟之友會員", en: "Friends of Miracle Babe" },
      price: { zh: "月費制", en: "Monthly" },
      sub: { zh: "固定支持奇蹟寶貝，換會員專屬展覽與作品優先購", en: "Support creators every month; members' exhibitions and early access" },
      features: [], cta: null },

    { id: "esg-annual", audience: "buyer", status: "coming",
      name: { zh: "企業 ESG 年度方案", en: "Annual ESG programme" },
      price: { zh: "年約", en: "Annual" },
      sub: { zh: "年度授權額度＋季度影響力報告＋園區冠名", en: "Yearly licence credit, quarterly impact reports and Park naming" },
      features: [], cta: null },

    { id: "regional", audience: "all", status: "coming",
      name: { zh: "地區定價", en: "Regional pricing" },
      price: { zh: "依購買力調整", en: "Fair by region" },
      sub: { zh: "讓不同國家的個人買家都買得起", en: "Fair prices for individual buyers in every country" },
      features: [], cta: null }
  ],

  /* ---- 海外創作者收款方式（依金流夥伴實際支援為準） ---- */
  payouts: [
    { zh: "當地銀行帳戶（以當地幣別入帳）", en: "Local bank account, paid in your currency" },
    { zh: "國際電匯（SWIFT）", en: "International wire (SWIFT)" },
    { zh: "電子錢包（如 PayPal）", en: "Digital wallets (e.g. PayPal)" }
  ],

  /* ---- 海外買家付款方式 ---- */
  buyerPayments: [
    { zh: "信用卡／金融卡", en: "Credit and debit cards" },
    { zh: "Apple Pay、Google Pay", en: "Apple Pay, Google Pay" },
    { zh: "企業可用發票與銀行轉帳", en: "Invoice and bank transfer for companies" }
  ],

  /* ---- 常見問題（文字可用 {大括號} 代入數字） ---- */
  faq: [
    { q: { zh: "我在海外，可以成為奇蹟寶貝嗎？", en: "I live outside Taiwan. Can I join?" },
      a: { zh: "可以。作品與買家都是全球的。收款以你所在國家的幣別入帳，最低撥款 {payoutMinimum}，{payoutSchedule}撥款。", en: "Yes. Works and buyers are global. You're paid in your local currency, {payoutSchedule}, once you reach {payoutMinimum}." } },
    { q: { zh: "跨國的稅怎麼處理？", en: "How is cross-border tax handled?" },
      a: { zh: "我們規劃採用「代收代付（Merchant of Record）」金流夥伴：由它向買家收款，並依買家所在地計算、代收與申報增值稅（VAT／GST）等消費稅、開立發票。創作者的所得稅仍依你所在地規定自行申報，平台會提供年度收入明細。這是方向說明，不是稅務建議。", en: "We plan to use a Merchant of Record payment partner. It charges the buyer, works out, collects and files sales taxes such as VAT and GST where the buyer lives, and issues the invoice. Creators still report their own income tax where they live; we'll send a yearly earnings statement. This describes our direction; it isn't tax advice." } },
    { q: { zh: "創作者實拿的比例會再被扣手續費嗎？", en: "Is anything else taken from my share?" },
      a: { zh: "刷卡與金流手續費由平台從抽成裡吸收。若你選擇的收款方式（例如國際電匯）由銀行另收匯費，會在收款設定時先顯示。", en: "No platform-side fees. Card and payment fees come out of our commission. If your bank charges for a method such as an international wire, you'll see it when you set up payouts." } },
    { q: { zh: "授權範圍可以只限某些國家嗎？", en: "Can a licence cover only some countries?" },
      a: { zh: "可以。商業授權可選單一國家、同語言市場、亞太或全球，價格跟著範圍調整；創作者也可以自己訂每個地區的價格。", en: "Yes. Commercial licences can cover one country, one language market, Asia-Pacific or the world, priced by scope. Creators can set their own price for each." } },
    { q: { zh: "買家用捐款的心情購買可以嗎？", en: "Can I buy simply to support a creator?" },
      a: { zh: "當然可以。好作品與支持重生的人，兩件事可以同時成立。", en: "Of course. Great work and supporting someone's second life can be the same purchase." } },
    { q: { zh: "我的病歷或個人資料會公開嗎？", en: "Will my medical or personal details be public?" },
      a: { zh: "不會。平台不收病歷；你可以用化名，經歷標籤由你自己選。收款與稅務資料只交給金流夥伴，不會出現在頁面上。", en: "No. We never collect medical records. You can use a pen name and choose your own experience tags. Payout and tax details go only to our payment partner and never appear on the site." } }
  ]
};
