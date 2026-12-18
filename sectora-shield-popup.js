/* Sectora — aviso de la campana global de marketing 2027 (reemplaza al aviso de Sectora Shield en este mismo archivo,
 * para que las paginas que ya lo cargan no cambien): presupuesto, quema del 50 % (15/03/2027), listados en exchanges
 * centralizados y lanzamiento de SectoraEVM (sin fecha) con la seguridad poscuantica de Sectora Shield y Sectora Labs.
 * Se usa en la principal, /staking, /dashboard, SectoraScan, /airdrop y /myairdrop. Mismo tamano que el aviso de Shield:
 * 372 px en el movil (imagen 2:1) y 820 px en el ordenador (imagen 16:5, dos columnas).
 * Es un archivo aparte: no toca nada de la pagina, de los contratos, del staking ni del airdrop.
 * Sale una vez por visita, 1,5 s despues de la intro de la pagina; en /staking espera a que se cierre el aviso de Sectora Labs.
 * Se cierra con "Ahora no", la x, el fondo o Escape. Sigue el idioma de la pagina (14 idiomas).
 * ?campaignpopup=1 lo muestra siempre (para probar). */
(function () {
  "use strict";
  var KEY = "sectora.campaignPopup1";
  var FORCE = /[?&]campaignpopup=1/.test(location.search);
  try { if (sessionStorage.getItem(KEY) === "1" && !FORCE) return; } catch (e) {}

  var IMG = "/images/campaign-popup.jpg?v=1";
  var IMG_WIDE = "/images/campaign-popup-wide.jpg?v=1"; /* solo en ordenador */
  var BURN_AT = Date.UTC(2027, 2, 15, 0, 0, 0);          /* la misma hora que la cuenta regresiva de /burn */
  var URL_BUY = "https://app.uniswap.org/swap?inputCurrency=0xdAC17F958D2ee523a2206206994597C13D831ec7&outputCurrency=0x8C9984B06281f1CA9416e493c2E602AaB08513db&chain=ethereum";
  var URL_BURN = "/burn/";
  var URL_UI = "/sectorascan/";                          /* SectoraScan: la interfaz de SectoraEVM */

  var TX = {
    en: { eb: "2027 · Global marketing campaign", t: "<b>$500,000+</b> to take Sectora to 17 markets worldwide.", p: "America, Europe, Africa and Asia. The campaign starts very soon.", pq: "Burn · CEX listings · SectoraEVM",
      bl: "50% supply burn", bs: "One time, forever", dl: "{n} days left", d1: "1 day left", bdone: "Burn completed", nl: "What's coming",
      c1: "Centralized exchange listings", c1s: "Very soon", c2: "SectoraEVM launch", c2s: "Coming soon", c2p: "Post-quantum security for every coin and every tokenized real-world asset.",
      sh: "Post-quantum security · NIST", lb: "Token factory for creators", go: "Buy $SECT on Uniswap", later: "Not now", gd: "See the burn countdown", close: "Close", bk: "Live burn countdown", bb: "Click here to see the burn", ui: "Interface 100% completed", ub: "Click to see the completed interface" },
    es: { eb: "2027 · Campaña global de marketing", t: "<b>$500,000+</b> para llevar Sectora a 17 mercados del mundo.", p: "América, Europa, África y Asia. La campaña empieza muy pronto.", pq: "Quema · Listados en CEX · SectoraEVM",
      bl: "Quema del 50 %", bs: "Una sola vez, para siempre", dl: "Faltan {n} días", d1: "Falta 1 día", bdone: "Quema completada", nl: "Lo que viene",
      c1: "Listados en exchanges centralizados", c1s: "Muy pronto", c2: "Lanzamiento de SectoraEVM", c2s: "Próximamente", c2p: "Seguridad poscuántica para cada moneda y cada activo real tokenizado.",
      sh: "Seguridad poscuántica · NIST", lb: "Fábrica de tokens para creadores", go: "Comprar $SECT en Uniswap", later: "Ahora no", gd: "Ver la cuenta regresiva de la quema", close: "Cerrar", bk: "Contador de la quema en vivo", bb: "Haz clic aquí para ver la quema", ui: "Interfaz 100% finalizada", ub: "Haz clic para ver la interfaz completada" },
    pt: { eb: "2027 · Campanha global de marketing", t: "<b>$500,000+</b> para levar a Sectora a 17 mercados no mundo.", p: "América, Europa, África e Ásia. A campanha começa muito em breve.", pq: "Queima · Listagens em CEX · SectoraEVM",
      bl: "Queima de 50%", bs: "Uma única vez, para sempre", dl: "Faltam {n} dias", d1: "Falta 1 dia", bdone: "Queima concluída", nl: "O que vem por aí",
      c1: "Listagens em exchanges centralizadas", c1s: "Muito em breve", c2: "Lançamento da SectoraEVM", c2s: "Em breve", c2p: "Segurança pós-quântica para cada moeda e cada ativo real tokenizado.",
      sh: "Segurança pós-quântica · NIST", lb: "Fábrica de tokens para criadores", go: "Comprar $SECT na Uniswap", later: "Agora não", gd: "Ver a contagem regressiva da queima", close: "Fechar", bk: "Contador da queima ao vivo", bb: "Clique aqui para ver a queima", ui: "Interface 100% finalizada", ub: "Clique para ver a interface concluída" },
    fr: { eb: "2027 · Campagne marketing mondiale", t: "<b>$500,000+</b> pour porter Sectora sur 17 marchés dans le monde.", p: "Amérique, Europe, Afrique et Asie. La campagne commence très bientôt.", pq: "Burn · Listings CEX · SectoraEVM",
      bl: "Burn de 50 %", bs: "Une seule fois, pour toujours", dl: "Plus que {n} jours", d1: "Plus qu’1 jour", bdone: "Burn effectué", nl: "La suite",
      c1: "Listings sur des exchanges centralisés", c1s: "Très bientôt", c2: "Lancement de SectoraEVM", c2s: "Bientôt", c2p: "Une sécurité post-quantique pour chaque jeton et chaque actif réel tokenisé.",
      sh: "Sécurité post-quantique · NIST", lb: "Fabrique de tokens pour créateurs", go: "Acheter du $SECT sur Uniswap", later: "Plus tard", gd: "Voir le compte à rebours du burn", close: "Fermer", bk: "Compte à rebours du burn en direct", bb: "Cliquez ici pour voir le burn", ui: "Interface terminée à 100 %", ub: "Cliquez pour voir l’interface terminée" },
    de: { eb: "2027 · Globale Marketingkampagne", t: "<b>$500,000+</b>, um Sectora in 17 Märkte weltweit zu bringen.", p: "Amerika, Europa, Afrika und Asien. Die Kampagne startet sehr bald.", pq: "Burn · CEX-Listings · SectoraEVM",
      bl: "Burn von 50 %", bs: "Einmalig und für immer", dl: "Noch {n} Tage", d1: "Noch 1 Tag", bdone: "Burn abgeschlossen", nl: "Was kommt",
      c1: "Listings an zentralisierten Börsen", c1s: "Sehr bald", c2: "Start von SectoraEVM", c2s: "Demnächst", c2p: "Post-Quanten-Sicherheit für jeden Coin und jeden tokenisierten Sachwert.",
      sh: "Post-Quanten-Sicherheit · NIST", lb: "Token-Fabrik für Creator", go: "$SECT auf Uniswap kaufen", later: "Nicht jetzt", gd: "Burn-Countdown ansehen", close: "Schließen", bk: "Live-Countdown zum Burn", bb: "Hier klicken, um den Burn zu sehen", ui: "Oberfläche zu 100 % fertig", ub: "Klicken, um die fertige Oberfläche zu sehen" },
    it: { eb: "2027 · Campagna di marketing globale", t: "<b>$500,000+</b> per portare Sectora in 17 mercati nel mondo.", p: "America, Europa, Africa e Asia. La campagna parte molto presto.", pq: "Burn · Listing su CEX · SectoraEVM",
      bl: "Burn del 50%", bs: "Una sola volta, per sempre", dl: "Mancano {n} giorni", d1: "Manca 1 giorno", bdone: "Burn completato", nl: "Cosa arriva",
      c1: "Listing sugli exchange centralizzati", c1s: "Molto presto", c2: "Lancio di SectoraEVM", c2s: "Presto", c2p: "Sicurezza post-quantistica per ogni moneta e ogni asset reale tokenizzato.",
      sh: "Sicurezza post-quantistica · NIST", lb: "Fabbrica di token per creator", go: "Compra $SECT su Uniswap", later: "Non ora", gd: "Vedi il conto alla rovescia del burn", close: "Chiudi", bk: "Conto alla rovescia del burn in diretta", bb: "Clicca qui per vedere il burn", ui: "Interfaccia completata al 100%", ub: "Clicca per vedere l’interfaccia completata" },
    ru: { eb: "2027 · Глобальная маркетинговая кампания", t: "<b>$500,000+</b>, чтобы вывести Sectora на 17 рынков мира.", p: "Америка, Европа, Африка и Азия. Кампания стартует совсем скоро.", pq: "Сжигание · Листинги на CEX · SectoraEVM",
      bl: "Сжигание 50%", bs: "Один раз и навсегда", dl: "Осталось дней: {n}", d1: "Остался 1 день", bdone: "Сжигание завершено", nl: "Что дальше",
      c1: "Листинги на централизованных биржах", c1s: "Совсем скоро", c2: "Запуск SectoraEVM", c2s: "Скоро", c2p: "Постквантовая безопасность для каждой монеты и каждого токенизированного реального актива.",
      sh: "Постквантовая безопасность · NIST", lb: "Фабрика токенов для авторов", go: "Купить $SECT на Uniswap", later: "Не сейчас", gd: "Обратный отсчёт до сжигания", close: "Закрыть", bk: "Отсчёт до сжигания онлайн", bb: "Нажмите, чтобы увидеть сжигание", ui: "Интерфейс готов на 100%", ub: "Нажмите, чтобы увидеть готовый интерфейс" },
    zh: { eb: "2027 · 全球营销活动", t: "投入 <b>$500,000+</b>，将 Sectora 推向全球 17 个市场。", p: "覆盖美洲、欧洲、非洲和亚洲。活动即将开始。", pq: "销毁 · CEX 上线 · SectoraEVM",
      bl: "销毁 50% 供应量", bs: "一次性，永久", dl: "还剩 {n} 天", d1: "还剩 1 天", bdone: "销毁已完成", nl: "即将到来",
      c1: "中心化交易所上线", c1s: "很快", c2: "SectoraEVM 上线", c2s: "即将推出", c2p: "为每一枚代币和每一项代币化的现实世界资产提供后量子安全。",
      sh: "后量子安全 · NIST", lb: "面向创作者的代币工厂", go: "在 Uniswap 购买 $SECT", later: "以后再说", gd: "查看销毁倒计时", close: "关闭", bk: "销毁实时倒计时", bb: "点击这里查看销毁", ui: "界面已 100% 完成", ub: "点击查看已完成的界面" },
    ja: { eb: "2027 · グローバル・マーケティング", t: "<b>$500,000+</b> を投じ、Sectora を世界 17 市場へ。", p: "アメリカ、ヨーロッパ、アフリカ、アジア。キャンペーンはまもなく始まります。", pq: "バーン · CEX上場 · SectoraEVM",
      bl: "供給量の50%をバーン", bs: "一度きり、永久に", dl: "残り {n} 日", d1: "残り 1 日", bdone: "バーン完了", nl: "今後の予定",
      c1: "中央集権型取引所への上場", c1s: "まもなく", c2: "SectoraEVM ローンチ", c2s: "近日", c2p: "すべてのコインと、トークン化されるすべての実物資産にポスト量子セキュリティを。",
      sh: "ポスト量子セキュリティ · NIST", lb: "クリエイター向けトークン工場", go: "Uniswap で $SECT を購入", later: "後で", gd: "バーンのカウントダウンを見る", close: "閉じる", bk: "バーンのライブカウントダウン", bb: "ここをクリックしてバーンを見る", ui: "インターフェース 100% 完成", ub: "クリックして完成したインターフェースを見る" },
    ko: { eb: "2027 · 글로벌 마케팅 캠페인", t: "<b>$500,000+</b>로 Sectora를 전 세계 17개 시장에 알립니다.", p: "미주, 유럽, 아프리카, 아시아. 캠페인이 곧 시작됩니다.", pq: "소각 · CEX 상장 · SectoraEVM",
      bl: "공급량 50% 소각", bs: "단 한 번, 영구적으로", dl: "{n}일 남음", d1: "1일 남음", bdone: "소각 완료", nl: "다가오는 일정",
      c1: "중앙화 거래소 상장", c1s: "곧 진행", c2: "SectoraEVM 출시", c2s: "곧 출시", c2p: "모든 코인과 토큰화되는 모든 실물 자산에 포스트 양자 보안을 제공합니다.",
      sh: "포스트 양자 보안 · NIST", lb: "크리에이터를 위한 토큰 공장", go: "Uniswap에서 $SECT 구매", later: "나중에", gd: "소각 카운트다운 보기", close: "닫기", bk: "소각 실시간 카운트다운", bb: "여기를 눌러 소각 보기", ui: "인터페이스 100% 완성", ub: "눌러서 완성된 인터페이스 보기" },
    ar: { eb: "2027 · حملة تسويق عالمية", t: "<b>$500,000+</b> لنقل Sectora إلى 17 سوقًا حول العالم.", p: "الأمريكتان وأوروبا وأفريقيا وآسيا. تنطلق الحملة قريبًا جدًا.", pq: "الحرق · الإدراج في CEX · SectoraEVM",
      bl: "حرق 50% من المعروض", bs: "مرة واحدة وإلى الأبد", dl: "الأيام المتبقية: {n}", d1: "متبقٍ يوم واحد", bdone: "اكتمل الحرق", nl: "ما القادم",
      c1: "الإدراج في المنصات المركزية", c1s: "قريبًا جدًا", c2: "إطلاق SectoraEVM", c2s: "قريبًا", c2p: "أمان ما بعد الكم لكل عملة ولكل أصل حقيقي يتم ترميزه.",
      sh: "أمان ما بعد الكم · NIST", lb: "مصنع الرموز للمبدعين", go: "اشترِ $SECT على Uniswap", later: "ليس الآن", gd: "العد التنازلي للحرق", close: "إغلاق", bk: "العد التنازلي المباشر للحرق", bb: "انقر هنا لمشاهدة الحرق", ui: "الواجهة مكتملة 100%", ub: "انقر لمشاهدة الواجهة المكتملة" },
    hi: { eb: "2027 · वैश्विक मार्केटिंग अभियान", t: "Sectora को दुनिया के 17 बाज़ारों तक ले जाने के लिए <b>$500,000+</b>।", p: "अमेरिका, यूरोप, अफ्रीका और एशिया। अभियान बहुत जल्द शुरू होगा।", pq: "बर्न · CEX लिस्टिंग · SectoraEVM",
      bl: "सप्लाई का 50% बर्न", bs: "एक बार, हमेशा के लिए", dl: "{n} दिन बाकी", d1: "1 दिन बाकी", bdone: "बर्न पूरा हुआ", nl: "आगे क्या है",
      c1: "सेंट्रलाइज़्ड एक्सचेंज लिस्टिंग", c1s: "बहुत जल्द", c2: "SectoraEVM लॉन्च", c2s: "जल्द", c2p: "हर कॉइन और टोकनाइज़ होने वाली हर वास्तविक संपत्ति के लिए पोस्ट-क्वांटम सुरक्षा।",
      sh: "पोस्ट-क्वांटम सुरक्षा · NIST", lb: "क्रिएटर्स के लिए टोकन फ़ैक्टरी", go: "Uniswap पर $SECT खरीदें", later: "अभी नहीं", gd: "बर्न काउंटडाउन देखें", close: "बंद करें", bk: "बर्न का लाइव काउंटडाउन", bb: "बर्न देखने के लिए यहाँ क्लिक करें", ui: "इंटरफ़ेस 100% पूरा", ub: "पूरा इंटरफ़ेस देखने के लिए क्लिक करें" },
    tr: { eb: "2027 · Küresel pazarlama kampanyası", t: "Sectora’yı dünyada 17 pazara taşımak için <b>$500,000+</b>.", p: "Amerika, Avrupa, Afrika ve Asya. Kampanya çok yakında başlıyor.", pq: "Yakım · CEX listelemeleri · SectoraEVM",
      bl: "%50 yakım", bs: "Tek seferlik, sonsuza dek", dl: "{n} gün kaldı", d1: "1 gün kaldı", bdone: "Yakım tamamlandı", nl: "Sırada ne var",
      c1: "Merkezi borsalarda listelemeler", c1s: "Çok yakında", c2: "SectoraEVM lansmanı", c2s: "Yakında", c2p: "Her coin ve tokenize edilen her gerçek varlık için kuantum sonrası güvenlik.",
      sh: "Kuantum sonrası güvenlik · NIST", lb: "Yaratıcılar için token fabrikası", go: "Uniswap’te $SECT al", later: "Şimdi değil", gd: "Yakım geri sayımını gör", close: "Kapat", bk: "Canlı yakım geri sayımı", bb: "Yakımı görmek için buraya tıklayın", ui: "Arayüz %100 tamamlandı", ub: "Tamamlanan arayüzü görmek için tıklayın" },
    vi: { eb: "2027 · Chiến dịch marketing toàn cầu", t: "<b>$500,000+</b> để đưa Sectora đến 17 thị trường trên thế giới.", p: "Châu Mỹ, châu Âu, châu Phi và châu Á. Chiến dịch sẽ bắt đầu rất sớm.", pq: "Đốt · Niêm yết CEX · SectoraEVM",
      bl: "Đốt 50%", bs: "Một lần duy nhất, mãi mãi", dl: "Còn {n} ngày", d1: "Còn 1 ngày", bdone: "Đã đốt xong", nl: "Sắp tới",
      c1: "Niêm yết trên sàn tập trung", c1s: "Rất sớm", c2: "Ra mắt SectoraEVM", c2s: "Sắp ra mắt", c2p: "Bảo mật hậu lượng tử cho mọi đồng coin và mọi tài sản thực được token hóa.",
      sh: "Bảo mật hậu lượng tử · NIST", lb: "Nhà máy token cho nhà sáng tạo", go: "Mua $SECT trên Uniswap", later: "Để sau", gd: "Xem đếm ngược đốt token", close: "Đóng", bk: "Đếm ngược đốt token trực tiếp", bb: "Nhấn vào đây để xem đốt token", ui: "Giao diện hoàn thành 100%", ub: "Nhấn để xem giao diện đã hoàn thành" }
  };
  var SEG = 20; /* barra de la quema: 20 bloques, la mitad se quema */

  var CSS =
    ".scp-bd{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.6);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);opacity:0;transition:opacity .3s ease}" +
    ".scp-bd.on{opacity:1}" +
    ".scp{position:relative;width:min(372px,100%);max-height:calc(100dvh - 32px);overflow:auto;overscroll-behavior:contain;scrollbar-width:none;box-sizing:border-box;background:#000;color:#fff;border-radius:16px;box-shadow:0 0 0 1px rgba(255,255,255,.08),0 24px 64px rgba(0,0,0,.7);font-family:'IBM Plex Sans',system-ui,-apple-system,'Segoe UI',sans-serif;font-weight:400;-webkit-font-smoothing:antialiased;text-align:start;line-height:normal;letter-spacing:normal;transform:translateY(10px) scale(.97);transition:transform .4s cubic-bezier(.2,.9,.25,1.05)}" +
    ".scp::-webkit-scrollbar{display:none}.scp:focus{outline:none}.scp-bd.on .scp{transform:none}.scp *{box-sizing:border-box}" +
    ".scp-hero{position:relative}" +
    ".scp-img{aspect-ratio:2/1;background:#000 url(" + IMG + ") center/auto 100% no-repeat;border-radius:16px 16px 0 0;" +
      "-webkit-mask-image:linear-gradient(#000 84%,transparent);mask-image:linear-gradient(#000 84%,transparent)}" +
    ".scp-pq{position:absolute;left:0;right:0;top:86%;display:flex;align-items:center;justify-content:center;gap:6px;font-family:'IBM Plex Mono',ui-monospace,monospace;font-weight:500;font-size:9.5px;letter-spacing:.18em;text-transform:uppercase;color:#9cc0ff}" +
    ".scp-pq i{width:5px;height:5px;background:#1569ff;flex:none}" +
    ".scp-x{position:absolute;top:10px;right:10px;z-index:2;width:26px;height:26px;border-radius:50%;border:0;padding:0;display:grid;place-items:center;background:rgba(0,0,0,.45);color:rgba(255,255,255,.75);cursor:pointer;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}" +
    ".scp-x:hover{color:#fff;background:rgba(0,0,0,.65)}.scp-x svg{width:10px;height:10px}[dir=rtl] .scp-x{right:auto;left:10px}" +
    ".scp-in{padding:10px 20px 16px;display:flex;flex-direction:column}" +
    ".scp-l{order:1}.scp-two{display:contents}.scp-bb{order:2}.scp-r{order:3}.scp-ui{order:4}.scp-f{order:5}" +
    ".scp-eb{display:flex;align-items:center;gap:7px;margin:0;font-family:'IBM Plex Mono',ui-monospace,monospace;font-weight:500;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.66)}" +
    ".scp-eb i{width:6px;height:6px;border-radius:50%;background:#1569ff;flex:none}" +
    ".scp h2{margin:8px 0 0;padding:0;font-family:inherit;font-size:20.5px;line-height:1.27;font-weight:400;letter-spacing:-.01em;color:#fff;text-transform:none;overflow-wrap:anywhere}" +
    ".scp h2 b{font-weight:600;color:#5b9bff;white-space:nowrap}" +
    ".scp-p{margin:7px 0 0;font-size:13.5px;line-height:1.5;font-weight:400;color:rgba(255,255,255,.74)}" +
    /* quema */
    ".scp-burn{margin-top:13px}" +
    ".scp-bh{display:flex;justify-content:space-between;align-items:baseline;gap:10px;font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:10px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.62)}" +
    ".scp-bh span:last-child{letter-spacing:.04em;color:#fff;font-size:12px;font-weight:600;white-space:nowrap;text-transform:none}" +
    ".scp-num{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 8px;margin-top:5px;direction:ltr;justify-content:flex-start}[dir=rtl] .scp-num{justify-content:flex-end}" +
    ".scp-num s{font-size:13px;font-weight:400;color:rgba(255,255,255,.45);text-decoration-thickness:1px}" +
    ".scp-num span{font-size:12px;color:rgba(255,255,255,.45)}" +
    ".scp-num b{font-size:17px;font-weight:600;letter-spacing:-.01em;color:#fff}.scp-num em{font-style:normal;font-size:12px;font-weight:500;color:#5b9bff;letter-spacing:.04em}" +
    ".scp-bar{display:grid;grid-template-columns:repeat(" + SEG + ",1fr);gap:3px;margin-top:6px;direction:ltr}" +
    ".scp-bar i{display:block;height:3px;border-radius:2px;background:#3d86ff}.scp-bar i.b{background:rgba(255,255,255,.12)}" +
    ".scp-ln{display:flex;align-items:center;gap:7px;margin:9px 0 0;font-family:'IBM Plex Mono',ui-monospace,monospace;font-weight:500;font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:#5b9bff}" +
    ".scp-ln i{width:6px;height:6px;border-radius:50%;background:#3d86ff;box-shadow:0 0 0 3px rgba(61,134,255,.18);flex:none}.scp-ln span{min-width:0;line-height:1.45}.scp-ln b{font-weight:600;color:#fff;letter-spacing:.08em;font-variant-numeric:tabular-nums;unicode-bidi:isolate}" +
    /* lo que viene */
    ".scp-lbl{margin:14px 0 0;font-family:'IBM Plex Mono',ui-monospace,monospace;font-weight:500;font-size:10px;line-height:1.4;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.62)}" +
    ".scp-it{display:flex;gap:10px;padding:9px 0;border-top:1px solid rgba(255,255,255,.08)}.scp-lbl+.scp-it{margin-top:7px}" +
    ".scp-it>em{flex:none;width:20px;font-style:normal;font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:10px;font-weight:500;letter-spacing:.04em;color:#5b9bff;padding-top:2px}" +
    ".scp-it>div{flex:1;min-width:0}" +
    ".scp-ith{display:flex;align-items:center;justify-content:space-between;gap:8px}" +
    ".scp-ith b{font-size:13.5px;font-weight:600;line-height:1.3;color:#fff}" +
    ".scp-tag{flex:none;font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:9px;font-weight:500;letter-spacing:.1em;text-transform:uppercase;color:#fff;background:#1569ff;border-radius:4px;padding:3px 6px 2px;white-space:nowrap}" +
    ".scp-it p{margin:3px 0 0;font-size:12px;line-height:1.45;color:rgba(255,255,255,.66)}" +
    ".scp-pc{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}" +
    ".scp-pc div{display:flex;gap:7px;align-items:flex-start;padding:7px 8px;border:1px solid rgba(255,255,255,.1);border-radius:8px}" +
    ".scp-pc svg{width:14px;height:14px;flex:none;color:#3d86ff;margin-top:1px}" +
    ".scp-pt{display:block;min-width:0}.scp-pc b{display:block;font-size:12px;font-weight:600;line-height:1.25;color:#fff}.scp-pt span{display:block;margin-top:1px;font-size:10.5px;line-height:1.3;color:rgba(255,255,255,.6)}" +
    ".scp-f{margin-top:14px;border-top:1px solid rgba(255,255,255,.08)}" +
    /* botones destacados: ver la quema y ver la interfaz terminada */
    ".scp-btn{display:flex;align-items:center;gap:10px;margin-top:11px;padding:9px 12px;min-height:42px;border-radius:10px;border:1px solid #1569ff;background:rgba(21,105,255,.14);color:#fff;text-decoration:none;transition:background .2s ease,border-color .2s ease}" +
    ".scp-btn:hover,.scp-btn:focus-visible{background:#1569ff;color:#fff;outline:none}" +
    ".scp-btn>svg{width:16px;height:16px;flex:none;color:#5b9bff}.scp-btn:hover>svg,.scp-btn:focus-visible>svg{color:#fff}" +
    ".scp-btn .scp-ar{width:15px;height:15px;color:#fff;margin-inline-start:auto;transition:transform .2s ease}.scp-btn:hover .scp-ar{transform:translateX(3px)}[dir=rtl] .scp-ar{transform:scaleX(-1)}[dir=rtl] .scp-btn:hover .scp-ar{transform:scaleX(-1) translateX(3px)}" +
    ".scp-bt{display:block;min-width:0;flex:1}.scp-bt b{display:block;font-size:13px;font-weight:600;line-height:1.3;color:#fff}" +
    ".scp-bt span{display:block;margin-top:1px;font-size:11.5px;line-height:1.3;color:rgba(255,255,255,.72)}.scp-btn:hover .scp-bt span{color:#fff}" +
    ".scp-ui{margin-top:12px}.scp-ui>svg{width:18px;height:18px;color:#3d86ff}.scp-btn .scp-bt b{font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#9cc0ff}.scp-btn:hover .scp-bt b{color:#fff}" +
    "[lang=zh] .scp-btn .scp-bt b,[lang=ja] .scp-btn .scp-bt b,[lang=ko] .scp-btn .scp-bt b,[lang=ar] .scp-btn .scp-bt b,[lang=hi] .scp-btn .scp-bt b{letter-spacing:.04em}" +
    /* diseno 1 elegido: contorno verde neon #39ff14; al pasar el raton o tocar se rellena de verde */
    ".scp-btn{border-color:#39ff14;background:rgba(57,255,20,.07)}" +
    ".scp-btn>svg,.scp-btn .scp-ar,.scp-btn .scp-bt b{color:#39ff14}.scp-ui>svg circle{fill:#39ff14}" +
    ".scp-btn:hover,.scp-btn:focus-visible{background:#39ff14;border-color:#39ff14}" +
    ".scp-btn:hover>svg,.scp-btn:focus-visible>svg,.scp-btn:hover .scp-ar,.scp-btn:focus-visible .scp-ar,.scp-btn:hover .scp-bt b,.scp-btn:focus-visible .scp-bt b{color:#031400}" +
    ".scp-btn:hover .scp-bt span,.scp-btn:focus-visible .scp-bt span{color:rgba(3,20,0,.8)}" +
    ".scp-ui:hover>svg circle,.scp-ui:focus-visible>svg circle{fill:#031400}.scp-ui:hover>svg:not(.scp-ar) path,.scp-ui:focus-visible>svg:not(.scp-ar) path{stroke:#39ff14}" +
    /* botones */
    ".scp-cta{display:flex;gap:8px;margin-top:14px}" +
    ".scp-cta a,.scp-cta button{display:inline-flex;align-items:center;justify-content:center;min-height:42px;padding:0 12px;border-radius:10px;font:inherit;font-size:14px;font-weight:600;line-height:1.2;text-align:center;text-decoration:none;cursor:pointer}" +
    ".scp-go{flex:1.4 1 0;background:#1569ff;color:#fff;border:0}.scp-go:hover{background:#0f57db;color:#fff}" +
    ".scp-later{flex:1 1 0;background:transparent;color:rgba(255,255,255,.78);border:1px solid rgba(255,255,255,.16)}.scp-later:hover{border-color:rgba(255,255,255,.45);color:#fff}" +
    ".scp-gd{display:block;margin-top:10px;text-align:center;font-size:12px;font-weight:400;color:rgba(255,255,255,.62);text-decoration:none}.scp-gd:hover{color:#9cc0ff}" +
    "[lang=zh] .scp-eb,[lang=ja] .scp-eb,[lang=ko] .scp-eb,[lang=ar] .scp-eb,[lang=hi] .scp-eb,[lang=zh] .scp-lbl,[lang=ja] .scp-lbl,[lang=ko] .scp-lbl,[lang=ar] .scp-lbl,[lang=hi] .scp-lbl,[lang=zh] .scp-ln,[lang=ja] .scp-ln,[lang=ko] .scp-ln,[lang=ar] .scp-ln,[lang=hi] .scp-ln,[lang=zh] .scp-bh,[lang=ja] .scp-bh,[lang=ko] .scp-bh,[lang=ar] .scp-bh,[lang=hi] .scp-bh,[lang=zh] .scp-pq,[lang=ja] .scp-pq,[lang=ko] .scp-pq,[lang=ar] .scp-pq,[lang=hi] .scp-pq,[lang=zh] .scp-tag,[lang=ja] .scp-tag,[lang=ko] .scp-tag,[lang=ar] .scp-tag,[lang=hi] .scp-tag{letter-spacing:.04em}" +
    /* moviles pequenos y pantallas bajas: mas compacto para que quepa sin desplazarse */
    "@media (max-width:360px){.scp-in{padding:8px 15px 13px}.scp h2{font-size:18.5px}.scp-p{font-size:12.5px}.scp-it p{font-size:11.5px}.scp-pq{font-size:7.5px;letter-spacing:.14em}}" +
    "@media (max-height:820px){.scp-img{aspect-ratio:7/3}.scp-in{padding-top:8px}.scp-burn{margin-top:10px}.scp-lbl{margin-top:11px}.scp-cta{margin-top:12px}.scp-gd{margin-top:8px}}" +
    "@media (max-height:620px){.scp-img{aspect-ratio:3/1}.scp-pq{font-size:7.5px;letter-spacing:.14em}.scp-in{padding-bottom:10px}.scp-cta{margin-top:10px}.scp-gd{margin-top:6px}}" +
    "@media (max-width:300px){.scp-cta{flex-direction:column}.scp-go,.scp-later{flex:none;width:100%}.scp-pc{grid-template-columns:1fr}}" +
    /* ordenador: igual que el aviso de Shield, 820 px en dos columnas con la imagen ancha */
    "@media (min-width:900px) and (min-height:480px){" +
      ".scp-bd{background:rgba(0,0,0,.8);-webkit-backdrop-filter:none;backdrop-filter:none}" +
      ".scp-x{-webkit-backdrop-filter:none;backdrop-filter:none}" +
      ".scp{width:min(820px,100%);border-radius:20px;box-shadow:0 0 0 1px rgba(255,255,255,.09),0 0 90px rgba(21,105,255,.14),0 40px 100px rgba(0,0,0,.75)}" +
      ".scp-img{aspect-ratio:16/5;background:#000 url(" + IMG_WIDE + ") center/auto 100% no-repeat;border-radius:20px 20px 0 0;-webkit-mask-image:none;mask-image:none}" +
      ".scp-pq{position:static;margin-top:6px;gap:12px;font-size:11px;letter-spacing:.24em}.scp-pq i{width:6px;height:6px}" +
      ".scp-x{top:14px;right:14px;width:34px;height:34px}.scp-x svg{width:12px;height:12px}[dir=rtl] .scp-x{right:auto;left:14px}" +
      ".scp-in{display:grid;grid-template-columns:1fr 1fr;column-gap:44px;align-items:stretch;padding:18px 40px 22px}" +
      ".scp-l,.scp-r,.scp-two,.scp-f{order:0}" +
      ".scp-two{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;column-gap:44px;align-items:stretch;margin-top:18px}.scp-two .scp-btn{margin-top:0}" +
      ".scp-l{display:flex;flex-direction:column}" +
      ".scp-eb{font-size:11px;letter-spacing:.18em;gap:9px}" +
      ".scp h2{margin-top:12px;font-size:29px;line-height:1.22}" +
      ".scp-p{margin-top:10px;font-size:15px;line-height:1.6;color:rgba(255,255,255,.66)}" +
      ".scp-burn{margin-top:auto;padding-top:16px}.scp-bh{font-size:11px}.scp-bh span:last-child{font-size:14px}" +
      ".scp-num{margin-top:7px;gap:4px 10px}.scp-num s{font-size:15px}.scp-num b{font-size:21px}.scp-num em{font-size:13px}.scp-num span{font-size:13px}" +
      ".scp-bar{gap:4px;margin-top:9px}.scp-ln{margin-top:12px;font-size:12px;gap:9px}" +
      ".scp-lbl{margin-top:2px;font-size:11px;letter-spacing:.16em}" +
      ".scp-it{gap:14px;padding:13px 0}.scp-lbl+.scp-it{margin-top:10px}.scp-it>em{width:22px;font-size:11px}" +
      ".scp-ith b{font-size:16px;font-weight:500}.scp-tag{font-size:10px;padding:4px 8px 3px}" +
      ".scp-it p{margin-top:5px;font-size:13.5px;line-height:1.55;color:rgba(255,255,255,.62)}" +
      ".scp-pc{gap:10px;margin-top:12px}.scp-pc div{padding:10px 12px;gap:9px;border-radius:10px}.scp-pc svg{width:16px;height:16px}" +
      ".scp-pc b{font-size:14px;font-weight:500}.scp-pt span{margin-top:2px;font-size:12px}" +
      ".scp-f{grid-column:1/-1;display:flex;align-items:center;gap:28px;margin-top:18px;padding-top:18px;border-top:1px solid rgba(255,255,255,.08)}" +
      ".scp-cta{flex:0 1 440px;margin-top:0;gap:10px}" +
      ".scp-cta a,.scp-cta button{min-height:46px;padding:0 22px;border-radius:11px;font-size:15px;font-weight:500}" +
      ".scp-btn{margin-top:14px;padding:11px 16px;min-height:48px;border-radius:11px;gap:12px}.scp-btn>svg{width:18px;height:18px}.scp-bt b{font-size:14.5px;font-weight:500}.scp-bt span{font-size:12.5px;margin-top:2px}" +
      ".scp-btn>svg{width:20px;height:20px}.scp-btn .scp-bt b{font-size:11.5px;font-weight:600}" +
    "}" +
    "@media (prefers-reduced-motion:reduce){.scp-bd,.scp{transition:none}}";

  var XICO = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  var SHIELD = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5 2.8 3.5v4.1c0 3.2 2.2 5.9 5.2 6.9 3-1 5.2-3.7 5.2-6.9V3.5L8 1.5Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="m5.8 8 1.6 1.6 2.9-3.1" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var FLAME = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14.5c2.8 0 4.7-1.9 4.7-4.6 0-2.6-1.9-4.3-3-5.9-.4 1.4-1.1 2.2-1.9 2.6C7.9 4.4 7.1 2.6 5.7 1.5c.1 2.3-2.4 4-2.4 7.2 0 3.3 2 5.8 4.7 5.8Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M8 14.5c-1.2 0-2-.9-2-2.1 0-1.4 1.2-2 1.6-3.2.9.7 2.4 1.6 2.4 3.2 0 1.2-.8 2.1-2 2.1Z" fill="currentColor"/></svg>';
  var CHECK = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.6" fill="currentColor"/><path d="m5.2 8.2 1.9 1.9 3.8-4" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ARROW = '<svg class="scp-ar" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var LABS = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 1.8h4M6.6 1.8v4.1L2.7 12.6c-.5.9.1 1.9 1.1 1.9h8.4c1 0 1.6-1 1.1-1.9L9.4 5.9V1.8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.6 10h6.8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';

  function lang() {
    var l = (window.SectoraStakeLang && window.SectoraStakeLang()) || document.documentElement.lang || "en";
    l = String(l).slice(0, 2).toLowerCase();
    return TX[l] ? l : "en";
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function title(s) { return esc(s).replace(/&lt;b&gt;/g, "<b>").replace(/&lt;\/b&gt;/g, "</b>"); }
  function loc(L) { return L === "ar" ? "ar-u-nu-latn" : L === "hi" ? "hi-IN-u-nu-latn" : L; }
  function num(L, n) { try { return new Intl.NumberFormat(loc(L)).format(n); } catch (e) { return String(n); } }
  function day(L) {
    try { return new Intl.DateTimeFormat(loc(L), { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(BURN_AT)); }
    catch (e) { return "15.03.2027"; }
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function clock(T) {
    var ms = BURN_AT - Date.now();
    if (ms <= 0) return esc(T.bdone);
    var d = Math.floor(ms / 86400000), r = ms % 86400000;
    var hms = pad(Math.floor(r / 3600000)) + ":" + pad(Math.floor(r % 3600000 / 60000)) + ":" + pad(Math.floor(r % 60000 / 1000));
    return esc(d === 1 ? T.d1 : T.dl.replace("{n}", String(d))) + ' <b dir="ltr">' + hms + "</b>";
  }
  function tick() { var el = box && box.querySelector(".scp-cd"); if (el) el.innerHTML = clock(TX[shownLang] || TX.en); }
  function left(T) {
    var ms = BURN_AT - Date.now();                        /* dias completos, igual que la cuenta regresiva de /burn */
    if (ms <= 0) return esc(T.bdone);
    var n = Math.max(1, Math.floor(ms / 86400000));
    return esc(n === 1 ? T.d1 : T.dl.replace("{n}", String(n)));
  }

  var bd, box, lastFocus = null, closed = false, shownLang = "", mo = null, timer = 0;
  function text() {
    var L = lang(), T = TX[L];
    if (L === shownLang && box.firstChild) return;
    shownLang = L;
    box.setAttribute("lang", L); box.setAttribute("dir", L === "ar" ? "rtl" : "ltr");
    var bar = "";
    for (var i = 0; i < SEG; i++) bar += "<i" + (i >= SEG / 2 ? ' class="b"' : "") + "></i>";
    var pq = T.pq.split(" · "), pqh = "";
    for (var j = 0; j < pq.length; j++) pqh += (j ? "<i></i>" : "") + "<span>" + esc(pq[j]) + "</span>";
    box.innerHTML =
      '<button type="button" class="scp-x" aria-label="' + esc(T.close) + '">' + XICO + "</button>" +
      '<div class="scp-hero"><div class="scp-img" role="img" aria-label="Sectora 2027 · Global marketing campaign"></div><div class="scp-pq">' + pqh + "</div></div>" +
      '<div class="scp-in">' +
        '<div class="scp-l">' +
          '<p class="scp-eb"><i></i>' + esc(T.eb) + "</p>" +
          '<h2 id="scpT">' + title(T.t) + "</h2>" +
          '<p class="scp-p">' + esc(T.p) + "</p>" +
          '<div class="scp-burn"><div class="scp-bh"><span>' + esc(T.bl) + "</span><span>" + esc(day(L)) + "</span></div>" +
            '<div class="scp-num"><s>' + num(L, 50000000) + "</s><span>→</span><b>" + num(L, 25000000) + "</b><em>SECT</em></div>" +
            '<div class="scp-bar">' + bar + "</div>" +
            '<p class="scp-ln"><i></i><span class="scp-cd">' + clock(T) + "</span></p>" +
            "</div>" +
        "</div>" +
        '<div class="scp-r">' +
          '<p class="scp-lbl">' + esc(T.nl) + "</p>" +
          '<div class="scp-it"><em>01</em><div><div class="scp-ith"><b>' + esc(T.c1) + '</b><span class="scp-tag">' + esc(T.c1s) + "</span></div></div></div>" +
          '<div class="scp-it"><em>02</em><div><div class="scp-ith"><b>' + esc(T.c2) + '</b><span class="scp-tag">' + esc(T.c2s) + "</span></div>" +
            "<p>" + esc(T.c2p) + "</p>" +
            '<div class="scp-pc"><div>' + SHIELD + '<span class="scp-pt"><b>Sectora Shield</b><span>' + esc(T.sh) + "</span></span></div>" +
              "<div>" + LABS + '<span class="scp-pt"><b>Sectora Labs</b><span>' + esc(T.lb) + "</span></span></div></div>" +
          "</div></div>" +
        "</div>" +
        /* los dos recuadros juntos: en el ordenador lado a lado y del mismo tamano; en el movil cada uno bajo su bloque */
        '<div class="scp-two">' +
          '<a class="scp-btn scp-bb" href="' + URL_BURN + '" target="_blank" rel="noopener">' + FLAME + '<span class="scp-bt"><b>' + esc(T.bk) + "</b><span>" + esc(T.bb) + "</span></span>" + ARROW + "</a>" +
          '<a class="scp-btn scp-ui" href="' + URL_UI + '" target="_blank" rel="noopener">' + CHECK + '<span class="scp-bt"><b>' + esc(T.ui) + "</b><span>" + esc(T.ub) + "</span></span>" + ARROW + "</a>" +
        "</div>" +
        '<div class="scp-f">' +
          '<div class="scp-cta"><a class="scp-go" href="' + URL_BUY + '" target="_blank" rel="noopener">' + esc(T.go) + '</a><button type="button" class="scp-later">' + esc(T.later) + "</button></div>" +
        "</div>" +
      "</div>";
    box.querySelector(".scp-x").addEventListener("click", close);
    box.querySelector(".scp-later").addEventListener("click", close);
    var path = location.pathname;                          /* si ya esta en esa pagina, el boton solo cierra el aviso */
    if (/^\/burn(\/|\/index\.html)?$/.test(path)) here(".scp-bb");
    if (/^\/(explorer(\.html)?|sectorascan(\/|\/index\.html)?)$/.test(path)) here(".scp-ui");
  }
  function here(sel) { var a = box.querySelector(sel); if (a) a.addEventListener("click", function (e) { e.preventDefault(); close(); }); }
  function keys(e) {
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key !== "Tab") return;
    var f = box.querySelectorAll("a,button"), first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function relang() { if (box) { shownLang = ""; text(); fit(); } }
  /* mismo ajuste que el aviso de Shield: si la pantalla es baja se reduce entero para que quepa */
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
    var st = document.createElement("style"); st.id = "scpCss"; st.textContent = CSS; document.head.appendChild(st);
    bd = document.createElement("div"); bd.className = "scp-bd";
    bd.innerHTML = '<div class="scp" role="dialog" aria-modal="true" aria-labelledby="scpT" tabindex="-1"></div>';
    box = bd.firstChild;
    document.body.appendChild(bd);
    text();
    fit();
    window.addEventListener("resize", refit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);
    bd.addEventListener("click", function (e) { if (e.target === bd) close(); });
    document.addEventListener("keydown", keys);
    window.addEventListener("sectora:lang", relang);
    if (window.MutationObserver) {
      mo = new MutationObserver(function () { if (lang() !== shownLang) relang(); });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
    timer = setInterval(tick, 1000);
    lastFocus = document.activeElement;
    document.documentElement.style.overflow = "hidden";
    requestAnimationFrame(function () { bd.classList.add("on"); box.focus({ preventScroll: true }); });
  }
  function close() {
    if (closed) return; closed = true;
    document.removeEventListener("keydown", keys); window.removeEventListener("sectora:lang", relang); window.removeEventListener("resize", refit);
    if (mo) mo.disconnect();
    clearInterval(timer);
    bd.classList.remove("on"); document.documentElement.style.overflow = "";
    setTimeout(function () { if (bd.parentNode) bd.parentNode.removeChild(bd); var s = document.getElementById("scpCss"); if (s) s.remove(); }, 350);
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
