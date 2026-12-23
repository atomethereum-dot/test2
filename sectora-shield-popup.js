/* Sectora — aviso del lanzamiento de Sectora DEX en Mainnet (reemplaza al aviso de la campana de marketing 2027 en este
 * mismo archivo, para que las paginas que ya lo cargan no cambien; el aviso anterior queda guardado en
 * sectora-campaign-popup-2027.js por si se quiere volver a el).
 * Se usa en la principal, /staking, /dashboard, SectoraScan, /airdrop y /myairdrop. Mismo tamano que el aviso anterior:
 * una columna de 372 px en el movil y 820 px en dos columnas en el ordenador.
 * La portada es el primer fotograma del video del lanzamiento: el fondo (grafito con velas) es una imagen en alta resolucion
 * y los textos son HTML, para que se vean nitidos en cualquier pantalla.
 * Es un archivo aparte: no toca nada de la pagina, de los contratos, del staking ni del airdrop.
 * Sale una vez por visita, 1,5 s despues de la intro de la pagina; en /staking espera a que se cierre el aviso de Sectora Labs.
 * Se cierra con "Ahora no", la x, el fondo o Escape. Sigue el idioma de la pagina (14 idiomas).
 * ?dexpopup=1 lo muestra siempre (para probar). */
(function () {
  "use strict";
  var KEY = "sectora.dexLaunchPopup1";
  var FORCE = /[?&](dexpopup|campaignpopup)=1/.test(location.search);
  try { if (sessionStorage.getItem(KEY) === "1" && !FORCE) return; } catch (e) {}

  var IMG = "/images/dex-launch-popup-m.jpg?v=1";        /* movil: fondo 2:1 (1200 x 600) */
  var IMG_WIDE = "/images/dex-launch-popup-wide.jpg?v=1"; /* ordenador: fondo 16:5 (2460 x 768) */
  var BURN_AT = Date.UTC(2027, 3, 15, 0, 0, 0);          /* 15 de abril de 2027: 80 % de las comisiones a recompra y quema */
  var URL_DEX = "/dex";
  var URL_DOC = "/dex-document";

  var TX = {
    en: { eb: "Live now", t: "Sectora DEX is <b>live on Mainnet</b>.", p: "Trade perpetuals on <b>170+ markets</b> with up to <b>40x</b> leverage, and buy <b>$SECT</b> on spot. Every order is signed by your own wallet.",
      s1: "Markets", s2: "Max leverage", s3: "Min. deposit", bt: "Buyback & burn", bp: "From {d}, 80% of DEX fees buy back and burn $SECT.",
      c1: "Perpetuals", c1p: "170+ markets, live order books and pro orders.", c2: "$SECT spot", live: "Live", c2p: "Buy $SECT directly on the DEX.",
      k1: "Non-custodial", k1s: "Your keys, your funds", k2: "Any EVM wallet", k2s: "MetaMask, Trust, Binance…", k3: "Any device", k3s: "Phone or computer", k4: "14 languages", k4s: "Trade in your language",
      go: "Open Sectora DEX", later: "Not now", doc: "Read the DEX document", close: "Close" },
    es: { eb: "En vivo", t: "Sectora DEX ya está <b>en Mainnet</b>.", p: "Opera perpetuos en <b>más de 170 mercados</b> con hasta <b>40x</b> de apalancamiento y compra <b>$SECT</b> en spot. Cada orden la firma tu propia wallet.",
      s1: "Mercados", s2: "Apalancamiento máx.", s3: "Depósito mín.", bt: "Recompra y quema", bp: "Desde el {d}, el 80 % de las comisiones del DEX recompra y quema $SECT.",
      c1: "Perpetuos", c1p: "Más de 170 mercados, libro de órdenes en vivo y órdenes pro.", c2: "$SECT spot", live: "En vivo", c2p: "Compra $SECT directamente en el DEX.",
      k1: "Sin custodia", k1s: "Tus claves, tus fondos", k2: "Cualquier wallet EVM", k2s: "MetaMask, Trust, Binance…", k3: "Cualquier dispositivo", k3s: "Teléfono o computadora", k4: "14 idiomas", k4s: "Opera en tu idioma",
      go: "Abrir Sectora DEX", later: "Ahora no", doc: "Leer el documento del DEX", close: "Cerrar" },
    pt: { eb: "Ao vivo", t: "A Sectora DEX está <b>ao vivo na Mainnet</b>.", p: "Negocie perpétuos em <b>mais de 170 mercados</b> com até <b>40x</b> de alavancagem e compre <b>$SECT</b> no spot. Cada ordem é assinada pela sua própria carteira.",
      s1: "Mercados", s2: "Alavancagem máx.", s3: "Depósito mín.", bt: "Recompra e queima", bp: "A partir de {d}, 80% das taxas da DEX recompram e queimam $SECT.",
      c1: "Perpétuos", c1p: "Mais de 170 mercados, livro de ordens ao vivo e ordens pro.", c2: "$SECT spot", live: "Ao vivo", c2p: "Compre $SECT direto na DEX.",
      k1: "Sem custódia", k1s: "Suas chaves, seus fundos", k2: "Qualquer carteira EVM", k2s: "MetaMask, Trust, Binance…", k3: "Qualquer dispositivo", k3s: "Celular ou computador", k4: "14 idiomas", k4s: "Negocie no seu idioma",
      go: "Abrir a Sectora DEX", later: "Agora não", doc: "Ler o documento da DEX", close: "Fechar" },
    fr: { eb: "En direct", t: "Sectora DEX est <b>en ligne sur le Mainnet</b>.", p: "Tradez des perpétuels sur <b>plus de 170 marchés</b> avec un levier jusqu’à <b>40x</b>, et achetez du <b>$SECT</b> au comptant. Chaque ordre est signé par votre propre wallet.",
      s1: "Marchés", s2: "Levier max.", s3: "Dépôt min.", bt: "Rachat et burn", bp: "À partir du {d}, 80 % des frais du DEX rachètent et brûlent du $SECT.",
      c1: "Perpétuels", c1p: "Plus de 170 marchés, carnets d’ordres en direct et ordres pro.", c2: "$SECT spot", live: "En direct", c2p: "Achetez du $SECT directement sur le DEX.",
      k1: "Non custodial", k1s: "Vos clés, vos fonds", k2: "Tout wallet EVM", k2s: "MetaMask, Trust, Binance…", k3: "Tout appareil", k3s: "Téléphone ou ordinateur", k4: "14 langues", k4s: "Tradez dans votre langue",
      go: "Ouvrir Sectora DEX", later: "Plus tard", doc: "Lire le document du DEX", close: "Fermer" },
    de: { eb: "Jetzt live", t: "Sectora DEX ist <b>live im Mainnet</b>.", p: "Handle Perpetuals auf <b>über 170 Märkten</b> mit bis zu <b>40x</b> Hebel und kaufe <b>$SECT</b> im Spot. Jede Order signiert deine eigene Wallet.",
      s1: "Märkte", s2: "Max. Hebel", s3: "Min. Einzahlung", bt: "Rückkauf & Burn", bp: "Ab dem {d} kaufen 80 % der DEX-Gebühren $SECT zurück und verbrennen es.",
      c1: "Perpetuals", c1p: "Über 170 Märkte, Live-Orderbücher und Pro-Orders.", c2: "$SECT Spot", live: "Live", c2p: "Kaufe $SECT direkt auf dem DEX.",
      k1: "Non-custodial", k1s: "Deine Schlüssel, deine Mittel", k2: "Jede EVM-Wallet", k2s: "MetaMask, Trust, Binance…", k3: "Jedes Gerät", k3s: "Handy oder Computer", k4: "14 Sprachen", k4s: "Handle in deiner Sprache",
      go: "Sectora DEX öffnen", later: "Später", doc: "DEX-Dokument lesen", close: "Schließen" },
    it: { eb: "Live ora", t: "Sectora DEX è <b>live sul Mainnet</b>.", p: "Fai trading di perpetual su <b>oltre 170 mercati</b> con leva fino a <b>40x</b> e compra <b>$SECT</b> in spot. Ogni ordine è firmato dal tuo wallet.",
      s1: "Mercati", s2: "Leva max", s3: "Deposito min.", bt: "Riacquisto e burn", bp: "Dal {d}, l’80% delle commissioni del DEX riacquista e brucia $SECT.",
      c1: "Perpetual", c1p: "Oltre 170 mercati, order book in tempo reale e ordini pro.", c2: "$SECT spot", live: "Live", c2p: "Compra $SECT direttamente sul DEX.",
      k1: "Non custodial", k1s: "Le tue chiavi, i tuoi fondi", k2: "Qualsiasi wallet EVM", k2s: "MetaMask, Trust, Binance…", k3: "Qualsiasi dispositivo", k3s: "Telefono o computer", k4: "14 lingue", k4s: "Fai trading nella tua lingua",
      go: "Apri Sectora DEX", later: "Non ora", doc: "Leggi il documento del DEX", close: "Chiudi" },
    ru: { eb: "Уже работает", t: "Sectora DEX <b>запущен в Mainnet</b>.", p: "Торгуйте бессрочными фьючерсами на <b>170+ рынках</b> с плечом до <b>40x</b> и покупайте <b>$SECT</b> на споте. Каждую заявку подписывает ваш собственный кошелёк.",
      s1: "Рынков", s2: "Макс. плечо", s3: "Мин. депозит", bt: "Выкуп и сжигание", bp: "С {d} 80% комиссий DEX идут на выкуп и сжигание $SECT.",
      c1: "Фьючерсы", c1p: "170+ рынков, стаканы в реальном времени и профессиональные заявки.", c2: "$SECT спот", live: "Live", c2p: "Покупайте $SECT прямо на DEX.",
      k1: "Без хранения", k1s: "Ваши ключи — ваши средства", k2: "Любой EVM-кошелёк", k2s: "MetaMask, Trust, Binance…", k3: "Любое устройство", k3s: "Телефон или компьютер", k4: "14 языков", k4s: "Торгуйте на своём языке",
      go: "Открыть Sectora DEX", later: "Не сейчас", doc: "Документ DEX", close: "Закрыть" },
    zh: { eb: "已上线", t: "Sectora DEX <b>已在主网上线</b>。", p: "在 <b>170+ 个市场</b>交易永续合约，最高 <b>40 倍</b>杠杆，并可现货购买 <b>$SECT</b>。每笔订单都由你自己的钱包签名。",
      s1: "市场", s2: "最高杠杆", s3: "最低充值", bt: "回购与销毁", bp: "自 {d} 起，DEX 80% 的手续费将用于回购并销毁 $SECT。",
      c1: "永续合约", c1p: "170+ 个市场、实时订单簿和专业订单。", c2: "$SECT 现货", live: "上线", c2p: "直接在 DEX 上购买 $SECT。",
      k1: "非托管", k1s: "私钥和资金由你掌控", k2: "任意 EVM 钱包", k2s: "MetaMask、Trust、Binance…", k3: "任意设备", k3s: "手机或电脑", k4: "14 种语言", k4s: "用你的语言交易",
      go: "打开 Sectora DEX", later: "以后再说", doc: "阅读 DEX 文档", close: "关闭" },
    ja: { eb: "稼働中", t: "Sectora DEX が<b>メインネットで稼働</b>しました。", p: "<b>170以上の市場</b>で最大<b>40倍</b>のレバレッジで無期限先物を取引し、<b>$SECT</b>を現物で購入できます。すべての注文はあなた自身のウォレットで署名されます。",
      s1: "市場", s2: "最大レバレッジ", s3: "最低入金", bt: "買い戻しとバーン", bp: "{d}から、DEX手数料の80%で$SECTを買い戻してバーンします。",
      c1: "無期限先物", c1p: "170以上の市場、リアルタイムの板とプロ向け注文。", c2: "$SECT 現物", live: "稼働中", c2p: "DEXで直接$SECTを購入。",
      k1: "ノンカストディアル", k1s: "鍵も資金もあなたのもの", k2: "あらゆるEVMウォレット", k2s: "MetaMask、Trust、Binance…", k3: "あらゆるデバイス", k3s: "スマホでもPCでも", k4: "14言語", k4s: "あなたの言語で取引",
      go: "Sectora DEXを開く", later: "あとで", doc: "DEXのドキュメントを読む", close: "閉じる" },
    ko: { eb: "지금 운영 중", t: "Sectora DEX가 <b>메인넷에 출시</b>되었습니다.", p: "<b>170개 이상의 시장</b>에서 최대 <b>40배</b> 레버리지로 무기한 선물을 거래하고 <b>$SECT</b>를 현물로 구매하세요. 모든 주문은 본인의 지갑으로 서명됩니다.",
      s1: "시장", s2: "최대 레버리지", s3: "최소 입금", bt: "바이백 및 소각", bp: "{d}부터 DEX 수수료의 80%로 $SECT를 바이백하고 소각합니다.",
      c1: "무기한 선물", c1p: "170개 이상의 시장, 실시간 호가창과 프로 주문.", c2: "$SECT 현물", live: "운영 중", c2p: "DEX에서 바로 $SECT를 구매하세요.",
      k1: "비수탁형", k1s: "키도 자금도 내 것", k2: "모든 EVM 지갑", k2s: "MetaMask, Trust, Binance…", k3: "모든 기기", k3s: "휴대폰 또는 컴퓨터", k4: "14개 언어", k4s: "내 언어로 거래",
      go: "Sectora DEX 열기", later: "나중에", doc: "DEX 문서 읽기", close: "닫기" },
    ar: { eb: "مباشر الآن", t: "Sectora DEX <b>يعمل الآن على الشبكة الرئيسية</b>.", p: "تداول العقود الدائمة في <b>أكثر من 170 سوقًا</b> برافعة تصل إلى <b>40x</b>، واشترِ <b>$SECT</b> في السوق الفوري. كل أمر توقّعه محفظتك بنفسك.",
      s1: "سوقًا", s2: "أقصى رافعة", s3: "أدنى إيداع", bt: "إعادة الشراء والحرق", bp: "ابتداءً من {d}، تُستخدم 80% من رسوم DEX لإعادة شراء $SECT وحرقه.",
      c1: "العقود الدائمة", c1p: "أكثر من 170 سوقًا ودفاتر أوامر مباشرة وأوامر احترافية.", c2: "$SECT فوري", live: "مباشر", c2p: "اشترِ $SECT مباشرة على DEX.",
      k1: "غير احتجازي", k1s: "مفاتيحك وأموالك لك", k2: "أي محفظة EVM", k2s: "MetaMask وTrust وBinance…", k3: "أي جهاز", k3s: "هاتف أو كمبيوتر", k4: "14 لغة", k4s: "تداول بلغتك",
      go: "افتح Sectora DEX", later: "ليس الآن", doc: "اقرأ وثيقة DEX", close: "إغلاق" },
    hi: { eb: "अभी लाइव", t: "Sectora DEX <b>मेननेट पर लाइव</b> है।", p: "<b>170+ बाज़ारों</b> में <b>40x</b> तक लीवरेज के साथ परपेचुअल ट्रेड करें और स्पॉट में <b>$SECT</b> खरीदें। हर ऑर्डर आपका अपना वॉलेट साइन करता है।",
      s1: "बाज़ार", s2: "अधिकतम लीवरेज", s3: "न्यूनतम जमा", bt: "बायबैक और बर्न", bp: "{d} से DEX की 80% फीस से $SECT का बायबैक और बर्न होगा।",
      c1: "परपेचुअल", c1p: "170+ बाज़ार, लाइव ऑर्डर बुक और प्रो ऑर्डर।", c2: "$SECT स्पॉट", live: "लाइव", c2p: "DEX पर सीधे $SECT खरीदें।",
      k1: "नॉन-कस्टोडियल", k1s: "आपकी कुंजियाँ, आपके फंड", k2: "कोई भी EVM वॉलेट", k2s: "MetaMask, Trust, Binance…", k3: "कोई भी डिवाइस", k3s: "फ़ोन या कंप्यूटर", k4: "14 भाषाएँ", k4s: "अपनी भाषा में ट्रेड करें",
      go: "Sectora DEX खोलें", later: "अभी नहीं", doc: "DEX दस्तावेज़ पढ़ें", close: "बंद करें" },
    tr: { eb: "Şimdi canlı", t: "Sectora DEX <b>Mainnet’te canlı</b>.", p: "<b>170+ piyasada</b> <b>40x</b>’e kadar kaldıraçla vadeli işlem yapın ve spotta <b>$SECT</b> alın. Her emri kendi cüzdanınız imzalar.",
      s1: "Piyasa", s2: "Maks. kaldıraç", s3: "Min. yatırma", bt: "Geri alım ve yakım", bp: "{d} itibarıyla DEX ücretlerinin %80’i ile $SECT geri alınıp yakılacak.",
      c1: "Vadeli işlemler", c1p: "170+ piyasa, canlı emir defteri ve profesyonel emirler.", c2: "$SECT spot", live: "Canlı", c2p: "$SECT’i doğrudan DEX’te alın.",
      k1: "Gözetimsiz", k1s: "Anahtarlar da fonlar da sizin", k2: "Her EVM cüzdanı", k2s: "MetaMask, Trust, Binance…", k3: "Her cihaz", k3s: "Telefon veya bilgisayar", k4: "14 dil", k4s: "Kendi dilinizde işlem yapın",
      go: "Sectora DEX’i aç", later: "Şimdi değil", doc: "DEX belgesini oku", close: "Kapat" },
    vi: { eb: "Đang hoạt động", t: "Sectora DEX <b>đã chạy trên Mainnet</b>.", p: "Giao dịch hợp đồng vĩnh cửu trên <b>hơn 170 thị trường</b> với đòn bẩy tới <b>40x</b>, và mua <b>$SECT</b> giao ngay. Mọi lệnh đều do chính ví của bạn ký.",
      s1: "Thị trường", s2: "Đòn bẩy tối đa", s3: "Nạp tối thiểu", bt: "Mua lại và đốt", bp: "Từ {d}, 80% phí của DEX dùng để mua lại và đốt $SECT.",
      c1: "Hợp đồng vĩnh cửu", c1p: "Hơn 170 thị trường, sổ lệnh trực tiếp và lệnh chuyên nghiệp.", c2: "$SECT giao ngay", live: "Trực tiếp", c2p: "Mua $SECT ngay trên DEX.",
      k1: "Phi lưu ký", k1s: "Khóa và tiền là của bạn", k2: "Mọi ví EVM", k2s: "MetaMask, Trust, Binance…", k3: "Mọi thiết bị", k3s: "Điện thoại hoặc máy tính", k4: "14 ngôn ngữ", k4s: "Giao dịch bằng ngôn ngữ của bạn",
      go: "Mở Sectora DEX", later: "Để sau", doc: "Đọc tài liệu DEX", close: "Đóng" }
  };

  var SANS = "'SxDexSans','IBM Plex Sans',system-ui,-apple-system,'Segoe UI',sans-serif", MONO = "'SxDexMono','IBM Plex Mono',ui-monospace,monospace";
  var GREEN = "#19d38f";
  var CSS =
    "@font-face{font-family:SxDexSans;src:url(/fonts/IBMPlexSans.woff2) format('woff2');font-weight:100 700;font-display:swap}" +
    "@font-face{font-family:SxDexMono;src:url(/fonts/IBMPlexMono-500.woff2) format('woff2');font-weight:500 600;font-display:swap}" +
    ".dlp-bd{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.6);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);opacity:0;transition:opacity .3s ease}" +
    ".dlp-bd.on{opacity:1}" +
    ".dlp{position:relative;width:min(372px,100%);max-height:calc(100dvh - 32px);overflow:auto;overscroll-behavior:contain;scrollbar-width:none;box-sizing:border-box;background:#000;color:#fff;border-radius:16px;box-shadow:0 0 0 1px rgba(255,255,255,.08),0 24px 64px rgba(0,0,0,.7);font-family:" + SANS + ";font-weight:400;text-align:start;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;transform:translateY(8px);transition:transform .3s ease}" +
    ".dlp::-webkit-scrollbar{display:none}.dlp:focus{outline:none}.dlp-bd.on .dlp{transform:none}.dlp *{box-sizing:border-box}" +
    ".dlp p,.dlp h2{margin:0;padding:0;border:0;text-transform:none}.dlp .dlp-hl,.dlp .dlp-eb{text-transform:uppercase}" +
    /* portada: el primer fotograma del video (fondo en imagen, textos en HTML) */
    ".dlp-hero{position:relative;overflow:hidden;aspect-ratio:2/1;display:flex;align-items:center;justify-content:center;text-align:center;background:#0a0b0d url(" + IMG + ") center/cover no-repeat;border-radius:16px 16px 0 0;container-type:inline-size;" +
      "-webkit-mask-image:linear-gradient(#000 90%,transparent);mask-image:linear-gradient(#000 90%,transparent)}" +
    ".dlp-gr{position:absolute;inset:0;opacity:.06;pointer-events:none;background-size:96px 96px}" +
    ".dlp-cm{position:absolute;width:12px;height:12px;width:2.6cqw;height:2.6cqw;opacity:.35;pointer-events:none}" +
    ".dlp-cm:before,.dlp-cm:after{content:'';position:absolute;background:#fff}.dlp-cm:before{left:50%;top:0;width:1px;height:100%;margin-left:-.5px}.dlp-cm:after{top:50%;left:0;height:1px;width:100%;margin-top:-.5px}" +
    ".dlp-cm.a{left:4%;top:7%}.dlp-cm.b{left:4%;bottom:7%}.dlp-cm.c{right:4%;bottom:7%}" +
    ".dlp-ht{position:relative;z-index:1;padding:0 4%;direction:ltr}" +
    ".dlp-hl{display:flex;align-items:center;justify-content:center;gap:2.2cqw;font-family:" + MONO + ";font-weight:500;font-size:7.5px;font-size:min(8.5px,2.35cqw);letter-spacing:.2em;text-transform:uppercase;color:#d9dde4;white-space:nowrap}" +
    ".dlp-hl:before{content:'';width:6.4cqw;height:1px;background:#0ecb81;flex:none}" +
    ".dlp-hh{margin-top:2.2cqw!important;font-size:34px;font-size:9.4cqw;font-weight:400;letter-spacing:-.03em;line-height:1.04;white-space:nowrap;color:#fff}" +
    ".dlp-hh b{font-weight:600;color:" + GREEN + "}.dlp-hh strong{display:block;font-weight:600;color:#fff}" +
    ".dlp-hs{margin-top:2.6cqw!important;font-size:10px;font-size:max(10px,2.6cqw);color:#e3e7ee;white-space:nowrap}" +
    ".dlp-x{position:absolute;top:10px;right:10px;z-index:3;width:26px;height:26px;border-radius:50%;border:0;padding:0;display:grid;place-items:center;background:rgba(0,0,0,.45);color:rgba(255,255,255,.75);cursor:pointer;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}" +
    ".dlp-x:hover{color:#fff;background:rgba(0,0,0,.65)}.dlp-x svg{width:10px;height:10px}[dir=rtl] .dlp-x{right:auto;left:10px}" +
    ".dlp-in{padding:8px 20px 16px;display:flex;flex-direction:column}" +
    ".dlp-l,.dlp-r{display:contents}" +
    /* en el movil: cifras, tarjetas y despues la recompra (como el diseno aprobado) */
    ".dlp-eb,.dlp h2,.dlp-p,.dlp-st{order:1}.dlp-cards{order:2}.dlp-burn,.dlp-pc{order:3}.dlp-f{order:4}" +
    ".dlp-eb{display:flex;align-items:center;gap:7px;font-family:" + MONO + ";font-weight:500;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.7)}" +
    ".dlp-eb i{width:7px;height:7px;border-radius:50%;background:" + GREEN + ";box-shadow:0 0 0 3px rgba(25,211,143,.18),0 0 10px rgba(25,211,143,.8);flex:none}" +
    ".dlp-eb em{font-style:normal;color:" + GREEN + "}" +
    ".dlp h2{margin-top:8px;font-family:inherit;font-size:20.5px;line-height:1.27;font-weight:400;letter-spacing:-.01em;color:#fff;overflow-wrap:anywhere}" +
    ".dlp h2 b{font-weight:600;color:" + GREEN + "}" +
    ".dlp-p{margin-top:7px!important;font-size:13.5px;line-height:1.5;color:rgba(255,255,255,.74)}.dlp-p b{color:#fff;font-weight:600}" +
    ".dlp-st{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:13px}" +
    ".dlp-st div{min-width:0;padding:9px 9px 8px;border:1px solid rgba(255,255,255,.1);border-radius:10px;background:rgba(255,255,255,.02)}" +
    ".dlp-st b{display:block;font-size:19px;font-weight:600;letter-spacing:-.02em;line-height:1.1;color:#fff;direction:ltr;text-align:start;white-space:nowrap}.dlp-st b em{font-style:normal;color:" + GREEN + "}.dlp-st b small{font-size:.6em;font-weight:600;color:" + GREEN + ";margin-inline-start:3px}" +
    ".dlp-st span{display:block;margin-top:4px;font-family:" + MONO + ";font-size:9px;font-weight:500;line-height:1.3;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.6);overflow-wrap:anywhere}" +
    ".dlp-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px}" +
    ".dlp-card{min-width:0;padding:10px 11px;border:1px solid rgba(255,255,255,.1);border-radius:12px;background:linear-gradient(180deg,rgba(255,255,255,.03),rgba(255,255,255,0))}" +
    ".dlp-ch{display:flex;align-items:center;justify-content:space-between;gap:6px}.dlp-ch b{font-size:13.5px;font-weight:600;color:#fff;min-width:0}" +
    ".dlp-card p{margin-top:4px!important;font-size:11.5px;line-height:1.45;color:rgba(255,255,255,.66)}" +
    ".dlp-tag{flex:none;font-family:" + MONO + ";font-size:9px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#02140c;background:#0ecb81;border-radius:4px;padding:3px 6px 2px;white-space:nowrap}" +
    ".dlp-tag.lv{background:rgba(25,211,143,.14);color:" + GREEN + ";box-shadow:inset 0 0 0 1px rgba(25,211,143,.45)}" +
    ".dlp-pc{display:none}" +
    /* recompra y quema: en azul Sectora */
    ".dlp-burn{display:flex;align-items:center;gap:10px;margin-top:10px;padding:9px 12px;border-radius:10px;border:1px solid rgba(21,105,255,.55);background:linear-gradient(90deg,rgba(21,105,255,.16),rgba(21,105,255,.06))}" +
    "[dir=rtl] .dlp-burn{background:linear-gradient(270deg,rgba(21,105,255,.16),rgba(21,105,255,.06))}" +
    ".dlp-burn svg{width:16px;height:16px;flex:none;color:#5b9bff}" +
    ".dlp-burn div{min-width:0;font-size:12px;line-height:1.4;color:rgba(255,255,255,.8)}.dlp-burn b{display:block;font-family:" + MONO + ";font-size:10px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#8fb8ff}" +
    ".dlp-f{margin-top:14px;border-top:1px solid rgba(255,255,255,.08)}" +
    ".dlp-cta{display:flex;gap:8px;margin-top:14px}" +
    ".dlp-cta a,.dlp-cta button{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:42px;padding:0 12px;border-radius:10px;font:inherit;font-size:14px;font-weight:600;line-height:1.2;text-align:center;text-decoration:none;cursor:pointer}" +
    ".dlp-go{flex:1.4 1 0;background:#0ecb81;color:#02140c;border:0}.dlp-go:hover{background:#19d38f;color:#02140c}.dlp-go svg{width:15px;height:15px;flex:none}[dir=rtl] .dlp-go svg{transform:scaleX(-1)}" +
    ".dlp-later{flex:1 1 0;background:transparent;color:rgba(255,255,255,.78);border:1px solid rgba(255,255,255,.16)}.dlp-later:hover{border-color:rgba(255,255,255,.45);color:#fff}" +
    ".dlp-gd{display:block;margin-top:10px;text-align:center;font-size:12px;color:rgba(255,255,255,.62);text-decoration:none}.dlp-gd:hover{color:" + GREEN + "}" +
    "[lang=zh] .dlp-eb,[lang=ja] .dlp-eb,[lang=ko] .dlp-eb,[lang=ar] .dlp-eb,[lang=hi] .dlp-eb,[lang=zh] .dlp-st span,[lang=ja] .dlp-st span,[lang=ko] .dlp-st span,[lang=ar] .dlp-st span,[lang=hi] .dlp-st span,[lang=zh] .dlp-burn b,[lang=ja] .dlp-burn b,[lang=ko] .dlp-burn b,[lang=ar] .dlp-burn b,[lang=hi] .dlp-burn b{letter-spacing:.03em}" +
    /* moviles pequenos y pantallas bajas */
    "@media (max-width:360px){.dlp-in{padding:8px 15px 13px}.dlp h2{font-size:18.5px}.dlp-p{font-size:12.5px}.dlp-st b{font-size:17px}.dlp-card p{font-size:11px}.dlp-cta{flex-wrap:wrap}.dlp-go,.dlp-later{flex:1 1 100%}.dlp-cta a,.dlp-cta button{white-space:nowrap}.dlp-st span{letter-spacing:.04em}}" +
    "@media (max-height:640px){.dlp-cards{display:none}}" +
    "@media (max-height:620px){.dlp-hero{aspect-ratio:5/2}.dlp-hs{display:none}}" +
    "@media (max-width:300px){.dlp-cta{flex-direction:column}.dlp-go,.dlp-later{flex:none;width:100%}}" +
    /* ordenador: 820 px en dos columnas con la portada ancha */
    "@media (min-width:900px) and (min-height:480px){" +
      ".dlp-bd{background:rgba(0,0,0,.8);-webkit-backdrop-filter:none;backdrop-filter:none}" +
      ".dlp-x{-webkit-backdrop-filter:none;backdrop-filter:none;top:14px;right:14px;width:34px;height:34px}.dlp-x svg{width:12px;height:12px}[dir=rtl] .dlp-x{right:auto;left:14px}" +
      ".dlp{width:min(820px,100%);border-radius:20px;box-shadow:0 0 0 1px rgba(255,255,255,.09),0 0 90px rgba(25,211,143,.10),0 40px 100px rgba(0,0,0,.75)}" +
      ".dlp-hero{aspect-ratio:16/5;background-image:url(" + IMG_WIDE + ");border-radius:20px 20px 0 0;-webkit-mask-image:none;mask-image:none}" +
      ".dlp-cm{width:1.4cqw;height:1.4cqw}.dlp-cm.a{left:3.2%;top:9%}.dlp-cm.b{left:3.2%;bottom:9%}.dlp-cm.c{right:3.2%;bottom:9%}" +
      ".dlp-hl{font-size:max(9px,1.08cqw);gap:1.1cqw}.dlp-hl:before{width:3.9cqw}" +
      ".dlp-hh{margin-top:1.45cqw!important;font-size:7.2cqw}.dlp-hs{margin-top:1.6cqw!important;font-size:max(11px,1.5cqw)}" +
      ".dlp-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:44px;align-items:start;padding:20px 40px 24px}" +
      ".dlp-l,.dlp-r{display:flex;flex-direction:column;min-width:0}" +
      ".dlp-eb{font-size:11px;letter-spacing:.18em;gap:9px}" +
      ".dlp h2{margin-top:12px;font-size:29px;line-height:1.2}" +
      ".dlp-p{margin-top:10px!important;font-size:15px;line-height:1.6;color:rgba(255,255,255,.7)}" +
      ".dlp-st{gap:8px;margin-top:18px}.dlp-st div{padding:13px 14px 12px}.dlp-st b{font-size:25px}.dlp-st span{font-size:10px;margin-top:5px}" +
      ".dlp-burn{margin-top:14px;padding:12px 16px;gap:12px}.dlp-burn svg{width:18px;height:18px}.dlp-burn div{font-size:13.5px}.dlp-burn b{font-size:11px}" +
      ".dlp-cards{display:grid;margin-top:0;gap:10px}.dlp-card{padding:14px 16px}.dlp-ch b{font-size:16px}.dlp-card p{font-size:13px;margin-top:6px!important}.dlp-tag{font-size:10px;padding:4px 7px 3px}" +
      ".dlp-pc{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:10px}" +
      ".dlp-pc div{display:flex;gap:9px;align-items:flex-start;padding:10px 12px;border:1px solid rgba(255,255,255,.1);border-radius:10px;min-width:0}" +
      ".dlp-pc svg{width:16px;height:16px;flex:none;color:#3d86ff;margin-top:1px}" +
      ".dlp-pt{display:block;min-width:0}.dlp-pc b{display:block;font-size:14px;font-weight:500;line-height:1.25;color:#fff}.dlp-pt span{display:block;margin-top:2px;font-size:12px;line-height:1.3;color:rgba(255,255,255,.6)}" +
      ".dlp-f{grid-column:1/-1;display:flex;align-items:center;gap:28px;margin-top:20px;padding-top:20px;border-top:1px solid rgba(255,255,255,.08)}" +
      ".dlp-cta{flex:0 1 440px;margin-top:0;gap:10px}.dlp-cta a,.dlp-cta button{min-height:46px;padding:0 22px;border-radius:11px;font-size:15px}" +
      ".dlp-gd{margin:0 0 0 auto;font-size:13px}[dir=rtl] .dlp-gd{margin:0 auto 0 0}" +
    "}" +
    "@media (prefers-reduced-motion:reduce){.dlp-bd,.dlp{transition:none}}";

  var XICO = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  var ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var FLAME = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14.5c2.8 0 4.7-1.9 4.7-4.6 0-2.6-1.9-4.3-3-5.9-.4 1.4-1.1 2.2-1.9 2.6C7.9 4.4 7.1 2.6 5.7 1.5c.1 2.3-2.4 4-2.4 7.2 0 3.3 2 5.8 4.7 5.8Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';
  var SHIELD = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5 2.8 3.5v4.1c0 3.2 2.2 5.9 5.2 6.9 3-1 5.2-3.7 5.2-6.9V3.5L8 1.5Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="m5.8 8 1.6 1.6 2.9-3.1" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var WALLET = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="4" width="12" height="9" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2 6.5h12M10.5 9.5h1.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
  var DEVICE = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="3" width="9" height="7" rx="1" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="11" y="5.5" width="3.6" height="7.5" rx=".8" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M4 13h4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
  var GLOBE = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M1.8 8h12.4M8 1.8c2 2 2 10.4 0 12.4M8 1.8c-2 2-2 10.4 0 12.4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';

  function lang() {
    var l = (window.SectoraStakeLang && window.SectoraStakeLang()) || document.documentElement.lang || "en";
    l = String(l).slice(0, 2).toLowerCase();
    return TX[l] ? l : "en";
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function rich(s) { return esc(s).replace(/&lt;b&gt;/g, "<b>").replace(/&lt;\/b&gt;/g, "</b>"); }
  function loc(L) { return L === "ar" ? "ar-u-nu-latn" : L === "hi" ? "hi-IN-u-nu-latn" : L; }
  function day(L) {
    try { return new Intl.DateTimeFormat(loc(L), { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(BURN_AT)); }
    catch (e) { return "15.04.2027"; }
  }
  /* grano del video, generado aqui (unos pocos KB, sin imagen aparte) */
  var GRAIN = "";
  function grain() {
    if (GRAIN) return GRAIN;
    try {
      var c = document.createElement("canvas"); c.width = c.height = 192; var g = c.getContext("2d"), d = g.createImageData(192, 192);
      for (var i = 0; i < d.data.length; i += 4) { var v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
      g.putImageData(d, 0, 0); GRAIN = c.toDataURL("image/png");
    } catch (e) { GRAIN = "none"; }
    return GRAIN;
  }

  var bd, box, lastFocus = null, closed = false, shownLang = "", mo = null;
  function text() {
    var L = lang(), T = TX[L];
    if (L === shownLang && box.firstChild) return;
    shownLang = L;
    box.setAttribute("lang", L); box.setAttribute("dir", L === "ar" ? "rtl" : "ltr");
    var g = grain();
    box.innerHTML =
      '<button type="button" class="dlp-x" aria-label="' + esc(T.close) + '">' + XICO + "</button>" +
      '<div class="dlp-hero" role="img" aria-label="DEX on Mainnet. 100% functional.">' +
        '<div class="dlp-gr"' + (g && g !== "none" ? ' style="background-image:url(' + g + ')"' : "") + "></div>" +
        '<i class="dlp-cm a"></i><i class="dlp-cm b"></i><i class="dlp-cm c"></i>' +
        '<div class="dlp-ht" aria-hidden="true"><p class="dlp-hl">Sectora Foundation IL · Dec 23, 2026</p>' +
          '<p class="dlp-hh">DEX on <b>Mainnet.</b><strong>100% functional.</strong></p>' +
          '<p class="dlp-hs">Live today, for all our users.</p></div>' +
      "</div>" +
      '<div class="dlp-in">' +
        '<div class="dlp-l">' +
          '<p class="dlp-eb"><i></i><span>' + esc(T.eb) + ' · <em dir="ltr">Sectora DEX</em></span></p>' +
          '<h2 id="dlpT">' + rich(T.t) + "</h2>" +
          '<p class="dlp-p">' + rich(T.p) + "</p>" +
          '<div class="dlp-st"><div><b>170<em>+</em></b><span>' + esc(T.s1) + "</span></div><div><b>40<em>x</em></b><span>" + esc(T.s2) + '</span></div><div><b>5<small>USDC</small></b><span>' + esc(T.s3) + "</span></div></div>" +
          '<div class="dlp-burn">' + FLAME + "<div><b>" + esc(T.bt) + "</b>" + esc(T.bp.replace("{d}", day(L))) + "</div></div>" +
        "</div>" +
        '<div class="dlp-r">' +
          '<div class="dlp-cards"><div class="dlp-card"><div class="dlp-ch"><b>' + esc(T.c1) + '</b><span class="dlp-tag">40x</span></div><p>' + esc(T.c1p) + "</p></div>" +
            '<div class="dlp-card"><div class="dlp-ch"><b>' + esc(T.c2) + '</b><span class="dlp-tag lv">' + esc(T.live) + "</span></div><p>" + esc(T.c2p) + "</p></div></div>" +
          '<div class="dlp-pc"><div>' + SHIELD + '<span class="dlp-pt"><b>' + esc(T.k1) + "</b><span>" + esc(T.k1s) + "</span></span></div>" +
            "<div>" + WALLET + '<span class="dlp-pt"><b>' + esc(T.k2) + "</b><span>" + esc(T.k2s) + "</span></span></div>" +
            "<div>" + DEVICE + '<span class="dlp-pt"><b>' + esc(T.k3) + "</b><span>" + esc(T.k3s) + "</span></span></div>" +
            "<div>" + GLOBE + '<span class="dlp-pt"><b>' + esc(T.k4) + "</b><span>" + esc(T.k4s) + "</span></span></div></div>" +
        "</div>" +
        '<div class="dlp-f">' +
          '<div class="dlp-cta"><a class="dlp-go" href="' + URL_DEX + '" target="_blank" rel="noopener">' + esc(T.go) + ARROW + '</a><button type="button" class="dlp-later">' + esc(T.later) + "</button></div>" +
          '<a class="dlp-gd" href="' + URL_DOC + '" target="_blank" rel="noopener">' + esc(T.doc) + "</a>" +
        "</div>" +
      "</div>";
    box.querySelector(".dlp-x").addEventListener("click", close);
    box.querySelector(".dlp-later").addEventListener("click", close);
    box.querySelector(".dlp-go").addEventListener("click", function () { setTimeout(close, 60); });
  }
  function keys(e) {
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key !== "Tab") return;
    var f = box.querySelectorAll("a,button"), first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function relang() { if (box) { shownLang = ""; text(); fit(); } }
  /* si la pantalla es baja se reduce entero para que quepa (igual que el aviso anterior) */
  var DESK = "(min-width:900px) and (min-height:480px)", fitRaf = 0;
  var CAN_ZOOM = !!(window.CSS && window.CSS.supports && window.CSS.supports("zoom", "0.9"));
  function fit() {
    if (!box || closed) return;
    box.style.zoom = ""; box.style.maxHeight = "";
    if (!CAN_ZOOM) return;
    var desk = !!(window.matchMedia && matchMedia(DESK).matches);
    var avail = window.innerHeight - 32;
    box.style.maxHeight = "none";
    var h = box.scrollHeight;
    if (h <= avail) { box.style.maxHeight = ""; return; }
    var z = Math.floor(Math.max(desk ? 0.6 : 0.75, avail / h) * 1000) / 1000;
    box.style.zoom = String(z);
    if (h * z > avail) box.style.maxHeight = Math.floor(avail / z) + "px";
  }
  function refit() { if (window.cancelAnimationFrame) cancelAnimationFrame(fitRaf); fitRaf = requestAnimationFrame(fit); }
  function open() {
    try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
    var st = document.createElement("style"); st.id = "dlpCss"; st.textContent = CSS; document.head.appendChild(st);
    bd = document.createElement("div"); bd.className = "dlp-bd";
    bd.innerHTML = '<div class="dlp" role="dialog" aria-modal="true" aria-labelledby="dlpT" tabindex="-1"></div>';
    box = bd.firstChild;
    document.body.appendChild(bd);
    text();
    fit();
    window.addEventListener("resize", refit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);
    bd.addEventListener("click", function (e) { if (e.target === bd) close(); });
    document.addEventListener("keydown", keys);
    window.addEventListener("sectora:lang", relang);
    document.addEventListener("sectora:langchange", relang);
    if (window.MutationObserver) {
      mo = new MutationObserver(function () { if (lang() !== shownLang) relang(); });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
    lastFocus = document.activeElement;
    document.documentElement.style.overflow = "hidden";
    requestAnimationFrame(function () { bd.classList.add("on"); box.focus({ preventScroll: true }); });
  }
  function close() {
    if (closed) return; closed = true;
    document.removeEventListener("keydown", keys); window.removeEventListener("sectora:lang", relang); document.removeEventListener("sectora:langchange", relang); window.removeEventListener("resize", refit);
    if (mo) mo.disconnect();
    bd.classList.remove("on"); document.documentElement.style.overflow = "";
    setTimeout(function () { if (bd.parentNode) bd.parentNode.removeChild(bd); var s = document.getElementById("dlpCss"); if (s) s.remove(); }, 350);
    if (lastFocus && lastFocus.focus) try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
  }
  var INTROS = ["intro", "hni", "aint", "scanIntro", "shIntro"];
  function introBusy() {
    if (document.documentElement.classList.contains("intro-lock")) return true;
    for (var i = 0; i < INTROS.length; i++) {
      var el = document.getElementById(INTROS[i]);
      if (!el || !el.getClientRects().length) continue;
      var cs = getComputedStyle(el);
      if (cs.display !== "none" && cs.visibility !== "hidden" && parseFloat(cs.opacity) > 0.05) return true;
    }
    return false;
  }
  /* nunca dos avisos a la vez: espera a que se cierren el de Sectora Labs (.slp-bd) y el de Shield (.ssp-bd) */
  function otherOpen() { return !!document.querySelector(".slp-bd,.ssp-bd"); }
  function start() {
    var waited = 0;
    (function wait() {
      var busy = introBusy();
      if (busy && waited < 12000) { waited += 250; setTimeout(wait, 250); return; }
      setTimeout(function others() {
        if (otherOpen()) { setTimeout(others, 400); return; }
        setTimeout(function () { if (!otherOpen()) open(); else others(); }, 700);
      }, 1500);
    })();
  }
  if (document.readyState !== "loading") start(); else document.addEventListener("DOMContentLoaded", start);
})();
