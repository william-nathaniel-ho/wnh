/* ==========================================================================
   WNH Starter Websites — config, bilingual copy & interactive quote
   Edit CONFIG below with your real WhatsApp number, Stripe Payment Links,
   and FPS details before launching ads.
   ========================================================================== */
(function () {
  'use strict';

  var CONFIG = {
    /* Replace with your HK WhatsApp number (no +, no spaces, e.g. '85291234567') */
    whatsappNumber: '85200000000',
    email: 'hello@wnhdesign.io',
    /* Stripe Payment Links — paste your live links once created in Stripe Dashboard */
    stripeDepositUrl: '',      /* e.g. 'https://buy.stripe.com/xxxx' (HK$1,990 deposit) */
    stripeEssentialUrl: '',    /* e.g. 'https://buy.stripe.com/yyyy' (HK$380/mo) */
    stripeGrowthUrl: '',       /* e.g. 'https://buy.stripe.com/zzzz' (HK$980/mo) */
    /* FPS (轉數快) details */
    fpsId: 'hello@wnhdesign.io',
    fpsName: 'WNH Design & Production'
  };

  var BASE_PRICE = 3980;
  var ADDON_PRICES = {
    bilingual: 1200,
    express: 1000,
    copy: 800,
    extraPage: 500
  };

  var COPY = {
    zh: {
      pageTitle: 'WNH Starter Websites — 香港中小企商業網站 HK$3,980',
      pageDesc: '專為香港中小企而設的專業商業網站方案：HK$3,980 一次過，包域名、高速雲端寄存、手機優先設計、WhatsApp 按鈕及基礎 SEO，7–10 日上線。',
      navSub: 'Starter Websites',
      navIncluded: '包含內容',
      navPricing: '收費方案',
      navProcess: '製作流程',
      navFaq: '常見問題',
      navCta: 'WhatsApp 查詢',

      eyebrow: 'WNH 設計工作室主理 · 香港中小企專享方案',
      h1a: '專業級商業網站，',
      h1b: 'HK$3,980',
      h1c: ' 一次過完成。',
      lead: '專為香港中小企、餐廳、診所及獨立品牌而設——毋須昂貴代理費，包 1 年域名、高速雲端寄存、手機優先排版、WhatsApp 即時按鈕及基礎 SEO，7–10 個工作天正式上線。',
      ctaWa: 'WhatsApp 免費諮詢',
      ctaPlan: '計算報價 / 立即預約',

      heroCardLab: '標準方案 · 一次過收費',
      heroCardUnit: 'HKD / 一次過（50% 訂金起計）',
      heroList: [
        '最多 6 頁完整商業網站（單語言：繁中或英文）',
        '包 1 年專屬域名（.com / .hk）+ 高速雲端寄存',
        '手機優先設計 + 聯絡表格 + WhatsApp 按鈕',
        '基礎 SEO 架構 + 2 輪設計修改'
      ],
      heroNote: '50% 訂金（HK$1,990）即可開工，完成確認上線前才付尾數。',

      trust: [
        ['7–10 個工作天', '由確認資料至正式上線'],
        ['50% 訂金起計', '支援 Stripe 信用卡及轉數快 FPS'],
        ['高速雲端寄存', '全球節點加速，手機秒開'],
        ['零隱藏月費', '保養計劃完全可選，絕不強迫']
      ],

      whyLab: '為何選擇 WNH Starter',
      whyTitle: '設計工作室的審美，中小企的實惠價錢',
      pillars: [
        ['01', '工作室級數設計', '不是套用過時雜亂的免費模板。沿用 WNH 商業品牌工作室的排版與視覺標準，讓客戶第一眼便信任你的專業。'],
        ['02', '極速載入 · SEO 就緒', '採用輕量架構配企業級高速雲端寄存，比傳統 WordPress 更快、更安全，內置標準標題結構、Sitemap 及 Google 商家連結。'],
        ['03', '流程透明 · 專人跟進', '明碼實價 HK$3,980 起，無需擔心無止境加價。開工前確認風格與頁數，全程 WhatsApp 直接與設計師溝通。']
      ],

      pricingLab: '收費及報價計算',
      pricingTitle: '清晰透明，按需要自由加配',
      pricingSub: '先以 HK$3,980 完成核心網站；如需雙語或特快上線，可即時勾選計算準確總價。',

      planBadge: '最受歡迎',
      planName: 'Starter Website',
      planUnit: '一次過收費',
      planDesc: '適合需要快速建立專業網上形象、接收查詢及提升信任度的香港中小企。',
      features: [
        '最多 6 頁（首頁、關於、服務、案例、聯絡等）',
        '1 種語言（繁體中文 或 English）',
        '手機及桌面響應式設計',
        '包 1 年專屬域名（.com / .hk）',
        '高速雲端寄存 + SSL 安全證書',
        '聯絡表格 + 浮動 WhatsApp 按鈕',
        '基礎 SEO 設定（標題、Meta、Sitemap）',
        '包含 2 輪設計及內容修改'
      ],

      addonsTitle: '按需要選配增值項目',
      addonsSub: '可選項目，即時更新總計及 50% 開工訂金。',
      addonBilingualTitle: '雙語版本（繁體中文 + English）',
      addonBilingualDesc: '完整雙語切換、雙語排版校對及基礎 SEO',
      addonExpressTitle: '5 日特快上線（Express）',
      addonExpressDesc: '優先排期，收齊資料後 5 個工作天內上線',
      addonCopyTitle: '文案整理 / AI 輔助撰稿',
      addonCopyDesc: '由你的 IG / FB 或簡介整理成清晰網站文案',
      addonExtraTitle: '額外頁面（第 7 頁起）',
      addonExtraDesc: 'HK$500 / 頁，適合更多服務或產品分類',

      sumTotal: '預算總計',
      sumDeposit: '開工 50% 訂金',
      sumDepositNote: '上線前確認滿意後支付餘下 50%',
      btnWaQuote: 'WhatsApp 確認此方案',
      btnBookNow: '立即付 50% 訂金預約（Stripe / FPS）',

      careLab: '可選後續保養',
      careTitle: '上線後想完全零煩惱？可選配月費保養',
      careSub: '完全自由選擇，絕不綑綁。適合希望由我們長期管理域名續期、安全及定期更新內容的商戶。',

      care1Badge: '輕量維護',
      care1Name: 'Essential Care',
      care1Price: 'HK$380',
      care1Unit: '/ 月（或年繳 HK$3,800）',
      care1List: [
        '每年域名自動續期及雲端託管維護',
        'SSL 證書及網站運作安全監察',
        '每月最多 1 次文字或圖片微調'
      ],
      care1For: '適合：網站內容較穩定、希望省心長期運作的商戶。',
      care1Btn: '查詢 Essential Care',

      care2Badge: '最推薦 · 活躍商戶',
      care2Name: 'Growth Care',
      care2Price: 'HK$980',
      care2Unit: '/ 月（隨時取消）',
      care2List: [
        '包含 Essential Care 全部維護項目',
        '每月最多 4 次內容、餐牌或推廣橫額更新',
        '優先 WhatsApp 支援（24 小時內回覆）',
        '每月載入速度、基礎 SEO 及 Google 商家檢視'
      ],
      care2For: '適合：定期推出優惠、更新服務或重視搜尋表現的業務。',
      care2Btn: '查詢 Growth Care',

      demoLab: '適用行業風格',
      demoTitle: '為不同香港中小企量身調整版面',
      demoSub: '不論是實體店、專業服務還是個人品牌，我們會按你的行業重點設計轉化動線（WhatsApp 預約、致電或表格查詢）。',
      demos: [
        ['F&B / 餐飲咖啡', 'KŌHĪ & CO. 珈琲屋', '餐牌展示 · 分店地圖 · WhatsApp 訂座', '餐飲 / 零售小店', '重點突出招牌菜式、營業時間、Google 地圖及一鍵訂座。', 'demos/cafe/', '點擊預覽實機示範 →'],
        ['Clinic / 美容醫療', '港灣物理治療中心', '療程項目 · 團隊資歷 · 網上預約', '診所 / 美容 / 物理治療', '清晰分類服務項目與收費，建立專業信任並引導即時查詢。', 'demos/clinic/', '點擊預覽實機示範 →'],
        ['Service / 專業服務', '經緯室內設計工程', '服務範圍 · 案例展示 · 報價查詢', '顧問 / 裝修 / 工作室', '簡潔呈現成功案例與流程，快速過濾及轉化高意向客戶。', 'demos/studio/', '點擊預覽實機示範 →']
      ],
      demoCta: 'WhatsApp 索取手機實機示範連結',

      procLab: '簡單四步上線',
      procTitle: '不拖泥帶水，7–10 日完成交付',
      steps: [
        ['01', '確認方案及付 50% 訂金', '透過 WhatsApp 確認業務需求，填寫簡短資料表並支付 50% 訂金（Stripe 或 FPS）。'],
        ['02', '設計與建站（第 1–5 日）', '我們按你的品牌感覺設計並建立網站初稿，發送專屬預覽連結給你檢視。'],
        ['03', '兩輪微調（第 6–8 日）', '在手機及電腦試用後提出意見，我們為你完成最多 2 輪細節調整。'],
        ['04', '付尾數及上線（第 9–10 日）', '確認滿意後支付餘下 50% 尾數，正式連接域名、SEO 及 WhatsApp 按鈕上線。']
      ],

      faqLab: '常見問題',
      faqTitle: '開始前，你可能想了解的細節',
      faqSub: '仍有其他問題？隨時直接 WhatsApp 聯絡我們，一般 1 小時內回覆。',
      faqs: [
        ['HK$3,980 真係包晒域名同寄存？第二年點計？', '是的，首年專屬域名（如 .com / .hk）及高速雲端寄存已包含在內，沒有隱藏開通費。第二年起你可以選擇參加 Essential Care（由我們代為續期及維護），或自行按成本續期域名（一般每年約 HK$100–250）。'],
        ['如果我未準備好網站文案同相片點算？', '完全沒問題！只要把你現有的 Instagram、Facebook、宣傳單張或簡單幾句介紹發給我們，我們會提供清晰的資料清單協助你整理；如希望由我們代為撰寫及編排文案，亦可加配「文案整理（+HK$800）」。'],
        ['我想網站同時有繁體中文同英文，點計？', 'HK$3,980 標準方案包含 1 種語言（繁體中文或英文）。如需完整雙語切換版本，只需加配 HK$1,200，包括雙語排版校對及基礎雙語 SEO 設定。'],
        ['點樣付款？支援轉數快 (FPS) 定信用卡？', '兩種都支援！確認方案後只需先付 50% 訂金即可開工，完成確認上線前才付餘下 50%。你可以使用 Stripe（Visa / Mastercard / Apple Pay / Google Pay）或香港轉數快 (FPS)。'],
        ['這個網站對 Google 搜尋 (SEO) 有幫助嗎？', '我們會做好所有基礎技術及站內 SEO（極速載入、手機友善排版、H1/H2 結構、Meta 標題描述、Sitemap 及 Google 商家連結），讓網站處於「SEO 就緒」狀態。同時我們會誠實說明：這不包含長期的關鍵字廣告或每月內容寫作代操。'],
        ['WNH Starter 與 WNH 主品牌定制項目有什麼分別？', 'WNH 主品牌專注大型品牌系統、影片、3D 及度身訂造的數碼體驗；WNH Starter 則是將我們的設計與工程標準系統化，省卻冗長會議，讓香港中小企以實惠價錢快速擁有高質素商業網站。']
      ],

      closeLab: '準備好開始？',
      closeTitle: '10 日後，讓客戶在手機看到最專業的你。',
      closeSub: '免費 WhatsApp 聊聊你的業務方向，我們會即時告訴你最適合的頁數與時間表。',
      closeWa: 'WhatsApp 免費查詢',
      closeBook: '立即預約開工',

      footStudio: 'WNH 主品牌工作室 →',
      footNote: '香港中小企商業網站方案 · 香港 / 珀斯',

      modalLab: '預約開工 · 50% 訂金',
      modalTitle: '選擇你的付款方式',
      modalSummaryPrefix: '已選方案：',
      modalDepositLabel: '本次開工訂金 (50%)：',
      modalTotalLabel: '項目總計：',
      modalStripeTitle: '選項 A — 信用卡 / Apple Pay（Stripe）',
      modalStripeDesc: '即時網上安全付款，完成後我們將於 2 小時內經 WhatsApp 聯絡你收集資料並開工。',
      modalStripeBtn: '前往 Stripe 支付訂金',
      modalStripeFallback: '經 WhatsApp 索取即時 Stripe 付款連結',
      modalFpsTitle: '選項 B — 轉數快 FPS（免手續費）',
      modalFpsDesc: '轉帳後將截圖經 WhatsApp 發送給我們，即時確認排期開工。',
      modalCopy: '複製',
      modalCopied: '已複製',
      modalFpsWa: '已轉帳 / 經 WhatsApp 發送截圖',
      waFloat: 'WhatsApp 查詢'
    },

    en: {
      pageTitle: 'WNH Starter Websites — HK$3,980 Business Websites for Hong Kong SMEs',
      pageDesc: 'Studio-grade websites for Hong Kong SMEs: HK$3,980 flat. Includes 1-year domain, fast cloud hosting, mobile-first design, WhatsApp button & basic SEO. Live in 7–10 days.',
      navSub: 'Starter Websites',
      navIncluded: 'Included',
      navPricing: 'Pricing',
      navProcess: 'Process',
      navFaq: 'FAQ',
      navCta: 'WhatsApp Us',

      eyebrow: 'By WNH Design Studio · Built for Hong Kong SMEs',
      h1a: 'Studio-grade business websites, ',
      h1b: 'HK$3,980',
      h1c: ' flat.',
      lead: 'Built for Hong Kong small businesses, cafés, clinics and independent brands — studio polish without agency bloat. Includes 1-year domain, fast cloud hosting, mobile-first layout, WhatsApp button & basic SEO. Live in 7–10 working days.',
      ctaWa: 'Chat on WhatsApp',
      ctaPlan: 'Estimate & Book',

      heroCardLab: 'Starter Package · One-time fee',
      heroCardUnit: 'HKD one-time (50% deposit to start)',
      heroList: [
        'Up to 6 pages (1 language: Traditional Chinese or English)',
        '1-year custom domain (.com / .hk) + fast cloud hosting',
        'Mobile-first design + contact form + WhatsApp button',
        'Basic SEO setup + 2 rounds of revisions'
      ],
      heroNote: 'Start with a 50% deposit (HK$1,990). Pay the remaining 50% only before launch.',

      trust: [
        ['7–10 Working Days', 'From onboarding to live launch'],
        ['50% Deposit to Start', 'Stripe card/Apple Pay or HK FPS'],
        ['Fast Cloud Hosting', 'Global CDN speed on mobile'],
        ['No Forced Monthly Fee', 'Care plans are completely optional']
      ],

      whyLab: 'Why WNH Starter',
      whyTitle: 'Design-studio standards, priced for SMEs',
      pillars: [
        ['01', 'Studio-Grade Craft', 'Not a cluttered off-the-shelf template. Built with the same typographic discipline and layout clarity as our main studio work.'],
        ['02', 'Fast & SEO-Ready', 'Lightweight code on enterprise cloud hosting beats bloated WordPress sites on speed, security, clean headings, sitemaps and Google Business links.'],
        ['03', 'Clear Scope, Direct Chat', 'Transparent pricing from HK$3,980 with zero hidden fees. Talk directly to the designer on WhatsApp from day one to launch.']
      ],

      pricingLab: 'Pricing & Instant Estimator',
      pricingTitle: 'Simple base price, flexible add-ons',
      pricingSub: 'Start with the HK$3,980 core website, and toggle any add-ons below to see your exact total and 50% deposit.',

      planBadge: 'Most Popular',
      planName: 'Starter Website',
      planUnit: 'One-time fee',
      planDesc: 'Everything a Hong Kong small business needs to look credible, load fast and convert mobile visitors into WhatsApp inquiries.',
      features: [
        'Up to 6 pages (Home, About, Services, Work, Contact, etc.)',
        '1 language (Traditional Chinese or English)',
        'Mobile-first responsive design',
        '1-year custom domain (.com / .hk)',
        'Fast cloud hosting + SSL certificate',
        'Contact form + floating WhatsApp button',
        'Basic SEO setup (titles, meta, sitemap)',
        '2 rounds of design & content revisions'
      ],

      addonsTitle: 'Optional Add-ons',
      addonsSub: 'Toggle what you need — total and 50% deposit update live.',
      addonBilingualTitle: 'Bilingual (Traditional Chinese + English)',
      addonBilingualDesc: 'Full language switcher, bilingual layout QA & SEO',
      addonExpressTitle: '5-Day Express Delivery',
      addonExpressDesc: 'Priority slot — live within 5 working days of receiving content',
      addonCopyTitle: 'Copywriting / AI Content Structuring',
      addonCopyDesc: 'We turn your IG, FB or brochure into clean website copy',
      addonExtraTitle: 'Extra Pages (beyond 6 pages)',
      addonExtraDesc: 'HK$500 per additional page',

      sumTotal: 'Estimated Total',
      sumDeposit: '50% Deposit to Start',
      sumDepositNote: 'Remaining 50% due before launch',
      btnWaQuote: 'Confirm This Plan on WhatsApp',
      btnBookNow: 'Pay 50% Deposit to Book (Stripe / FPS)',

      careLab: 'Optional Care Plans',
      careTitle: 'Want hands-off upkeep after launch?',
      careSub: '100% optional, cancel anytime. Ideal if you want us to handle annual domain renewal, security and regular updates.',

      care1Badge: 'Light Maintenance',
      care1Name: 'Essential Care',
      care1Price: 'HK$380',
      care1Unit: '/ month (or HK$3,800 / year)',
      care1List: [
        'Annual domain renewal & managed cloud hosting',
        'SSL certificate & uptime/security monitoring',
        'Up to 1 minor text or photo update per month'
      ],
      care1For: 'Best for businesses that want worry-free reliability.',
      care1Btn: 'Enquire Essential Care',

      care2Badge: 'Recommended · Active Businesses',
      care2Name: 'Growth Care',
      care2Price: 'HK$980',
      care2Unit: '/ month (cancel anytime)',
      care2List: [
        'Everything in Essential Care',
        'Up to 4 content, menu or promo updates per month',
        'Priority WhatsApp support (reply within 24h)',
        'Monthly speed, basic SEO & Google Business check'
      ],
      care2For: 'Best for businesses running regular promos or frequent updates.',
      care2Btn: 'Enquire Growth Care',

      demoLab: 'Industry Blueprints',
      demoTitle: 'Tailored to how Hong Kong customers buy',
      demoSub: 'Whether you run a storefront, clinic or consultancy, we structure every page around clear mobile actions — WhatsApp, call or enquiry.',
      demos: [
        ['F&B / Café', 'KŌHĪ & CO. Café', 'Menu · Location map · WhatsApp booking', 'F&B / Retail', 'Highlights signature dishes, opening hours, Google Maps and instant table enquiries.', 'demos/cafe/', 'View Live Demo →'],
        ['Clinic / Wellness', 'Harbour Physio Clinic', 'Treatments · Team · Appointment CTA', 'Clinics / Beauty / Physio', 'Clear service breakdown and credentials designed to build trust and drive bookings.', 'demos/clinic/', 'View Live Demo →'],
        ['Services / Studio', 'Meridian Build & Design', 'Capabilities · Case highlights · Quote CTA', 'Consultancies / Trades / Studios', 'Showcases real work and clear process to qualify high-intent enquiries fast.', 'demos/studio/', 'View Live Demo →']
      ],
      demoCta: 'Request Live Mobile Demo Links on WhatsApp',

      procLab: '4-Step Process',
      procTitle: 'No theatre — live in 7 to 10 working days',
      steps: [
        ['01', 'Confirm Scope & 50% Deposit', 'Quick WhatsApp chat, short intake form, and 50% deposit via Stripe or FPS to lock your slot.'],
        ['02', 'Design & Build (Days 1–5)', 'We craft your responsive site and send a private preview link to test on your phone and desktop.'],
        ['03', 'Two Revision Rounds (Days 6–8)', 'Share your feedback — we refine copy, visuals and layout across up to 2 focused rounds.'],
        ['04', 'Final 50% & Launch (Days 9–10)', 'Once approved, pay the balance and we connect your domain, SSL, SEO and WhatsApp button.']
      ],

      faqLab: 'FAQ',
      faqTitle: 'Common questions before we start',
      faqSub: 'Have a specific question? Message us on WhatsApp — we usually reply within 1 hour.',
      faqs: [
        ['Does HK$3,980 really include domain & hosting? What about Year 2?', 'Yes — your first year of domain (.com / .hk) and fast cloud hosting is included with no hidden setup fees. From Year 2, you can either join Essential Care (we handle renewal & upkeep) or renew your domain directly at cost (~HK$100–250/yr).'],
        ['What if I do not have copy or photos ready yet?', 'No problem. Send us your Instagram, Facebook, menu or bullet points and we will guide you with a simple checklist. If you want us to write and structure the copy for you, add our Copywriting option (+HK$800).'],
        ['Can my website be bilingual (Chinese + English)?', 'Yes! The HK$3,980 base plan covers 1 language (Chinese or English). Add the Bilingual add-on (+HK$1,200) for a full 繁中 / EN switcher, bilingual layout QA and bilingual SEO tags.'],
        ['How do I pay? Do you accept FPS and credit cards?', 'Both. We work on 50% deposit to start and 50% before launch. You can pay via Stripe (Visa, Mastercard, Apple Pay, Google Pay) or Hong Kong FPS (轉數快).'],
        ['Will my website be good for Google SEO?', 'We build every site to be SEO-ready: fast cloud loading, mobile-first layout, clean H1/H2 structure, meta tags, sitemap and Google Business Profile link. To be transparent, ongoing SEO campaigns or paid ads are separate.'],
        ['How is WNH Starter different from WNH\'s main studio work?', 'Our main studio focuses on bespoke brand systems, film, motion and 3D. WNH Starter packages our design and engineering standards into a streamlined, fixed-price offer built specifically for SMEs.']
      ],

      closeLab: 'Ready to launch?',
      closeTitle: 'Give your business a website you are proud to share.',
      closeSub: 'Send us a quick WhatsApp message — we will recommend the right setup and exact timeline.',
      closeWa: 'Start on WhatsApp',
      closeBook: 'Book Your Slot',

      footStudio: 'WNH Main Studio →',
      footNote: 'Starter Websites for Hong Kong SMEs · Hong Kong / Perth',

      modalLab: 'Book Your Slot · 50% Deposit',
      modalTitle: 'Choose your payment method',
      modalSummaryPrefix: 'Selected plan: ',
      modalDepositLabel: '50% Deposit Due Now:',
      modalTotalLabel: 'Project Total:',
      modalStripeTitle: 'Option A — Card / Apple Pay (Stripe)',
      modalStripeDesc: 'Pay securely online. We will message you on WhatsApp within 2 hours to kick off.',
      modalStripeBtn: 'Pay Deposit via Stripe',
      modalStripeFallback: 'Get Instant Stripe Link via WhatsApp',
      modalFpsTitle: 'Option B — Hong Kong FPS (轉數快 · Zero Fee)',
      modalFpsDesc: 'Transfer the 50% deposit and send your receipt screenshot on WhatsApp to confirm your slot.',
      modalCopy: 'Copy',
      modalCopied: 'Copied',
      modalFpsWa: 'Send FPS Receipt on WhatsApp',
      waFloat: 'WhatsApp Us'
    }
  };

  var state = {
    lang: 'zh',
    bilingual: false,
    express: false,
    copy: false,
    extraPages: 0
  };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function fmt(n) { return 'HK$' + Number(n).toLocaleString('en-US'); }

  function calc() {
    var total = BASE_PRICE;
    if (state.bilingual) total += ADDON_PRICES.bilingual;
    if (state.express) total += ADDON_PRICES.express;
    if (state.copy) total += ADDON_PRICES.copy;
    total += state.extraPages * ADDON_PRICES.extraPage;
    return { total: total, deposit: Math.round(total / 2) };
  }

  function summaryText() {
    var parts = [state.lang === 'zh' ? 'Starter Website (HK$3,980)' : 'Starter Website (HK$3,980)'];
    if (state.bilingual) parts.push(state.lang === 'zh' ? '雙語版本 (+HK$1,200)' : 'Bilingual (+HK$1,200)');
    if (state.express) parts.push(state.lang === 'zh' ? '5日特快 (+HK$1,000)' : '5-Day Express (+HK$1,000)');
    if (state.copy) parts.push(state.lang === 'zh' ? '文案整理 (+HK$800)' : 'Copywriting (+HK$800)');
    if (state.extraPages > 0) {
      parts.push(state.lang === 'zh'
        ? ('額外 ' + state.extraPages + ' 頁 (+' + fmt(state.extraPages * ADDON_PRICES.extraPage) + ')')
        : ('+' + state.extraPages + ' extra page(s) (+' + fmt(state.extraPages * ADDON_PRICES.extraPage) + ')'));
    }
    return parts.join(' + ');
  }

  function waUrl(text) {
    return 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(text);
  }

  function defaultWaMsg() {
    return state.lang === 'zh'
      ? '你好 WNH！我想查詢 Starter Website（HK$3,980）網站設計方案。'
      : 'Hi WNH! I would like to enquire about the Starter Website (HK$3,980) package.';
  }

  function quoteWaMsg() {
    var p = calc();
    if (state.lang === 'zh') {
      return '你好 WNH！我想查詢以下網站方案：\n' + summaryText() +
        '\n預算總計：' + fmt(p.total) + '（50% 訂金 ' + fmt(p.deposit) + '）';
    }
    return 'Hi WNH! I would like to confirm this website plan:\n' + summaryText() +
      '\nTotal: ' + fmt(p.total) + ' (50% deposit: ' + fmt(p.deposit) + ')';
  }

  function renderPrices() {
    var p = calc();
    $('#sum-total').textContent = fmt(p.total);
    $('#sum-deposit').textContent = fmt(p.deposit);
    $('#extra-count').textContent = String(state.extraPages);
    $('#btn-wa-quote').href = waUrl(quoteWaMsg());

    /* Modal values */
    $('#m-summary').textContent = summaryText();
    $('#m-deposit').textContent = fmt(p.deposit);
    $('#m-total').textContent = fmt(p.total);
    $('#m-fps-wa').href = waUrl(
      (state.lang === 'zh'
        ? '你好 WNH！我已透過 FPS 支付 50% 訂金（' + fmt(p.deposit) + '），方案：'
        : 'Hi WNH! I have transferred the 50% deposit (' + fmt(p.deposit) + ') via FPS for: ') +
      summaryText()
    );

    var stripeBtn = $('#m-stripe-btn');
    var c = COPY[state.lang];
    if (CONFIG.stripeDepositUrl && p.total === BASE_PRICE) {
      stripeBtn.href = CONFIG.stripeDepositUrl;
      stripeBtn.textContent = c.modalStripeBtn + ' (' + fmt(p.deposit) + ')';
    } else if (CONFIG.stripeDepositUrl) {
      /* When add-ons change total, route via WhatsApp for an exact custom Stripe link */
      stripeBtn.href = waUrl(quoteWaMsg() + (state.lang === 'zh' ? '\n請發送 Stripe 付款連結。' : '\nPlease send my Stripe payment link.'));
      stripeBtn.textContent = c.modalStripeFallback;
    } else {
      stripeBtn.href = waUrl(quoteWaMsg() + (state.lang === 'zh' ? '\n請發送 Stripe 付款連結。' : '\nPlease send my Stripe payment link.'));
      stripeBtn.textContent = c.modalStripeFallback;
    }
  }

  function renderLang(lang) {
    state.lang = lang === 'en' ? 'en' : 'zh';
    var c = COPY[state.lang];
    document.documentElement.lang = state.lang === 'zh' ? 'zh-Hant-HK' : 'en';
    document.title = c.pageTitle;
    var metaDesc = $('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', c.pageDesc);

    $$('.lang-toggle button').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.dataset.lang === state.lang ? 'true' : 'false');
    });

    /* Simple text bindings */
    $$('[data-i18n]').forEach(function (el) {
      var key = el.dataset.i18n;
      if (c[key] != null) el.textContent = c[key];
    });

    /* Lists */
    $('#hero-list').innerHTML = c.heroList.map(function (t) {
      return '<li><span class="st-check" aria-hidden="true">&#10003;</span><span>' + t + '</span></li>';
    }).join('');

    $('#trust-bar').innerHTML = c.trust.map(function (item) {
      return '<div class="st-trust-item"><strong>' + item[0] + '</strong><span>' + item[1] + '</span></div>';
    }).join('');

    $('#pillars-grid').innerHTML = c.pillars.map(function (p) {
      return '<article class="st-card"><span class="st-card-num">' + p[0] + '</span><h3>' + p[1] + '</h3><p>' + p[2] + '</p></article>';
    }).join('');

    $('#features-list').innerHTML = c.features.map(function (f) {
      return '<li><span class="st-check" aria-hidden="true">&#10003;</span><span>' + f + '</span></li>';
    }).join('');

    $('#care1-list').innerHTML = c.care1List.map(function (f) {
      return '<li><span class="st-check" aria-hidden="true">&#10003;</span><span>' + f + '</span></li>';
    }).join('');
    $('#care2-list').innerHTML = c.care2List.map(function (f) {
      return '<li><span class="st-check" aria-hidden="true">&#10003;</span><span>' + f + '</span></li>';
    }).join('');

    $('#demos-grid').innerHTML = c.demos.map(function (d, idx) {
      return '<a class="st-demo-card" href="' + d[5] + '" target="_blank" rel="noopener">' +
        '<div class="st-demo-mock m' + (idx + 1) + '">' +
          '<div class="st-mock-bar"><span></span><span></span><span></span></div>' +
          '<div class="st-mock-ui"><strong>' + d[1] + '</strong><small>' + d[2] + '</small></div>' +
        '</div>' +
        '<div class="st-demo-body"><span class="lab lab-ink">' + d[0] + '</span><h3>' + d[3] + '</h3><p>' + d[4] + '</p>' +
        '<span class="st-demo-link">' + d[6] + '</span></div>' +
      '</a>';
    }).join('');

    $('#steps-grid').innerHTML = c.steps.map(function (s) {
      return '<div class="st-step"><div class="st-step-n">' + s[0] + '</div><h3>' + s[1] + '</h3><p>' + s[2] + '</p></div>';
    }).join('');

    $('#faq-list').innerHTML = c.faqs.map(function (q, i) {
      return '<details class="st-faq-item"' + (i === 0 ? ' open' : '') + '>' +
        '<summary>' + q[0] + '</summary>' +
        '<p class="st-faq-ans">' + q[1] + '</p>' +
      '</details>';
    }).join('');

    /* Update static WhatsApp links */
    var waGeneral = waUrl(defaultWaMsg());
    $$('[data-wa-general]').forEach(function (a) { a.href = waGeneral; });
    $('#btn-care1').href = CONFIG.stripeEssentialUrl || waUrl(
      state.lang === 'zh' ? '你好 WNH！我想了解 Essential Care（HK$380/月）保養計劃。' : 'Hi WNH! I would like to enquire about Essential Care (HK$380/mo).'
    );
    $('#btn-care2').href = CONFIG.stripeGrowthUrl || waUrl(
      state.lang === 'zh' ? '你好 WNH！我想了解 Growth Care（HK$980/月）保養計劃。' : 'Hi WNH! I would like to enquire about Growth Care (HK$980/mo).'
    );
    $('#btn-demo-wa').href = waUrl(
      state.lang === 'zh' ? '你好 WNH！我想睇 Starter Website 嘅手機實機示範連結。' : 'Hi WNH! Could you share live mobile demo links for Starter Websites?'
    );

    renderPrices();
    try { localStorage.setItem('wnh_starter_lang', state.lang); } catch (e) { /* ignore */ }
  }

  function init() {
    /* FPS details */
    $('#fps-id-val').textContent = CONFIG.fpsId;
    $('#fps-name-val').textContent = CONFIG.fpsName;
    var mailEl = $('#foot-mail');
    if (mailEl) { mailEl.textContent = CONFIG.email; mailEl.href = 'mailto:' + CONFIG.email; }
    var yr = $('#foot-year');
    if (yr) yr.textContent = String(new Date().getFullYear());

    /* Language buttons */
    $$('.lang-toggle button').forEach(function (btn) {
      btn.addEventListener('click', function () { renderLang(btn.dataset.lang); });
    });

    /* Add-on checkboxes */
    ['bilingual', 'express', 'copy'].forEach(function (key) {
      var cb = $('#addon-' + key);
      var row = cb.closest('.st-addon');
      cb.addEventListener('change', function () {
        state[key] = cb.checked;
        row.classList.toggle('is-on', cb.checked);
        renderPrices();
      });
    });

    /* Extra pages stepper */
    $('#extra-minus').addEventListener('click', function () {
      if (state.extraPages > 0) {
        state.extraPages--;
        $('#addon-extra-row').classList.toggle('is-on', state.extraPages > 0);
        renderPrices();
      }
    });
    $('#extra-plus').addEventListener('click', function () {
      if (state.extraPages < 10) {
        state.extraPages++;
        $('#addon-extra-row').classList.toggle('is-on', state.extraPages > 0);
        renderPrices();
      }
    });

    /* Payment modal */
    var modal = $('#pay-modal');
    $$('[data-open-pay]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        renderPrices();
        if (typeof modal.showModal === 'function') modal.showModal();
        else modal.setAttribute('open', '');
      });
    });
    $('#modal-close').addEventListener('click', function () {
      if (typeof modal.close === 'function') modal.close();
      else modal.removeAttribute('open');
    });
    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        if (typeof modal.close === 'function') modal.close();
        else modal.removeAttribute('open');
      }
    });

    /* Copy FPS ID */
    $('#copy-fps').addEventListener('click', function () {
      var btn = $('#copy-fps');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(CONFIG.fpsId);
      }
      btn.textContent = COPY[state.lang].modalCopied;
      setTimeout(function () { btn.textContent = COPY[state.lang].modalCopy; }, 1800);
    });

    /* URL param ?lang=en or saved preference; default is zh (繁中) */
    var urlLang = new URLSearchParams(location.search).get('lang');
    var saved = '';
    try { saved = localStorage.getItem('wnh_starter_lang') || ''; } catch (e) { /* ignore */ }
    renderLang(urlLang === 'en' ? 'en' : (urlLang === 'zh' ? 'zh' : (saved || 'zh')));
  }

  document.addEventListener('DOMContentLoaded', init);
})();
