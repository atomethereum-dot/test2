/* Aviso de Perps (modelo 19, "Slides"): tarjeta con 3 diapositivas sobre la interfaz real de Perps.
   1 · Perpetuals are live · 2 · Non-custodial y cualquier billetera EVM · 3 · 10x / 20x / 40x, cualquier dispositivo, 24/7.
   Sale una sola vez por persona (localStorage "sx:pop:perps1"), despues de la intro de carga. No sale dentro de la
   miniatura de la portada, ni si ya se entra directo a Perps. "Start trading perps" abre Perps; X, "Not now", Esc o
   tocar fuera lo cierran. Las diapositivas avanzan solas cada 6 s (se paran al tocarlas) y se pueden deslizar. */
(function () {
  var d = document, de = d.documentElement, KEY = "sx:pop:perps1";
  try { if (window.self !== window.top) return; } catch (e) { return; }
  try { if (localStorage.getItem(KEY)) return; } catch (e) { return; }
  if (location.hash === "#perps") return;
  var still = false; try { still = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  var css = d.createElement("style");
  css.textContent =
    "#sxPop{position:fixed;inset:0;z-index:2147482000;display:grid;place-items:center;padding:max(14px,env(safe-area-inset-top)) max(14px,env(safe-area-inset-right)) max(14px,env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left));overflow-y:auto;overscroll-behavior:contain;background:rgba(0,0,0,.62);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;transition:opacity .35s ease;font-family:'SxH Plex','IBM Plex Sans',system-ui,sans-serif;color:#fff;-webkit-font-smoothing:antialiased}" +
    "#sxPop.on{opacity:1}" +
    "#sxPop .pc{outline:0;position:relative;width:min(560px,100%);max-height:calc(100vh - 28px);max-height:calc(100dvh - 28px);overflow-y:auto;overscroll-behavior:contain;background:#07090d;border:1px solid rgba(255,255,255,.1);box-shadow:0 40px 120px rgba(0,0,0,.7);transform:translateY(14px) scale(.985);transition:transform .45s cubic-bezier(.22,.72,.24,1)}" +
    "#sxPop.on .pc{transform:none}" +
    "#sxPop .im{position:relative;height:280px;overflow:hidden;border-bottom:1px solid rgba(255,255,255,.08);background:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px) 0 0/24px 24px,linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px) 0 0/24px 24px,radial-gradient(80% 90% at 30% 20%,rgba(21,105,255,.22),transparent 70%),#05070b}" +
    "#sxPop .im img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top left;opacity:0;transition:opacity .45s ease}" +
    "#sxPop .im img.on.ld{opacity:1}" +
    "#sxPop .im:after{content:'';position:absolute;left:0;right:0;bottom:0;height:34%;background:linear-gradient(rgba(7,9,13,0),#07090d);pointer-events:none;z-index:1}" +
    "#sxPop .pg{position:absolute;right:14px;bottom:12px;z-index:2;font:500 10.5px 'SxH Mono','IBM Plex Mono',monospace;letter-spacing:.16em;color:#fff;background:rgba(0,0,0,.62);padding:5px 9px}" +
    "#sxPop .x{position:absolute;top:14px;right:14px;z-index:3;width:34px;height:34px;display:grid;place-items:center;padding:0;border:1px solid rgba(255,255,255,.14);background:#07090d;color:#c6ccd8;font-size:18px;line-height:1;cursor:pointer}" +
    "#sxPop .x:hover{color:#fff;border-color:rgba(255,255,255,.35)}" +
    "#sxPop .tx{position:relative;padding:22px 26px 24px}" +
    "#sxPop .sls{display:grid}#sxPop .sl{grid-area:1/1;display:grid;align-content:start;gap:14px;min-width:0;visibility:hidden;opacity:0}#sxPop .sl.on{visibility:visible;opacity:1;animation:sxPopIn .4s ease}" +
    "@keyframes sxPopIn{from{opacity:0;transform:translateX(10px)}to{opacity:1;transform:none}}" +
    "#sxPop .live{display:inline-flex;align-items:center;gap:8px;font:500 10.5px 'SxH Mono','IBM Plex Mono',monospace;letter-spacing:.16em;text-transform:uppercase;color:#0ecb81}" +
    "#sxPop .live i{width:7px;height:7px;border-radius:50%;background:#0ecb81;box-shadow:0 0 0 4px rgba(14,203,129,.16),0 0 10px rgba(14,203,129,.8)}" +
    "#sxPop .live.b{color:#7fb0ff}#sxPop .live.b i{background:#1f8fff;box-shadow:0 0 0 4px rgba(31,143,255,.16),0 0 10px rgba(31,143,255,.8)}" +
    "#sxPop h2{margin:0;font-weight:300;font-size:30px;overflow-wrap:anywhere;line-height:1.08;letter-spacing:-.025em}#sxPop h2 b{font-weight:500}" +
    "#sxPop .lead{margin:0;font-size:15px;line-height:1.65;color:#c6ccd8;overflow-wrap:break-word}" +
    "#sxPop .chips{display:flex;flex-wrap:wrap;gap:8px}" +
    "#sxPop .chips span{display:inline-flex;align-items:center;gap:8px;height:30px;padding:0 12px;border:1px solid rgba(255,255,255,.1);font:500 10.5px 'SxH Mono','IBM Plex Mono',monospace;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap;color:#dfe3ea;background:rgba(255,255,255,.02)}" +
    "#sxPop .chips span i{width:5px;height:5px;background:#1f8fff;box-shadow:0 0 8px #1f8fff}" +
    "#sxPop .chips span.lv{color:#fff;border-color:rgba(31,143,255,.55);background:rgba(21,105,255,.12)}" +
    "#sxPop .ft{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:18px;min-width:0}" +
    "#sxPop .dots{display:flex;gap:6px;flex:none}#sxPop .dots button{width:22px;height:14px;padding:0;border:0;background:none;cursor:pointer;position:relative}" +
    "#sxPop .dots button:before{content:'';position:absolute;left:0;right:0;top:6px;height:2px;background:#2b303b;transition:background .3s}" +
    "#sxPop .dots button.on:before{background:#1569ff;box-shadow:0 0 8px #1f8fff}" +
    "#sxPop .nx{min-width:0;padding:6px 0;border:0;background:none;font:500 10.5px 'SxH Mono','IBM Plex Mono',monospace;letter-spacing:.16em;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#7c8496;cursor:pointer}#sxPop .nx:hover{color:#fff}" +
    "#sxPop .row{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}" +
    "#sxPop .b1,#sxPop .b2{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:48px;padding:0 22px;border:0;font:500 11.5px 'SxH Mono','IBM Plex Mono',monospace;letter-spacing:.16em;text-transform:uppercase;white-space:nowrap;cursor:pointer}" +
    "#sxPop .b1{background:#1569ff;color:#fff;box-shadow:0 10px 34px rgba(21,105,255,.35)}#sxPop .b1:hover{background:#2a78ff}" +
    "#sxPop .b2{background:transparent;color:#c6ccd8;border:1px solid rgba(255,255,255,.1)}#sxPop .b2:hover{color:#fff;border-color:rgba(255,255,255,.3)}" +
    "@media (max-width:640px){#sxPop{padding:14px}#sxPop .im{height:150px}#sxPop .tx{padding:18px 18px 20px}#sxPop h2{font-size:26px}#sxPop .lead{font-size:14px;line-height:1.55}" +
    "#sxPop .chips{gap:6px}#sxPop .chips span{height:27px;padding:0 9px;font-size:9.5px;letter-spacing:.1em}#sxPop .row{gap:4px}#sxPop .row .b1{flex:1 1 100%}#sxPop .row .b2{flex:1 1 100%;height:36px;border:0;color:#7c8496}}" +
    "@media (max-width:640px){#sxPop .nx .nl,#sxPop .pg{display:none}#sxPop .im img.m{inset:0 auto auto 0;height:auto;object-fit:fill;margin-top:-24.2%}#sxPop .im img.f{inset:0 auto auto -9.4%;width:109.4%;height:auto;object-fit:fill}}" +
    "@media (max-height:700px){#sxPop .im{height:120px}}" +
    "@media (max-width:380px){#sxPop .tx{padding:16px 15px 18px}#sxPop h2{font-size:24px}#sxPop .lead{font-size:13.5px}#sxPop .sl{gap:12px}#sxPop .chips span{height:26px;padding:0 8px;font-size:9px;letter-spacing:.08em;gap:6px}#sxPop .nx{font-size:9.5px;letter-spacing:.1em}#sxPop .b1{font-size:10.5px;letter-spacing:.12em;padding:0 12px}#sxPop .x{top:10px;right:10px;width:30px;height:30px}#sxPop .pg{font-size:9.5px}}" +
    "@media (max-width:300px){#sxPop h2{font-size:21px}#sxPop .lead{font-size:13px}#sxPop .chips span{font-size:8.5px;padding:0 6px}#sxPop .b1{font-size:9.5px;letter-spacing:.08em}}" +
    "@media (max-height:600px){#sxPop .im{height:96px}#sxPop .tx{padding-top:14px;padding-bottom:14px}#sxPop .ft,#sxPop .row{margin-top:12px}}" +
    "@media (max-height:500px){#sxPop .im{display:none}#sxPop .pc{width:min(620px,100%)}#sxPop h2{font-size:22px}#sxPop .lead{font-size:13px;line-height:1.5}#sxPop .sl{gap:9px}#sxPop .row{flex-wrap:nowrap}#sxPop .row .b1{flex:1 1 auto;height:42px}#sxPop .row .b2{flex:0 0 auto;height:42px;width:auto;padding:0 16px}}" +
    "@media (prefers-reduced-motion:reduce){#sxPop,#sxPop .pc,#sxPop .im img{transition:none}#sxPop .sl.on{animation:none}}";

  /* textos del aviso en los 14 idiomas del selector (el del documento: html lang, que pone dex-i18n.js) */
  var POP = {
    en: { live: "Live now", h1: "Perpetuals are <b>live.</b>", l1: "Live order books, advanced charts, limit and market orders, cross or isolated margin. Every order is signed by your own wallet.",
      nc: "Non-custodial", evm: "Any EVM wallet", dev: "Any device", m24: "24/7 markets", sig: "Signed by you", nx: "Next · ", bk: ["Back to ", "start ↺"],
      h2: "Your keys. <b>Your funds.</b>", l2: "Sectora never holds your funds. Every order is signed by your own wallet: MetaMask, Rabby or any EVM wallet you already use.",
      lv: "Leverage", h3: "10x, 20x, <b>up to 40x.</b>", l3: "Leverage on BTC, ETH, SOL and more, with cross or isolated margin. Trade from your phone, tablet or desktop, 24/7. Deposit USDC from Arbitrum in about a minute.",
      cta: "Start trading perps", no: "Not now", aria: "Perpetuals are live on Sectora DEX", cl: "Close", sl: "Slide", alt: "Sectora DEX perpetuals interface" },
    es: { live: "Ya en vivo", h1: "Los perpetuos están <b>en vivo.</b>", l1: "Libros de órdenes en vivo, gráficos avanzados, órdenes límite y a mercado, margen cruzado o aislado. Cada orden la firma tu propia wallet.",
      nc: "Sin custodia", evm: "Cualquier wallet EVM", dev: "Cualquier dispositivo", m24: "Mercados 24/7", sig: "Firmado por ti", nx: "Siguiente · ", bk: ["Volver al ", "inicio ↺"],
      h2: "Tus claves. <b>Tus fondos.</b>", l2: "Sectora nunca custodia tus fondos. Cada orden la firma tu propia wallet: MetaMask, Rabby o cualquier wallet EVM que ya uses.",
      lv: "Apalancamiento", h3: "10x, 20x, <b>hasta 40x.</b>", l3: "Apalancamiento en BTC, ETH, SOL y más, con margen cruzado o aislado. Opera desde tu teléfono, tablet u ordenador, 24/7. Deposita USDC desde Arbitrum en un minuto.",
      cta: "Operar perpetuos", no: "Ahora no", aria: "Los perpetuos están en vivo en Sectora DEX", cl: "Cerrar", sl: "Diapositiva", alt: "Interfaz de perpetuos de Sectora DEX" },
    zh: { live: "现已上线", h1: "永续合约 <b>已上线。</b>", l1: "实时订单簿、高级图表、限价单和市价单、全仓或逐仓保证金。每一笔订单都由您自己的钱包签名。",
      nc: "非托管", evm: "任意 EVM 钱包", dev: "任意设备", m24: "全天候市场", sig: "由您签名", nx: "下一页 · ", bk: ["", "回到开头 ↺"],
      h2: "您的密钥。<b>您的资金。</b>", l2: "Sectora 从不托管您的资金。每一笔订单都由您自己的钱包签名：MetaMask、Rabby 或您已在使用的任意 EVM 钱包。",
      lv: "杠杆", h3: "10 倍、20 倍，<b>最高 40 倍。</b>", l3: "BTC、ETH、SOL 等均可加杠杆，支持全仓或逐仓保证金。手机、平板或电脑全天候交易。通过 Arbitrum 存入 USDC，约一分钟到账。",
      cta: "开始交易永续合约", no: "以后再说", aria: "Sectora DEX 永续合约已上线", cl: "关闭", sl: "第", alt: "Sectora DEX 永续合约界面" },
    hi: { live: "अभी लाइव", h1: "परपेचुअल्स <b>लाइव हैं।</b>", l1: "लाइव ऑर्डर बुक, एडवांस्ड चार्ट, लिमिट और मार्केट ऑर्डर, क्रॉस या आइसोलेटेड मार्जिन। हर ऑर्डर पर आपका अपना वॉलेट हस्ताक्षर करता है।",
      nc: "नॉन-कस्टोडियल", evm: "कोई भी EVM वॉलेट", dev: "कोई भी डिवाइस", m24: "24/7 बाज़ार", sig: "आपके हस्ताक्षर", nx: "आगे · ", bk: ["", "शुरुआत पर लौटें ↺"],
      h2: "आपकी की। <b>आपके फ़ंड।</b>", l2: "Sectora कभी आपके फ़ंड नहीं रखता। हर ऑर्डर पर आपका अपना वॉलेट हस्ताक्षर करता है: MetaMask, Rabby या कोई भी EVM वॉलेट जो आप पहले से इस्तेमाल करते हैं।",
      lv: "लीवरेज", h3: "10x, 20x, <b>40x तक।</b>", l3: "BTC, ETH, SOL और अन्य पर लीवरेज, क्रॉस या आइसोलेटेड मार्जिन के साथ। फ़ोन, टैबलेट या डेस्कटॉप से 24/7 ट्रेड करें। Arbitrum से लगभग एक मिनट में USDC जमा करें।",
      cta: "परपेचुअल्स ट्रेड करें", no: "अभी नहीं", aria: "Sectora DEX पर परपेचुअल्स लाइव हैं", cl: "बंद करें", sl: "स्लाइड", alt: "Sectora DEX परपेचुअल्स इंटरफ़ेस" },
    ar: { live: "متاحة الآن", h1: "العقود الدائمة <b>متاحة الآن.</b>", l1: "دفاتر أوامر مباشرة، ورسوم بيانية متقدمة، وأوامر محددة وأوامر سوق، وهامش متقاطع أو معزول. كل أمر توقّعه محفظتك الخاصة.",
      nc: "بلا حفظ للأموال", evm: "أي محفظة EVM", dev: "أي جهاز", m24: "أسواق على مدار الساعة", sig: "بتوقيعك", nx: "التالي · ", bk: ["", "العودة إلى البداية ↺"],
      h2: "مفاتيحك. <b>أموالك.</b>", l2: "لا تحتفظ Sectora بأموالك أبدًا. كل أمر توقّعه محفظتك الخاصة: MetaMask أو Rabby أو أي محفظة EVM تستخدمها بالفعل.",
      lv: "الرافعة المالية", h3: "10x و20x <b>وحتى 40x.</b>", l3: "رافعة مالية على BTC وETH وSOL وغيرها، مع هامش متقاطع أو معزول. تداول من هاتفك أو جهازك اللوحي أو حاسوبك على مدار الساعة. أودِع USDC من Arbitrum خلال دقيقة تقريبًا.",
      cta: "ابدأ تداول العقود الدائمة", no: "ليس الآن", aria: "العقود الدائمة متاحة على Sectora DEX", cl: "إغلاق", sl: "شريحة", alt: "واجهة العقود الدائمة في Sectora DEX" },
    pt: { live: "Já ao vivo", h1: "Os perpétuos estão <b>ao vivo.</b>", l1: "Livros de ofertas ao vivo, gráficos avançados, ordens limitadas e a mercado, margem cruzada ou isolada. Cada ordem é assinada pela sua própria carteira.",
      nc: "Sem custódia", evm: "Qualquer carteira EVM", dev: "Qualquer dispositivo", m24: "Mercados 24/7", sig: "Assinado por você", nx: "Próximo · ", bk: ["Voltar ao ", "início ↺"],
      h2: "Suas chaves. <b>Seus fundos.</b>", l2: "A Sectora nunca guarda seus fundos. Cada ordem é assinada pela sua própria carteira: MetaMask, Rabby ou qualquer carteira EVM que você já usa.",
      lv: "Alavancagem", h3: "10x, 20x, <b>até 40x.</b>", l3: "Alavancagem em BTC, ETH, SOL e mais, com margem cruzada ou isolada. Negocie pelo celular, tablet ou computador, 24/7. Deposite USDC pela Arbitrum em cerca de um minuto.",
      cta: "Negociar perpétuos", no: "Agora não", aria: "Os perpétuos estão ao vivo na Sectora DEX", cl: "Fechar", sl: "Slide", alt: "Interface de perpétuos da Sectora DEX" },
    fr: { live: "En direct", h1: "Les perpétuels sont <b>en direct.</b>", l1: "Carnets d’ordres en direct, graphiques avancés, ordres à cours limité et au marché, marge croisée ou isolée. Chaque ordre est signé par votre propre portefeuille.",
      nc: "Non custodial", evm: "Tout portefeuille EVM", dev: "Tout appareil", m24: "Marchés 24 h/24", sig: "Signé par vous", nx: "Suivant · ", bk: ["Retour au ", "début ↺"],
      h2: "Vos clés. <b>Vos fonds.</b>", l2: "Sectora ne détient jamais vos fonds. Chaque ordre est signé par votre propre portefeuille : MetaMask, Rabby ou tout portefeuille EVM que vous utilisez déjà.",
      lv: "Effet de levier", h3: "10x, 20x, <b>jusqu’à 40x.</b>", l3: "Effet de levier sur BTC, ETH, SOL et plus, en marge croisée ou isolée. Tradez depuis votre téléphone, tablette ou ordinateur, 24 h/24. Déposez des USDC depuis Arbitrum en une minute environ.",
      cta: "Trader les perpétuels", no: "Plus tard", aria: "Les perpétuels sont en direct sur Sectora DEX", cl: "Fermer", sl: "Diapositive", alt: "Interface des perpétuels de Sectora DEX" },
    ru: { live: "Уже работает", h1: "Бессрочные фьючерсы <b>уже работают.</b>", l1: "Живые книги ордеров, продвинутые графики, лимитные и рыночные ордера, кросс- или изолированная маржа. Каждый ордер подписывает ваш собственный кошелёк.",
      nc: "Без кастодиана", evm: "Любой EVM-кошелёк", dev: "Любое устройство", m24: "Рынки 24/7", sig: "Подписано вами", nx: "Далее · ", bk: ["", "В начало ↺"],
      h2: "Ваши ключи. <b>Ваши средства.</b>", l2: "Sectora никогда не хранит ваши средства. Каждый ордер подписывает ваш собственный кошелёк: MetaMask, Rabby или любой EVM-кошелёк, которым вы уже пользуетесь.",
      lv: "Плечо", h3: "10x, 20x, <b>до 40x.</b>", l3: "Плечо на BTC, ETH, SOL и другие рынки, с кросс- или изолированной маржой. Торгуйте с телефона, планшета или компьютера 24/7. Пополните USDC через Arbitrum примерно за минуту.",
      cta: "Торговать фьючерсами", no: "Не сейчас", aria: "Бессрочные фьючерсы уже работают на Sectora DEX", cl: "Закрыть", sl: "Слайд", alt: "Интерфейс фьючерсов Sectora DEX" },
    de: { live: "Jetzt live", h1: "Perpetuals sind <b>live.</b>", l1: "Live-Orderbücher, fortschrittliche Charts, Limit- und Market-Orders, Cross- oder Isolated-Margin. Jede Order wird von Ihrer eigenen Wallet signiert.",
      nc: "Non-Custodial", evm: "Jede EVM-Wallet", dev: "Jedes Gerät", m24: "Märkte rund um die Uhr", sig: "Von Ihnen signiert", nx: "Weiter · ", bk: ["Zurück zum ", "Anfang ↺"],
      h2: "Ihre Schlüssel. <b>Ihre Gelder.</b>", l2: "Sectora verwahrt nie Ihre Gelder. Jede Order wird von Ihrer eigenen Wallet signiert: MetaMask, Rabby oder jede EVM-Wallet, die Sie bereits nutzen.",
      lv: "Hebel", h3: "10x, 20x, <b>bis zu 40x.</b>", l3: "Hebel auf BTC, ETH, SOL und mehr, mit Cross- oder Isolated-Margin. Handeln Sie vom Handy, Tablet oder Computer, rund um die Uhr. USDC über Arbitrum in etwa einer Minute einzahlen.",
      cta: "Perpetuals handeln", no: "Nicht jetzt", aria: "Perpetuals sind live auf Sectora DEX", cl: "Schließen", sl: "Folie", alt: "Perpetuals-Oberfläche von Sectora DEX" },
    ja: { live: "稼働中", h1: "無期限先物が <b>稼働中。</b>", l1: "リアルタイムの板、高度なチャート、指値・成行注文、クロスまたは分離マージン。すべての注文をあなた自身のウォレットが署名します。",
      nc: "ノンカストディアル", evm: "あらゆる EVM ウォレット", dev: "あらゆるデバイス", m24: "24時間365日の市場", sig: "あなたが署名", nx: "次へ · ", bk: ["", "最初に戻る ↺"],
      h2: "あなたの鍵。<b>あなたの資金。</b>", l2: "Sectora があなたの資金を預かることはありません。すべての注文はあなた自身のウォレットが署名します：MetaMask、Rabby、またはお使いの EVM ウォレット。",
      lv: "レバレッジ", h3: "10倍、20倍、<b>最大40倍。</b>", l3: "BTC、ETH、SOL などでレバレッジ取引、クロスまたは分離マージンに対応。スマートフォン、タブレット、パソコンから24時間取引できます。Arbitrum から約1分で USDC を入金。",
      cta: "無期限先物を取引する", no: "あとで", aria: "Sectora DEX で無期限先物が稼働中", cl: "閉じる", sl: "スライド", alt: "Sectora DEX の無期限先物インターフェース" },
    ko: { live: "지금 운영 중", h1: "무기한 선물 <b>운영 중.</b>", l1: "실시간 호가창, 고급 차트, 지정가·시장가 주문, 교차 또는 격리 마진. 모든 주문은 여러분의 지갑이 직접 서명합니다.",
      nc: "비수탁형", evm: "모든 EVM 지갑", dev: "모든 기기", m24: "24시간 시장", sig: "직접 서명", nx: "다음 · ", bk: ["", "처음으로 ↺"],
      h2: "여러분의 키. <b>여러분의 자금.</b>", l2: "Sectora는 여러분의 자금을 절대 보관하지 않습니다. 모든 주문은 여러분의 지갑이 서명합니다: MetaMask, Rabby 또는 이미 쓰고 있는 EVM 지갑.",
      lv: "레버리지", h3: "10배, 20배, <b>최대 40배.</b>", l3: "BTC, ETH, SOL 등에서 교차 또는 격리 마진으로 레버리지 거래. 휴대폰, 태블릿, 컴퓨터에서 24시간 거래하세요. Arbitrum에서 약 1분 만에 USDC를 입금하세요.",
      cta: "무기한 선물 거래 시작", no: "나중에", aria: "Sectora DEX에서 무기한 선물 운영 중", cl: "닫기", sl: "슬라이드", alt: "Sectora DEX 무기한 선물 인터페이스" },
    it: { live: "Ora live", h1: "I perpetui sono <b>live.</b>", l1: "Order book in tempo reale, grafici avanzati, ordini limite e a mercato, margine cross o isolato. Ogni ordine è firmato dal tuo wallet.",
      nc: "Non custodial", evm: "Qualsiasi wallet EVM", dev: "Qualsiasi dispositivo", m24: "Mercati 24/7", sig: "Firmato da te", nx: "Avanti · ", bk: ["Torna all’", "inizio ↺"],
      h2: "Le tue chiavi. <b>I tuoi fondi.</b>", l2: "Sectora non detiene mai i tuoi fondi. Ogni ordine è firmato dal tuo wallet: MetaMask, Rabby o qualsiasi wallet EVM che usi già.",
      lv: "Leva", h3: "10x, 20x, <b>fino a 40x.</b>", l3: "Leva su BTC, ETH, SOL e altri, con margine cross o isolato. Fai trading da telefono, tablet o computer, 24/7. Deposita USDC da Arbitrum in circa un minuto.",
      cta: "Inizia a fare trading", no: "Non ora", aria: "I perpetui sono live su Sectora DEX", cl: "Chiudi", sl: "Slide", alt: "Interfaccia dei perpetui di Sectora DEX" },
    tr: { live: "Şimdi canlı", h1: "Vadeli sürekli işlemler <b>canlı.</b>", l1: "Canlı emir defterleri, gelişmiş grafikler, limit ve piyasa emirleri, çapraz veya izole teminat. Her emri kendi cüzdanınız imzalar.",
      nc: "Saklamasız", evm: "Her EVM cüzdanı", dev: "Her cihaz", m24: "7/24 piyasalar", sig: "Sizin imzanızla", nx: "Sonraki · ", bk: ["", "Başa dön ↺"],
      h2: "Anahtarlar sizde. <b>Fonlar sizde.</b>", l2: "Sectora fonlarınızı asla tutmaz. Her emri kendi cüzdanınız imzalar: MetaMask, Rabby veya zaten kullandığınız herhangi bir EVM cüzdanı.",
      lv: "Kaldıraç", h3: "10x, 20x, <b>40x'e kadar.</b>", l3: "BTC, ETH, SOL ve daha fazlasında çapraz veya izole teminatla kaldıraç. Telefon, tablet veya bilgisayardan 7/24 işlem yapın. Arbitrum'dan yaklaşık bir dakikada USDC yatırın.",
      cta: "Vadeli işleme başla", no: "Şimdi değil", aria: "Sectora DEX'te vadeli sürekli işlemler canlı", cl: "Kapat", sl: "Slayt", alt: "Sectora DEX vadeli işlem arayüzü" },
    vi: { live: "Đang hoạt động", h1: "Hợp đồng vĩnh cửu <b>đã hoạt động.</b>", l1: "Sổ lệnh trực tiếp, biểu đồ nâng cao, lệnh giới hạn và lệnh thị trường, ký quỹ chéo hoặc riêng lẻ. Mọi lệnh đều do chính ví của bạn ký.",
      nc: "Không lưu ký", evm: "Mọi ví EVM", dev: "Mọi thiết bị", m24: "Thị trường 24/7", sig: "Do bạn ký", nx: "Tiếp · ", bk: ["Về ", "đầu ↺"],
      h2: "Khóa của bạn. <b>Tiền của bạn.</b>", l2: "Sectora không bao giờ giữ tiền của bạn. Mọi lệnh đều do chính ví của bạn ký: MetaMask, Rabby hoặc bất kỳ ví EVM nào bạn đang dùng.",
      lv: "Đòn bẩy", h3: "10x, 20x, <b>đến 40x.</b>", l3: "Đòn bẩy trên BTC, ETH, SOL và nhiều thị trường khác, ký quỹ chéo hoặc riêng lẻ. Giao dịch từ điện thoại, máy tính bảng hoặc máy tính, 24/7. Nạp USDC từ Arbitrum trong khoảng một phút.",
      cta: "Bắt đầu giao dịch", no: "Để sau", aria: "Hợp đồng vĩnh cửu đã hoạt động trên Sectora DEX", cl: "Đóng", sl: "Trang", alt: "Giao diện hợp đồng vĩnh cửu của Sectora DEX" }
  };
  function chip(t, lv) { return '<span' + (lv ? ' class="lv"' : "") + "><i></i>" + t + "</span>"; }
  var P = POP.en, S = [];
  function build() {
    var l = (de.getAttribute("lang") || "en").slice(0, 2); P = POP[l] || POP.en;
    S = [
      { img: "ui", next: '<span class="nl">' + P.nx + "</span>" + P.nc + " →",
        html: '<span class="live"><i></i>' + P.live + "</span><h2>" + P.h1 + '</h2><p class="lead">' + P.l1 + '</p><div class="chips">' + chip(P.nc) + chip(P.evm) + chip("10x · 20x · 40x", 1) + chip(P.dev) + chip(P.m24) + "</div>" },
      { img: "form", next: '<span class="nl">' + P.nx + "</span>10x · 20x · 40x →",
        html: '<span class="live b"><i></i>' + P.nc + "</span><h2>" + P.h2 + '</h2><p class="lead">' + P.l2 + '</p><div class="chips">' + chip(P.nc) + chip(P.evm) + chip(P.sig) + "</div>" },
      { img: "chart", next: '<span class="nl">' + P.bk[0] + "</span>" + P.bk[1],
        html: '<span class="live b"><i></i>' + P.lv + "</span><h2>" + P.h3 + '</h2><p class="lead">' + P.l3 + '</p><div class="chips">' + chip("10x · 20x · 40x", 1) + chip(P.dev) + chip(P.m24) + "</div>" }
    ];
  }

  function show() {
    if (d.getElementById("sxPop")) return;
    var perps = d.getElementById("dexPerps"); if (perps && !perps.hidden && !de.classList.contains("sxh-on")) return; // ya esta en Perps
    d.head.appendChild(css);
    build();
    var mob = innerWidth < 640;
    var IM = { ui: mob ? "dex-media/perps-ui-mobile.jpg" : "dex-media/perps-ui-desktop.jpg", form: "dex-media/perps-ui-form.jpg", chart: "dex-media/perps-ui-chart.jpg" };
    var root = d.createElement("div"); root.id = "sxPop"; root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", P.aria); if (de.getAttribute("dir") === "rtl") root.setAttribute("dir", "rtl");
    root.innerHTML = '<div class="pc"><button class="x" type="button" aria-label="' + P.cl + '">×</button>' +
      '<div class="im">' + S.map(function (s, i) { return '<img src="' + IM[s.img] + '" alt="' + P.alt + '" decoding="async" class="' + (i ? "" : "on") + (mob && s.img === "ui" ? " m" : mob && s.img === "form" ? " f" : "") + '">'; }).join("") + '<span class="pg">01 / 03</span></div>' +
      '<div class="tx"><div class="sls">' + S.map(function (s, i) { return '<div class="sl' + (i ? "" : " on") + '"' + (i ? ' aria-hidden="true"' : "") + ">" + s.html + "</div>"; }).join("") + "</div>" +
      '<div class="ft"><div class="dots">' + S.map(function (s, i) { return '<button type="button" aria-label="' + P.sl + ' ' + (i + 1) + '"' + (i ? "" : ' class="on"') + "></button>"; }).join("") + '</div><button class="nx" type="button">' + S[0].next + "</button></div>" +
      '<div class="row"><button class="b1" type="button">' + P.cta + ' <span aria-hidden="true">→</span></button><button class="b2" type="button">' + P.no + '</button></div></div></div>';
    d.body.appendChild(root);
    // cada imagen aparece cuando termina de cargar; mientras tanto se ve la rejilla azul de fondo
    root.querySelectorAll(".im img").forEach(function (im) { function ok() { im.classList.add("ld"); } if (im.complete && im.naturalWidth) ok(); else { im.addEventListener("load", ok); im.addEventListener("error", function () { im.style.display = "none"; }); } });
    var imgs = root.querySelectorAll(".im img"), sls = root.querySelectorAll(".sl"), dots = root.querySelectorAll(".dots button"), pg = root.querySelector(".pg"), nx = root.querySelector(".nx");
    var cur = 0, last = Date.now(), hold = false, timer = 0;
    function go(i) {
      cur = (i + S.length) % S.length; last = Date.now();
      for (var k = 0; k < S.length; k++) { imgs[k].classList.toggle("on", k === cur); sls[k].classList.toggle("on", k === cur); dots[k].classList.toggle("on", k === cur); }
      for (k = 0; k < S.length; k++) { if (k === cur) sls[k].removeAttribute("aria-hidden"); else sls[k].setAttribute("aria-hidden", "true"); }
      pg.textContent = "0" + (cur + 1) + " / 0" + S.length; nx.innerHTML = S[cur].next;
    }
    function close(open) {
      try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
      clearInterval(timer); removeEventListener("keydown", key, true);
      root.classList.remove("on"); setTimeout(function () { if (root.parentNode) root.parentNode.removeChild(root); }, still ? 0 : 360);
      if (open) {
        if (de.classList.contains("sxh-on")) { var b = d.querySelector('#sxHero [data-sxh="perps"]'); if (b) { b.click(); return; } }
        var t = d.querySelector('#dexTabs [data-tab="perps"]'); if (t) t.click();
      }
    }
    function key(e) {
      if (e.key === "Escape") { e.stopPropagation(); close(false); }
      else if (e.key === "ArrowRight") { go(cur + 1); hold = true; } else if (e.key === "ArrowLeft") { go(cur - 1); hold = true; }
    }
    root.querySelector(".x").addEventListener("click", function () { close(false); });
    root.querySelector(".b2").addEventListener("click", function () { close(false); });
    root.querySelector(".b1").addEventListener("click", function () { close(true); });
    root.addEventListener("click", function (e) { if (e.target === root) close(false); });
    nx.addEventListener("click", function () { go(cur + 1); hold = true; });
    dots.forEach(function (b, i) { b.addEventListener("click", function () { go(i); hold = true; }); });
    addEventListener("keydown", key, true);
    // deslizar con el dedo sobre la tarjeta
    var x0 = null, pc = root.querySelector(".pc");
    pc.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; hold = true; }, { passive: true });
    pc.addEventListener("touchend", function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1)); }, { passive: true });
    pc.addEventListener("mouseenter", function () { hold = true; });
    if (!still) timer = setInterval(function () { if (!hold && !d.hidden && Date.now() - last > 6000) go(cur + 1); }, 500);
    requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add("on"); }); });
    // el foco va a la tarjeta (sin marco visible), asi el teclado empieza dentro del aviso
    pc.setAttribute("tabindex", "-1"); setTimeout(function () { try { pc.focus({ preventScroll: true }); } catch (e) {} }, 400);
  }

  // despues de la intro de carga (si la hay) y con la pagina ya cargada
  var ready = false;
  (function () {
    var mob = innerWidth < 640, list = [mob ? "dex-media/perps-ui-mobile.jpg" : "dex-media/perps-ui-desktop.jpg", "dex-media/perps-ui-form.jpg", "dex-media/perps-ui-chart.jpg"], first = new Image();
    first.onload = first.onerror = function () { ready = true; }; first.src = list[0];
    setTimeout(function () { ready = true; }, 3000);
    for (var i = 1; i < list.length; i++) (new Image()).src = list[i];
  })();
  function wait() {
    if (d.getElementById("sxIn") || !ready) { setTimeout(wait, 200); return; }
    setTimeout(show, 600);
  }
  if (d.readyState === "complete") wait(); else addEventListener("load", wait);
})();
