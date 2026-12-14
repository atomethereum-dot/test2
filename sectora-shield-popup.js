/* Sectora — aviso de Sectora Shield (fases de prueba finales 12/15, lanzamiento pronto, tecnologia NIST y migraciones).
 * Se usa en la principal, /staking, /dashboard, SectoraScan, /airdrop, /myairdrop y /security. Es un archivo aparte: no toca nada de la pagina,
 * de los contratos ni de la consola de staking. Sale una vez por visita, 1,5 s despues de que
 * termina la intro de la pagina; en /staking espera a que se cierre el aviso de Sectora Labs.
 * Se cierra con "Ahora no", la x, el fondo o Escape. Sigue el idioma de la pagina (14 idiomas).
 * ?shieldpopup=1 lo muestra siempre (para probar). */
(function () {
  "use strict";
  var KEY = "sectora.shieldPopup1";
  var FORCE = /[?&]shieldpopup=1/.test(location.search);
  try { if (sessionStorage.getItem(KEY) === "1" && !FORCE) return; } catch (e) {}

  var DONE = 12, TOTAL = 15;
  var IMG = "/images/shield-popup-2.jpg?v=1";
  var IMG_WIDE = "/images/shield-popup-wide.jpg?v=1"; /* solo en ordenador: la intro en alta resolucion */
  var URL_SHIELD = "/security/", URL_SCAN = "/sectorascan/";
  var PQ_LINE = "Protected by post-quantum security"; /* va en ingles, como la imagen de la intro */

  var TX = {
    en: { eb: "SectoraEVM · Last final test phases", t: "Post-quantum security: <b>12 of 15</b> final test phases completed.", p: "Sectora Shield, the engine of SectoraEVM, already runs on testnet and is in its last round of tests.",
      pl: "Final test phases", ln: "Launch · Coming soon", tl: "Post-quantum technology · NIST", k: ["Key exchange", "Digital signatures", "Hash-based signatures"], ml: "Migrations · Coming soon",
      m1: "Once the tests are complete, migrations will open.", m2: "Every cryptocurrency, large or small, that migrates to or is created on SectoraEVM, and every real-world asset that is tokenized, will be protected with post-quantum security.",
      go: "See Sectora Shield", later: "Not now", gd: "Follow the progress on SectoraScan", close: "Close" },
    es: { eb: "SectoraEVM · Últimas fases de prueba", t: "Seguridad poscuántica: <b>12 de 15</b> fases de prueba finales completadas.", p: "Sectora Shield, el motor de SectoraEVM, ya funciona en testnet y está en su última ronda de pruebas.",
      pl: "Fases de prueba finales", ln: "Lanzamiento · Pronto", tl: "Tecnología poscuántica · NIST", k: ["Intercambio de claves", "Firmas digitales", "Firmas basadas en hash"], ml: "Migraciones · Próximamente",
      m1: "Al completar las pruebas se abrirán las migraciones.", m2: "Todas las criptomonedas, grandes o pequeñas, que migren o se creen dentro de SectoraEVM, y todos los activos reales que se tokenicen, estarán protegidos con seguridad poscuántica.",
      go: "Ver Sectora Shield", later: "Ahora no", gd: "Seguir el avance en SectoraScan", close: "Cerrar" },
    pt: { eb: "SectoraEVM · Últimas fases de teste", t: "Segurança pós-quântica: <b>12 de 15</b> fases de testes finais concluídas.", p: "O Sectora Shield, motor da SectoraEVM, já funciona em testnet e está na última rodada de testes.",
      pl: "Fases de testes finais", ln: "Lançamento · Em breve", tl: "Tecnologia pós-quântica · NIST", k: ["Troca de chaves", "Assinaturas digitais", "Assinaturas baseadas em hash"], ml: "Migrações · Em breve",
      m1: "Quando os testes terminarem, as migrações serão abertas.", m2: "Todas as criptomoedas, grandes ou pequenas, que migrarem ou forem criadas na SectoraEVM, e todos os ativos reais tokenizados, estarão protegidos com segurança pós-quântica.",
      go: "Ver o Sectora Shield", later: "Agora não", gd: "Acompanhar o avanço no SectoraScan", close: "Fechar" },
    fr: { eb: "SectoraEVM · Dernières phases de test", t: "Sécurité post-quantique : <b>12 sur 15</b> phases de tests finaux terminées.", p: "Sectora Shield, le moteur de SectoraEVM, fonctionne déjà sur le testnet et en est à sa dernière série de tests.",
      pl: "Phases de tests finaux", ln: "Lancement · Bientôt", tl: "Technologie post-quantique · NIST", k: ["Échange de clés", "Signatures numériques", "Signatures basées sur le hachage"], ml: "Migrations · Bientôt",
      m1: "Une fois les tests terminés, les migrations seront ouvertes.", m2: "Toutes les cryptomonnaies, grandes ou petites, qui migrent vers SectoraEVM ou y sont créées, ainsi que tous les actifs réels tokenisés, seront protégés par une sécurité post-quantique.",
      go: "Voir Sectora Shield", later: "Plus tard", gd: "Suivre l’avancement sur SectoraScan", close: "Fermer" },
    de: { eb: "SectoraEVM · Letzte Testphasen", t: "Post-Quanten-Sicherheit: <b>12 von 15</b> finalen Testphasen abgeschlossen.", p: "Sectora Shield, die Engine von SectoraEVM, läuft bereits im Testnet und befindet sich in der letzten Testrunde.",
      pl: "Finale Testphasen", ln: "Start · Demnächst", tl: "Post-Quanten-Technologie · NIST", k: ["Schlüsselaustausch", "Digitale Signaturen", "Hash-basierte Signaturen"], ml: "Migrationen · Demnächst",
      m1: "Sobald die Tests abgeschlossen sind, öffnen die Migrationen.", m2: "Jede Kryptowährung, ob groß oder klein, die zu SectoraEVM migriert oder dort erstellt wird, und jeder tokenisierte Sachwert wird mit Post-Quanten-Sicherheit geschützt.",
      go: "Sectora Shield ansehen", later: "Nicht jetzt", gd: "Fortschritt auf SectoraScan verfolgen", close: "Schließen" },
    it: { eb: "SectoraEVM · Ultime fasi di test", t: "Sicurezza post-quantistica: <b>12 su 15</b> fasi di test finali completate.", p: "Sectora Shield, il motore di SectoraEVM, funziona già sulla testnet ed è all’ultimo ciclo di test.",
      pl: "Fasi di test finali", ln: "Lancio · Presto", tl: "Tecnologia post-quantistica · NIST", k: ["Scambio di chiavi", "Firme digitali", "Firme basate su hash"], ml: "Migrazioni · Presto",
      m1: "Al termine dei test si apriranno le migrazioni.", m2: "Tutte le criptovalute, grandi o piccole, che migrano su SectoraEVM o vi vengono create, e tutti gli asset reali tokenizzati, saranno protetti con sicurezza post-quantistica.",
      go: "Scopri Sectora Shield", later: "Non ora", gd: "Segui l’avanzamento su SectoraScan", close: "Chiudi" },
    ru: { eb: "SectoraEVM · Последние этапы тестов", t: "Постквантовая безопасность: <b>12 из 15</b> финальных этапов тестов пройдено.", p: "Sectora Shield, движок SectoraEVM, уже работает в тестнете и проходит последний этап тестов.",
      pl: "Финальные этапы тестов", ln: "Запуск · Скоро", tl: "Постквантовые технологии · NIST", k: ["Обмен ключами", "Цифровые подписи", "Подписи на основе хешей"], ml: "Миграции · Скоро",
      m1: "После завершения тестов откроются миграции.", m2: "Все криптовалюты, большие и маленькие, которые перейдут в SectoraEVM или будут созданы в ней, а также все токенизированные реальные активы будут защищены постквантовой безопасностью.",
      go: "Открыть Sectora Shield", later: "Не сейчас", gd: "Следить за прогрессом в SectoraScan", close: "Закрыть" },
    zh: { eb: "SectoraEVM · 最后的测试阶段", t: "后量子安全：<b>15 个最终测试阶段已完成 12 个</b>。", p: "Sectora Shield 是 SectoraEVM 的安全引擎，已在测试网运行，正处于最后一轮测试。",
      pl: "最终测试阶段", ln: "上线 · 即将推出", tl: "后量子技术 · NIST", k: ["密钥交换", "数字签名", "基于哈希的签名"], ml: "迁移 · 即将开放",
      m1: "测试完成后将开放迁移。", m2: "所有迁移到 SectoraEVM 或在其上创建的加密货币（无论大小），以及所有代币化的现实世界资产，都将受到后量子安全的保护。",
      go: "查看 Sectora Shield", later: "以后再说", gd: "在 SectoraScan 上关注进展", close: "关闭" },
    ja: { eb: "SectoraEVM · 最後のテスト段階", t: "ポスト量子セキュリティ：最終テスト段階 <b>15段階中12段階</b> を完了。", p: "SectoraEVM のエンジンである Sectora Shield は、すでにテストネットで稼働しており、最後のテスト段階にあります。",
      pl: "最終テスト段階", ln: "ローンチ · 近日", tl: "ポスト量子技術 · NIST", k: ["鍵交換", "デジタル署名", "ハッシュベース署名"], ml: "移行 · 近日開始",
      m1: "テスト完了後、移行の受付を開始します。", m2: "SectoraEVM に移行する、または SectoraEVM 上で作成されるすべての暗号資産（大小を問わず）と、トークン化されるすべての実物資産は、ポスト量子セキュリティで保護されます。",
      go: "Sectora Shield を見る", later: "後で", gd: "SectoraScan で進捗を見る", close: "閉じる" },
    ko: { eb: "SectoraEVM · 마지막 테스트 단계", t: "포스트 양자 보안: 최종 테스트 단계 <b>15단계 중 12단계</b> 완료.", p: "SectoraEVM의 엔진인 Sectora Shield는 이미 테스트넷에서 작동 중이며 마지막 테스트 단계에 있습니다.",
      pl: "최종 테스트 단계", ln: "출시 · 곧", tl: "포스트 양자 기술 · NIST", k: ["키 교환", "디지털 서명", "해시 기반 서명"], ml: "마이그레이션 · 곧 시작",
      m1: "테스트가 완료되면 마이그레이션이 열립니다.", m2: "SectoraEVM으로 이전하거나 SectoraEVM에서 생성되는 모든 암호화폐(규모와 관계없이)와 토큰화되는 모든 실물 자산은 포스트 양자 보안으로 보호됩니다.",
      go: "Sectora Shield 보기", later: "나중에", gd: "SectoraScan에서 진행 상황 보기", close: "닫기" },
    ar: { eb: "SectoraEVM · المراحل الأخيرة من الاختبارات", t: "أمان ما بعد الكم: اكتمال <b>12 من 15</b> مرحلة من الاختبارات النهائية.", p: "يعمل Sectora Shield، محرك SectoraEVM، بالفعل على الشبكة التجريبية وهو في جولته الأخيرة من الاختبارات.",
      pl: "مراحل الاختبارات النهائية", ln: "الإطلاق · قريبًا", tl: "تقنية ما بعد الكم · NIST", k: ["تبادل المفاتيح", "التوقيعات الرقمية", "توقيعات قائمة على التجزئة"], ml: "الترحيل · قريبًا",
      m1: "عند اكتمال الاختبارات سيُفتح باب الترحيل.", m2: "ستكون جميع العملات المشفرة، الكبيرة والصغيرة، التي تنتقل إلى SectoraEVM أو تُنشأ عليها، وجميع الأصول الحقيقية التي تُرمَّز، محمية بأمان ما بعد الكم.",
      go: "عرض Sectora Shield", later: "ليس الآن", gd: "تابع التقدم على SectoraScan", close: "إغلاق" },
    hi: { eb: "SectoraEVM · अंतिम परीक्षण चरण", t: "पोस्ट-क्वांटम सुरक्षा: <b>15 में से 12</b> अंतिम परीक्षण चरण पूरे।", p: "Sectora Shield, SectoraEVM का इंजन, पहले से टेस्टनेट पर चल रहा है और परीक्षणों के अंतिम दौर में है।",
      pl: "अंतिम परीक्षण चरण", ln: "लॉन्च · जल्द", tl: "पोस्ट-क्वांटम तकनीक · NIST", k: ["की एक्सचेंज", "डिजिटल हस्ताक्षर", "हैश-आधारित हस्ताक्षर"], ml: "माइग्रेशन · जल्द",
      m1: "परीक्षण पूरे होने पर माइग्रेशन खुलेंगे।", m2: "SectoraEVM पर माइग्रेट होने वाली या उस पर बनने वाली हर क्रिप्टोकरेंसी, बड़ी हो या छोटी, और टोकनाइज़ होने वाली हर वास्तविक संपत्ति पोस्ट-क्वांटम सुरक्षा से सुरक्षित रहेगी।",
      go: "Sectora Shield देखें", later: "अभी नहीं", gd: "SectoraScan पर प्रगति देखें", close: "बंद करें" },
    tr: { eb: "SectoraEVM · Son test aşamaları", t: "Kuantum sonrası güvenlik: <b>15 son test aşamasından 12’si</b> tamamlandı.", p: "SectoraEVM’in motoru Sectora Shield, testnet’te çalışıyor ve son test turunda.",
      pl: "Son test aşamaları", ln: "Lansman · Yakında", tl: "Kuantum sonrası teknoloji · NIST", k: ["Anahtar değişimi", "Dijital imzalar", "Hash tabanlı imzalar"], ml: "Geçişler · Yakında",
      m1: "Testler tamamlandığında geçişler açılacak.", m2: "SectoraEVM’e geçen ya da SectoraEVM’de oluşturulan büyük veya küçük tüm kripto paralar ve tokenize edilen tüm gerçek varlıklar kuantum sonrası güvenlikle korunacak.",
      go: "Sectora Shield’ı gör", later: "Şimdi değil", gd: "İlerlemeyi SectoraScan’de takip et", close: "Kapat" },
    vi: { eb: "SectoraEVM · Các giai đoạn kiểm thử cuối", t: "Bảo mật hậu lượng tử: đã hoàn tất <b>12/15</b> giai đoạn kiểm thử cuối.", p: "Sectora Shield, động cơ của SectoraEVM, đã chạy trên testnet và đang ở vòng kiểm thử cuối cùng.",
      pl: "Giai đoạn kiểm thử cuối", ln: "Ra mắt · Sắp tới", tl: "Công nghệ hậu lượng tử · NIST", k: ["Trao đổi khóa", "Chữ ký số", "Chữ ký dựa trên hàm băm"], ml: "Di chuyển · Sắp mở",
      m1: "Khi hoàn tất kiểm thử, việc di chuyển sẽ được mở.", m2: "Mọi đồng tiền mã hóa, lớn hay nhỏ, chuyển sang hoặc được tạo trên SectoraEVM, cùng mọi tài sản thực được token hóa, sẽ được bảo vệ bằng bảo mật hậu lượng tử.",
      go: "Xem Sectora Shield", later: "Để sau", gd: "Theo dõi tiến độ trên SectoraScan", close: "Đóng" }
  };
  var TECH = [["ML-KEM", "FIPS 203"], ["ML-DSA", "FIPS 204"], ["SLH-DSA", "FIPS 205"]];

  var CSS =
    ".ssp-bd{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.6);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);opacity:0;transition:opacity .3s ease}" +
    ".ssp-bd.on{opacity:1}" +
    ".ssp{position:relative;width:min(372px,100%);max-height:calc(100dvh - 32px);overflow:auto;overscroll-behavior:contain;scrollbar-width:none;box-sizing:border-box;background:#000;color:#fff;border-radius:16px;box-shadow:0 0 0 1px rgba(255,255,255,.08),0 24px 64px rgba(0,0,0,.7);font-family:'IBM Plex Sans',system-ui,-apple-system,'Segoe UI',sans-serif;font-weight:400;-webkit-font-smoothing:antialiased;text-align:start;line-height:normal;letter-spacing:normal;transform:translateY(10px) scale(.97);transition:transform .4s cubic-bezier(.2,.9,.25,1.05)}" +
    ".ssp::-webkit-scrollbar{display:none}.ssp:focus{outline:none}.ssp-bd.on .ssp{transform:none}.ssp *{box-sizing:border-box}" +
    ".ssp-hero{position:relative}" +
    ".ssp-img{aspect-ratio:2/1;background:#000 url(" + IMG + ") center/auto 100% no-repeat;border-radius:16px 16px 0 0;" +
      "-webkit-mask-image:linear-gradient(#000 84%,transparent);mask-image:linear-gradient(#000 84%,transparent)}" +
    ".ssp-pq{position:absolute;left:0;right:0;top:86%;display:flex;align-items:center;justify-content:center;gap:6px;direction:ltr;font-family:'IBM Plex Mono',ui-monospace,monospace;font-weight:500;font-size:9.5px;letter-spacing:.18em;text-transform:uppercase;color:#9cc0ff}" +
    ".ssp-pq svg{width:11px;height:11px;flex:none;color:#3d86ff}" +
    ".ssp-x{position:absolute;top:10px;right:10px;z-index:2;width:26px;height:26px;border-radius:50%;border:0;padding:0;display:grid;place-items:center;background:rgba(0,0,0,.45);color:rgba(255,255,255,.75);cursor:pointer;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}" +
    ".ssp-x:hover{color:#fff;background:rgba(0,0,0,.65)}.ssp-x svg{width:10px;height:10px}[dir=rtl] .ssp-x{right:auto;left:10px}" +
    ".ssp-in{padding:10px 20px 16px}" +
    ".ssp-eb{display:flex;align-items:center;gap:7px;margin:0;font-family:'IBM Plex Mono',ui-monospace,monospace;font-weight:500;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.66)}" +
    ".ssp-eb i{width:6px;height:6px;border-radius:50%;background:#f5a524;flex:none}" +
    ".ssp h2{margin:8px 0 0;padding:0;font-family:inherit;font-size:20.5px;line-height:1.27;font-weight:400;letter-spacing:-.01em;color:#fff;text-transform:none;overflow-wrap:anywhere}" +
    ".ssp h2 b{font-weight:600;color:#5b9bff}" +
    ".ssp-p{margin:7px 0 0;font-size:13.5px;line-height:1.5;font-weight:400;color:rgba(255,255,255,.74)}" +
    ".ssp-prog{margin-top:13px}" +
    ".ssp-ph{display:flex;justify-content:space-between;align-items:baseline;font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:10px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.62)}" +
    ".ssp-ph span:last-child{direction:ltr;letter-spacing:.04em;color:#fff;font-size:13px;font-weight:600}" +
    ".ssp-bar{display:grid;grid-template-columns:repeat(" + TOTAL + ",1fr);gap:3px;margin-top:6px;direction:ltr}" +
    ".ssp-bar i{display:block;height:3px;border-radius:2px;background:rgba(255,255,255,.12)}.ssp-bar i.ok{background:#3d86ff}" +
    ".ssp-ln{display:flex;align-items:center;gap:7px;margin:9px 0 0;font-family:'IBM Plex Mono',ui-monospace,monospace;font-weight:500;font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:#5b9bff}" +
    ".ssp-ln i{width:6px;height:6px;border-radius:50%;background:#3d86ff;box-shadow:0 0 0 3px rgba(61,134,255,.18);flex:none}" +
    ".ssp-lbl{margin:13px 0 0;font-family:'IBM Plex Mono',ui-monospace,monospace;font-weight:500;font-size:10px;line-height:1.4;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.62)}" +
    ".ssp-tech{display:grid;grid-template-columns:repeat(3,1fr);margin-top:7px;border-top:1px solid rgba(255,255,255,.08);border-bottom:1px solid rgba(255,255,255,.08)}" +
    ".ssp-tech div{padding:8px 0;padding-inline-start:9px}.ssp-tech div:first-child{padding-inline-start:0}" +
    ".ssp-tech div+div{border-inline-start:1px solid rgba(255,255,255,.08)}" +
    ".ssp-tech b{display:block;font-size:13px;font-weight:600;letter-spacing:.01em;color:#fff}" +
    ".ssp-tech em{display:block;margin-top:1px;font-style:normal;font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:9.5px;font-weight:500;letter-spacing:.06em;color:#5b9bff}" +
    ".ssp-tech span{display:block;margin-top:2px;padding-inline-end:5px;font-size:11px;line-height:1.35;font-weight:400;color:rgba(255,255,255,.66)}" +
    ".ssp-mig{margin-top:13px}.ssp-mig .ssp-lbl{margin:0;color:#5b9bff}" +
    ".ssp-mig p.ssp-m{margin:6px 0 0;font-size:13px;line-height:1.5;font-weight:400;color:rgba(255,255,255,.7)}.ssp-mig p.ssp-m span{color:#fff}" +
    ".ssp-cta{display:flex;gap:8px;margin-top:15px}" +
    ".ssp-cta a,.ssp-cta button{display:inline-flex;align-items:center;justify-content:center;min-height:42px;padding:0 12px;border-radius:10px;font:inherit;font-size:14px;font-weight:600;line-height:1.2;text-align:center;text-decoration:none;cursor:pointer}" +
    ".ssp-go{flex:1.4 1 0;background:#1569ff;color:#fff;border:0}.ssp-go:hover{background:#0f57db;color:#fff}" +
    ".ssp-later{flex:1 1 0;background:transparent;color:rgba(255,255,255,.78);border:1px solid rgba(255,255,255,.16)}.ssp-later:hover{border-color:rgba(255,255,255,.45);color:#fff}" +
    ".ssp-gd{display:block;margin-top:10px;text-align:center;font-size:12px;font-weight:400;color:rgba(255,255,255,.62);text-decoration:none}.ssp-gd:hover{color:#9cc0ff}" +
    "[lang=zh] .ssp-eb,[lang=ja] .ssp-eb,[lang=ko] .ssp-eb,[lang=ar] .ssp-eb,[lang=hi] .ssp-eb,[lang=zh] .ssp-lbl,[lang=ja] .ssp-lbl,[lang=ko] .ssp-lbl,[lang=ar] .ssp-lbl,[lang=hi] .ssp-lbl,[lang=zh] .ssp-ln,[lang=ja] .ssp-ln,[lang=ko] .ssp-ln,[lang=ar] .ssp-ln,[lang=hi] .ssp-ln{letter-spacing:.04em}" +
    "[lang=zh] .ssp,[lang=ja] .ssp,[lang=ko] .ssp,[lang=hi] .ssp,[lang=ar] .ssp{font-weight:400}" +
    /* moviles pequenos y pantallas bajas: todo un poco mas compacto para que quepa sin desplazarse */
    "@media (max-width:360px){.ssp-in{padding:8px 15px 13px}.ssp h2{font-size:18.5px}.ssp-p,.ssp-mig p.ssp-m{font-size:12.5px}.ssp-tech span{font-size:10.5px}.ssp-pq{font-size:7.5px;letter-spacing:.14em}}" +
    "@media (max-height:820px){.ssp-img{aspect-ratio:7/3}.ssp-in{padding-top:8px}.ssp-prog{margin-top:10px}.ssp-lbl{margin-top:11px}.ssp-mig{margin-top:10px}.ssp-cta{margin-top:12px}.ssp-gd{margin-top:8px}}" +
    "@media (max-height:620px){.ssp-img{aspect-ratio:3/1}.ssp-pq{font-size:7.5px;letter-spacing:.14em}.ssp-in{padding-bottom:10px}.ssp-cta{margin-top:10px}.ssp-gd{margin-top:6px}}" +
    "@media (max-width:300px){.ssp-cta{flex-direction:column}.ssp-go,.ssp-later{flex:none;width:100%}}" +
    /* ordenador: mas grande, en dos columnas, con la imagen de la intro en alta resolucion y letra algo mas gruesa.
       Es el mismo diseno en todas las pantallas de ordenador; si la pantalla es baja, fit() lo reduce entero para que quepa.
       En el movil y la tablet no cambia nada: todo esto solo aplica desde 900 px de ancho. */
    "@media (min-width:900px) and (min-height:480px){" +
      /* sin desenfoque del fondo: con la pagina animada detras bajaba a la mitad los cuadros por segundo */
      ".ssp-bd{background:rgba(0,0,0,.8);-webkit-backdrop-filter:none;backdrop-filter:none}" +
      ".ssp-x{-webkit-backdrop-filter:none;backdrop-filter:none}" +
      ".ssp{width:min(820px,100%);border-radius:20px;font-weight:400;box-shadow:0 0 0 1px rgba(255,255,255,.09),0 0 90px rgba(21,105,255,.14),0 40px 100px rgba(0,0,0,.75)}" +
      ".ssp-img{aspect-ratio:16/5;background:#000 url(" + IMG_WIDE + ") center/auto 100% no-repeat;border-radius:20px 20px 0 0;-webkit-mask-image:none;mask-image:none}" +
      ".ssp-pq{position:static;margin-top:6px;gap:9px;font-size:11px;letter-spacing:.24em}.ssp-pq svg{width:14px;height:14px}" +
      ".ssp-x{top:14px;right:14px;width:34px;height:34px}.ssp-x svg{width:12px;height:12px}[dir=rtl] .ssp-x{right:auto;left:14px}" +
      ".ssp-in{display:grid;grid-template-columns:1fr 1.08fr;column-gap:44px;align-items:stretch;padding:18px 40px 22px}" +
      ".ssp-l{display:flex;flex-direction:column}" +
      ".ssp-eb{font-size:11px;letter-spacing:.18em;gap:9px}.ssp-eb i{width:6px;height:6px}" +
      ".ssp h2{margin-top:12px;font-size:29px;line-height:1.22;font-weight:400}.ssp h2 b{font-weight:600;white-space:nowrap}" +
      ".ssp-p{margin-top:10px;font-size:15px;line-height:1.6;font-weight:400;color:rgba(255,255,255,.66)}" +
      ".ssp-prog{margin-top:auto;padding-top:16px}.ssp-ph{font-size:11px}.ssp-ph span:last-child{font-size:15px}.ssp-ln{margin-top:12px;font-size:12px;gap:9px}.ssp-bar{gap:4px;margin-top:9px}.ssp-bar i{height:3px}" +
      ".ssp-lbl{margin-top:22px;font-size:11px;letter-spacing:.16em}.ssp-r>.ssp-lbl:first-child{margin-top:2px}" +
      ".ssp-tech{margin-top:10px}.ssp-tech div{padding:13px 0;padding-inline-start:14px}" +
      ".ssp-tech b{font-size:15px;font-weight:500}.ssp-tech em{margin-top:3px;font-size:10.5px}.ssp-tech span{margin-top:4px;font-size:12.5px;font-weight:400}" +
      ".ssp-mig{margin-top:18px}.ssp-mig .ssp-lbl{margin-top:0}.ssp-mig p.ssp-m{margin-top:8px;font-size:14.5px;line-height:1.6;font-weight:400;color:rgba(255,255,255,.62)}" +
      ".ssp-f{grid-column:1/-1;display:flex;align-items:center;gap:28px;margin-top:18px;padding-top:18px;border-top:1px solid rgba(255,255,255,.08)}" +
      ".ssp-cta{flex:0 1 440px;margin-top:0;gap:10px}" +
      ".ssp-cta a,.ssp-cta button{min-height:46px;padding:0 22px;border-radius:11px;font-size:15px;font-weight:500}" +
      ".ssp-gd{margin:0;margin-inline-start:auto;font-size:13px;font-weight:400}" +
    "}" +
    "@media (prefers-reduced-motion:reduce){.ssp-bd,.ssp{transition:none}}";

  var XICO = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  var SHIELD = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5 2.8 3.5v4.1c0 3.2 2.2 5.9 5.2 6.9 3-1 5.2-3.7 5.2-6.9V3.5L8 1.5Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="m5.8 8 1.6 1.6 2.9-3.1" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function lang() {
    var l = (window.SectoraStakeLang && window.SectoraStakeLang()) || document.documentElement.lang || "en";
    l = String(l).slice(0, 2).toLowerCase();
    return TX[l] ? l : "en";
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  /* el titular trae <b>…</b> en su propia traduccion (texto fijo de este archivo): se escapa todo y se devuelve solo <b> */
  function title(s) { return esc(s).replace(/&lt;b&gt;/g, "<b>").replace(/&lt;\/b&gt;/g, "</b>"); }

  var bd, box, lastFocus = null, closed = false, shownLang = "", mo = null;
  function text() {
    var L = lang(), T = TX[L];
    if (L === shownLang && box.firstChild) return;
    shownLang = L;
    box.setAttribute("lang", L); box.setAttribute("dir", L === "ar" ? "rtl" : "ltr");
    var bar = "";
    for (var i = 0; i < TOTAL; i++) bar += '<i class="' + (i < DONE ? "ok" : "") + '"></i>';
    var tech = "";
    for (var j = 0; j < TECH.length; j++) tech += "<div><b>" + TECH[j][0] + "</b><em>" + TECH[j][1] + "</em><span>" + esc(T.k[j]) + "</span></div>";
    box.innerHTML =
      '<button type="button" class="ssp-x" aria-label="' + esc(T.close) + '">' + XICO + "</button>" +
      '<div class="ssp-hero"><div class="ssp-img" role="img" aria-label="Sectora Shield. Don\'t trust. Verify."></div><div class="ssp-pq">' + SHIELD + esc(PQ_LINE) + "</div></div>" +
      '<div class="ssp-in">' +
        '<div class="ssp-l">' +
          '<p class="ssp-eb"><i></i>' + esc(T.eb) + "</p>" +
          '<h2 id="sspT">' + title(T.t) + "</h2>" +
          '<p class="ssp-p">' + esc(T.p) + "</p>" +
          '<div class="ssp-prog"><div class="ssp-ph"><span>' + esc(T.pl) + "</span><span>" + DONE + " / " + TOTAL + '</span></div><div class="ssp-bar">' + bar + '</div><p class="ssp-ln"><i></i>' + esc(T.ln) + "</p></div>" +
        "</div>" +
        '<div class="ssp-r">' +
          '<p class="ssp-lbl">' + esc(T.tl) + '</p><div class="ssp-tech">' + tech + "</div>" +
          '<div class="ssp-mig"><p class="ssp-lbl">' + esc(T.ml) + '</p><p class="ssp-m">' + esc(T.m1) + " <span>" + esc(T.m2) + "</span></p></div>" +
        "</div>" +
        '<div class="ssp-f">' +
          '<div class="ssp-cta"><a class="ssp-go" href="' + URL_SHIELD + '" target="_blank" rel="noopener">' + esc(T.go) + '</a><button type="button" class="ssp-later">' + esc(T.later) + "</button></div>" +
          '<a class="ssp-gd" href="' + URL_SCAN + '" target="_blank" rel="noopener">' + esc(T.gd) + " →</a>" +
        "</div>" +
      "</div>";
    box.querySelector(".ssp-x").addEventListener("click", close);
    box.querySelector(".ssp-later").addEventListener("click", close);
    var path = location.pathname;
    if (/^\/security(\/|\/index\.html)?$/.test(path)) here(".ssp-go");
    if (/^\/(explorer(\.html)?|sectorascan(\/|\/index\.html)?)$/.test(path)) here(".ssp-gd");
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
  /* el diseno es siempre el mismo; si la pantalla es baja (portatiles con barras del navegador, moviles
     pequenos), se reduce entero con zoom para que quepa en la pantalla sin cortarse ni desplazarse.
     En el movil se reduce como mucho al 75 %; si aun asi no cabe, se desplaza por dentro. */
  var DESK = "(min-width:900px) and (min-height:480px)", fitRaf = 0;
  var CAN_ZOOM = !!(window.CSS && window.CSS.supports && window.CSS.supports("zoom", "0.9")); /* window.CSS: aqui CSS es el texto de estilos */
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
    if (h * z > avail) box.style.maxHeight = Math.floor(avail / z) + "px";   /* pantalla muy baja: se desplaza */
  }
  function refit() { if (window.cancelAnimationFrame) cancelAnimationFrame(fitRaf); fitRaf = requestAnimationFrame(fit); }
  function open() {
    try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
    var st = document.createElement("style"); st.id = "sspCss"; st.textContent = CSS; document.head.appendChild(st);
    bd = document.createElement("div"); bd.className = "ssp-bd";
    bd.innerHTML = '<div class="ssp" role="dialog" aria-modal="true" aria-labelledby="sspT" tabindex="-1"></div>';
    box = bd.firstChild;
    document.body.appendChild(bd);
    text();
    fit();
    window.addEventListener("resize", refit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);
    bd.addEventListener("click", function (e) { if (e.target === bd) close(); });
    document.addEventListener("keydown", keys);
    window.addEventListener("sectora:lang", relang);                     /* /staking */
    if (window.MutationObserver) {                                       /* pagina principal */
      mo = new MutationObserver(function () { if (lang() !== shownLang) relang(); });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
    lastFocus = document.activeElement;
    document.documentElement.style.overflow = "hidden";
    requestAnimationFrame(function () { bd.classList.add("on"); box.focus({ preventScroll: true }); });
  }
  function close() {
    if (closed) return; closed = true;
    document.removeEventListener("keydown", keys); window.removeEventListener("sectora:lang", relang); window.removeEventListener("resize", refit);
    if (mo) mo.disconnect();
    bd.classList.remove("on"); document.documentElement.style.overflow = "";
    setTimeout(function () { if (bd.parentNode) bd.parentNode.removeChild(bd); var s = document.getElementById("sspCss"); if (s) s.remove(); }, 350);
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
  /* espera a que termine la intro de la pagina (#intro, #hni, #aint, #scanIntro, #shIntro); en /staking, ademas,
     a que se cierre el aviso de Sectora Labs (.slp-bd), para que nunca salgan dos a la vez */
  function start() {
    var waited = 0;
    (function wait() {
      var busy = introBusy();
      if (busy && waited < 12000) { waited += 250; setTimeout(wait, 250); return; }
      setTimeout(function labs() {
        if (document.querySelector(".slp-bd")) { setTimeout(labs, 400); return; }
        setTimeout(function () { if (!document.querySelector(".slp-bd")) open(); else labs(); }, 700);
      }, 1500);
    })();
  }
  if (document.readyState !== "loading") start(); else document.addEventListener("DOMContentLoaded", start);
})();
