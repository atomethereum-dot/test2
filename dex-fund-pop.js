/* Sectora DEX · aviso "Deposita en 3 pasos" (fondeo), pensado para quien nunca uso cripto.
   Sale una sola vez por persona (localStorage "sx:pop:fund1") la primera vez que entra a la terminal del DEX
   (sin la portada), despues de la intro y sin chocar con otro aviso.
   Perpetuos = red Arbitrum: USDC (no USDC.e) desde 5 USDC + unos $1 de ETH para la comision de red.
   Casos comunes: ETH en Ethereum, USDC en un exchange, comprar $SECT (red Ethereum, USDT + unos $5 de ETH).
   "Depositar USDC" abre el deposito de Perps (o la conexion de wallet). ?fundpop=1 lo fuerza. */
(function () {
  var d = document, de = d.documentElement, KEY = "sx:pop:fund1";
  var FORCE = /[?&]fundpop=1/.test(location.search);
  try { if (window.self !== window.top) return; } catch (e) { return; }
  try { if (!FORCE && localStorage.getItem(KEY)) return; } catch (e) { return; }
  var still = false; try { still = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  var TX = {
    en: {"eb": "Before your first trade", "h": "Deposit in <b>3 steps.</b>", "lead": "To trade perpetuals, your money must be on the <b>Arbitrum</b> network. Not on Ethereum.", "wal": "Your wallet", "acc": "Trading account", "min1": "≈ 1 min", "s1": "Have this in your wallet, on the Arbitrum network:", "c1": "USDC · min. 5", "c2": "ETH · about $1", "s1n": "The ETH pays the network fee. Regular USDC, not USDC.e.", "s2": "Tap <b>Deposit USDC</b> and confirm.", "s3": "In about 1 minute you can trade.", "ct": "Different situation?", "a1": "<b>ETH on Ethereum?</b> Move it to Arbitrum with the Sectora wallet:", "a2": "<b>USDC on an exchange?</b> Withdraw it on the <b>Arbitrum One</b> network, with about $1 of ETH.", "a3": "<b>Buying $SECT?</b> That is on the Ethereum network: USDT + about $5 of ETH.", "wn": "Only deposit with the <b>Deposit USDC</b> button, from your own wallet. Never send money by hand to another address.", "cta": "Deposit USDC", "ok": "Got it", "cl": "Close", "aria": "How to deposit on Sectora DEX in 3 steps", "hl": "Works the same as Hyperliquid: same deposit through Arbitrum."},
    es: {"eb": "Antes de tu primera operación", "h": "Deposita en <b>3 pasos.</b>", "lead": "Para operar perpetuos, tu dinero tiene que estar en la red <b>Arbitrum</b>. No en Ethereum.", "wal": "Tu wallet", "acc": "Cuenta de trading", "min1": "≈ 1 min", "s1": "Ten esto en tu wallet, en la red Arbitrum:", "c1": "USDC · mín. 5", "c2": "ETH · unos $1", "s1n": "El ETH paga la comisión de red. USDC normal, no USDC.e.", "s2": "Pulsa <b>Depositar USDC</b> y confirma.", "s3": "En 1 minuto ya puedes operar.", "ct": "¿Tu caso es otro?", "a1": "<b>¿ETH en Ethereum?</b> Pásalo a Arbitrum con la wallet de Sectora:", "a2": "<b>¿USDC en un exchange?</b> Retíralo por la red <b>Arbitrum One</b>, junto con unos $1 de ETH.", "a3": "<b>¿Comprar $SECT?</b> Es en la red Ethereum: USDT + unos $5 de ETH.", "wn": "Deposita solo con el botón <b>Depositar USDC</b>, desde tu propia wallet. Nunca envíes dinero a mano a otra dirección.", "cta": "Depositar USDC", "ok": "Entendido", "cl": "Cerrar", "aria": "Cómo depositar en Sectora DEX en 3 pasos", "hl": "Funciona igual que Hyperliquid: mismo depósito por Arbitrum."},
    pt: {"eb": "Antes da sua primeira operação", "h": "Deposite em <b>3 passos.</b>", "lead": "Para negociar perpétuos, seu dinheiro precisa estar na rede <b>Arbitrum</b>. Não na Ethereum.", "wal": "Sua carteira", "acc": "Conta de trading", "min1": "≈ 1 min", "s1": "Tenha isto na sua carteira, na rede Arbitrum:", "c1": "USDC · mín. 5", "c2": "ETH · cerca de $1", "s1n": "O ETH paga a taxa de rede. USDC normal, não USDC.e.", "s2": "Toque em <b>Depositar USDC</b> e confirme.", "s3": "Em 1 minuto você já pode operar.", "ct": "Seu caso é outro?", "a1": "<b>ETH na Ethereum?</b> Leve para a Arbitrum com a carteira Sectora:", "a2": "<b>USDC numa exchange?</b> Saque pela rede <b>Arbitrum One</b>, com cerca de $1 de ETH.", "a3": "<b>Comprar $SECT?</b> É na rede Ethereum: USDT + cerca de $5 de ETH.", "wn": "Deposite só pelo botão <b>Depositar USDC</b>, da sua própria carteira. Nunca envie dinheiro manualmente para outro endereço.", "cta": "Depositar USDC", "ok": "Entendi", "cl": "Fechar", "aria": "Como depositar na Sectora DEX em 3 passos", "hl": "Funciona igual à Hyperliquid: mesmo depósito pela Arbitrum."},
    fr: {"eb": "Avant votre premier trade", "h": "Déposez en <b>3 étapes.</b>", "lead": "Pour trader les perpétuels, votre argent doit être sur le réseau <b>Arbitrum</b>. Pas sur Ethereum.", "wal": "Votre portefeuille", "acc": "Compte de trading", "min1": "≈ 1 min", "s1": "Ayez ceci dans votre portefeuille, sur le réseau Arbitrum :", "c1": "USDC · min. 5", "c2": "ETH · environ 1 $", "s1n": "L’ETH paie les frais de réseau. De l’USDC classique, pas de l’USDC.e.", "s2": "Touchez <b>Déposer des USDC</b> et confirmez.", "s3": "En 1 minute environ, vous pouvez trader.", "ct": "Un autre cas ?", "a1": "<b>De l’ETH sur Ethereum ?</b> Transférez-le vers Arbitrum avec le portefeuille Sectora :", "a2": "<b>Des USDC sur un exchange ?</b> Retirez-les via le réseau <b>Arbitrum One</b>, avec environ 1 $ d’ETH.", "a3": "<b>Acheter du $SECT ?</b> C’est sur le réseau Ethereum : USDT + environ 5 $ d’ETH.", "wn": "Déposez uniquement avec le bouton <b>Déposer des USDC</b>, depuis votre propre portefeuille. N’envoyez jamais d’argent à la main vers une autre adresse.", "cta": "Déposer des USDC", "ok": "Compris", "cl": "Fermer", "aria": "Comment déposer sur Sectora DEX en 3 étapes", "hl": "Fonctionne comme Hyperliquid : même dépôt via Arbitrum."},
    de: {"eb": "Vor Ihrem ersten Trade", "h": "Einzahlen in <b>3 Schritten.</b>", "lead": "Für Perpetuals muss Ihr Geld im <b>Arbitrum</b>-Netzwerk sein. Nicht auf Ethereum.", "wal": "Ihre Wallet", "acc": "Trading-Konto", "min1": "≈ 1 Min.", "s1": "Halten Sie dies in Ihrer Wallet bereit, im Arbitrum-Netzwerk:", "c1": "USDC · mind. 5", "c2": "ETH · ca. 1 $", "s1n": "Das ETH zahlt die Netzwerkgebühr. Normales USDC, nicht USDC.e.", "s2": "Tippen Sie auf <b>USDC einzahlen</b> und bestätigen Sie.", "s3": "Nach etwa 1 Minute können Sie handeln.", "ct": "Anderer Fall?", "a1": "<b>ETH auf Ethereum?</b> Übertragen Sie es mit der Sectora-Wallet zu Arbitrum:", "a2": "<b>USDC auf einer Börse?</b> Auszahlen über das Netzwerk <b>Arbitrum One</b>, mit ca. 1 $ in ETH.", "a3": "<b>$SECT kaufen?</b> Das läuft im Ethereum-Netzwerk: USDT + ca. 5 $ in ETH.", "wn": "Zahlen Sie nur über den Button <b>USDC einzahlen</b> ein, aus Ihrer eigenen Wallet. Senden Sie nie manuell Geld an eine andere Adresse.", "cta": "USDC einzahlen", "ok": "Verstanden", "cl": "Schließen", "aria": "So zahlen Sie in 3 Schritten auf Sectora DEX ein", "hl": "Funktioniert wie Hyperliquid: gleiche Einzahlung über Arbitrum."},
    it: {"eb": "Prima della tua prima operazione", "h": "Deposita in <b>3 passi.</b>", "lead": "Per fare trading sui perpetui, i tuoi soldi devono essere sulla rete <b>Arbitrum</b>. Non su Ethereum.", "wal": "Il tuo wallet", "acc": "Conto di trading", "min1": "≈ 1 min", "s1": "Tieni questo nel tuo wallet, sulla rete Arbitrum:", "c1": "USDC · min. 5", "c2": "ETH · circa 1 $", "s1n": "L’ETH paga la commissione di rete. USDC normale, non USDC.e.", "s2": "Tocca <b>Deposita USDC</b> e conferma.", "s3": "In circa 1 minuto puoi fare trading.", "ct": "Il tuo caso è diverso?", "a1": "<b>ETH su Ethereum?</b> Spostalo su Arbitrum con il wallet Sectora:", "a2": "<b>USDC su un exchange?</b> Prelevali sulla rete <b>Arbitrum One</b>, con circa 1 $ di ETH.", "a3": "<b>Vuoi comprare $SECT?</b> È sulla rete Ethereum: USDT + circa 5 $ di ETH.", "wn": "Deposita solo con il pulsante <b>Deposita USDC</b>, dal tuo wallet. Non inviare mai denaro a mano a un altro indirizzo.", "cta": "Deposita USDC", "ok": "Ho capito", "cl": "Chiudi", "aria": "Come depositare su Sectora DEX in 3 passi", "hl": "Funziona come Hyperliquid: stesso deposito tramite Arbitrum."},
    ru: {"eb": "Перед первой сделкой", "h": "Пополнение в <b>3 шага.</b>", "lead": "Для торговли фьючерсами деньги должны быть в сети <b>Arbitrum</b>. Не в Ethereum.", "wal": "Ваш кошелёк", "acc": "Торговый счёт", "min1": "≈ 1 мин", "s1": "Держите в кошельке, в сети Arbitrum:", "c1": "USDC · мин. 5", "c2": "ETH · около $1", "s1n": "ETH оплачивает комиссию сети. Обычный USDC, не USDC.e.", "s2": "Нажмите <b>Внести USDC</b> и подтвердите.", "s3": "Примерно через 1 минуту можно торговать.", "ct": "Другой случай?", "a1": "<b>ETH в Ethereum?</b> Переведите его в Arbitrum через кошелёк Sectora:", "a2": "<b>USDC на бирже?</b> Выведите их через сеть <b>Arbitrum One</b> вместе с ETH примерно на $1.", "a3": "<b>Хотите купить $SECT?</b> Это в сети Ethereum: USDT + ETH примерно на $5.", "wn": "Пополняйте только кнопкой <b>Внести USDC</b>, со своего кошелька. Никогда не отправляйте деньги вручную на другой адрес.", "cta": "Внести USDC", "ok": "Понятно", "cl": "Закрыть", "aria": "Как пополнить Sectora DEX за 3 шага", "hl": "Работает так же, как Hyperliquid: то же пополнение через Arbitrum."},
    tr: {"eb": "İlk işleminizden önce", "h": "<b>3 adımda</b> yatırın.", "lead": "Sürekli vadeli işlem yapmak için paranız <b>Arbitrum</b> ağında olmalı. Ethereum'da değil.", "wal": "Cüzdanınız", "acc": "İşlem hesabı", "min1": "≈ 1 dk", "s1": "Cüzdanınızda, Arbitrum ağında şunlar olsun:", "c1": "USDC · en az 5", "c2": "ETH · yaklaşık $1", "s1n": "ETH ağ ücretini öder. Normal USDC, USDC.e değil.", "s2": "<b>USDC yatır</b> düğmesine dokunun ve onaylayın.", "s3": "Yaklaşık 1 dakika içinde işlem yapabilirsiniz.", "ct": "Durumunuz farklı mı?", "a1": "<b>Ethereum'da ETH mi var?</b> Sectora cüzdanıyla Arbitrum'a taşıyın:", "a2": "<b>USDC bir borsada mı?</b> <b>Arbitrum One</b> ağını seçerek çekin, yaklaşık $1 ETH ile birlikte.", "a3": "<b>$SECT mi almak istiyorsunuz?</b> Bu Ethereum ağında: USDT + yaklaşık $5 ETH.", "wn": "Yalnızca <b>USDC yatır</b> düğmesiyle, kendi cüzdanınızdan yatırın. Asla başka bir adrese elle para göndermeyin.", "cta": "USDC yatır", "ok": "Anladım", "cl": "Kapat", "aria": "Sectora DEX'e 3 adımda nasıl yatırılır", "hl": "Hyperliquid ile aynı şekilde çalışır: Arbitrum üzerinden aynı yatırma."},
    vi: {"eb": "Trước giao dịch đầu tiên", "h": "Nạp tiền trong <b>3 bước.</b>", "lead": "Để giao dịch hợp đồng vĩnh cửu, tiền của bạn phải ở mạng <b>Arbitrum</b>. Không phải Ethereum.", "wal": "Ví của bạn", "acc": "Tài khoản giao dịch", "min1": "≈ 1 phút", "s1": "Chuẩn bị trong ví, trên mạng Arbitrum:", "c1": "USDC · tối thiểu 5", "c2": "ETH · khoảng $1", "s1n": "ETH dùng để trả phí mạng. USDC thường, không phải USDC.e.", "s2": "Nhấn <b>Nạp USDC</b> và xác nhận.", "s3": "Khoảng 1 phút sau bạn có thể giao dịch.", "ct": "Trường hợp khác?", "a1": "<b>Có ETH trên Ethereum?</b> Chuyển sang Arbitrum bằng ví Sectora:", "a2": "<b>USDC trên sàn giao dịch?</b> Rút về qua mạng <b>Arbitrum One</b>, kèm khoảng $1 ETH.", "a3": "<b>Muốn mua $SECT?</b> Giao dịch trên mạng Ethereum: USDT + khoảng $5 ETH.", "wn": "Chỉ nạp bằng nút <b>Nạp USDC</b>, từ ví của chính bạn. Không bao giờ tự gửi tiền đến địa chỉ khác.", "cta": "Nạp USDC", "ok": "Đã hiểu", "cl": "Đóng", "aria": "Cách nạp tiền vào Sectora DEX trong 3 bước", "hl": "Hoạt động giống Hyperliquid: nạp tiền qua Arbitrum như nhau."},
    zh: {"eb": "首次交易之前", "h": "<b>3 步</b>完成充值。", "lead": "交易永续合约，您的资金必须在 <b>Arbitrum</b> 网络上，而不是以太坊。", "wal": "您的钱包", "acc": "交易账户", "min1": "≈ 1 分钟", "s1": "在钱包的 Arbitrum 网络上准备：", "c1": "USDC · 最低 5", "c2": "ETH · 约 $1", "s1n": "ETH 用于支付网络费用。请使用普通 USDC，不是 USDC.e。", "s2": "点击<b>充值 USDC</b>并确认。", "s3": "约 1 分钟后即可交易。", "ct": "其他情况？", "a1": "<b>ETH 在以太坊上？</b>用 Sectora 钱包将其转到 Arbitrum：", "a2": "<b>USDC 在交易所？</b>提现时选择 <b>Arbitrum One</b> 网络，并一起提取约 $1 的 ETH。", "a3": "<b>想购买 $SECT？</b>这在以太坊网络上进行：USDT + 约 $5 的 ETH。", "wn": "只能通过<b>充值 USDC</b>按钮、从您自己的钱包充值。切勿手动向其他地址转账。", "cta": "充值 USDC", "ok": "知道了", "cl": "关闭", "aria": "3 步完成 Sectora DEX 充值", "hl": "与 Hyperliquid 运作方式相同：同样通过 Arbitrum 充值。"},
    ja: {"eb": "最初の取引の前に", "h": "<b>3 ステップ</b>で入金。", "lead": "無期限先物の取引には、資金が <b>Arbitrum</b> ネットワーク上に必要です。Ethereum ではありません。", "wal": "あなたのウォレット", "acc": "取引口座", "min1": "≈ 1 分", "s1": "ウォレットの Arbitrum ネットワーク上に用意するもの：", "c1": "USDC · 最低 5", "c2": "ETH · 約 $1", "s1n": "ETH はネットワーク手数料に使います。USDC.e ではなく通常の USDC です。", "s2": "<b>USDC を入金</b> を押して承認します。", "s3": "約 1 分で取引できます。", "ct": "別のケースですか？", "a1": "<b>Ethereum 上の ETH？</b> Sectora ウォレットで Arbitrum へ移してください：", "a2": "<b>USDC が取引所に？</b> <b>Arbitrum One</b> ネットワークを選んで出金し、約 $1 分の ETH も出金してください。", "a3": "<b>$SECT を購入？</b> Ethereum ネットワークで行います：USDT + 約 $5 分の ETH。", "wn": "入金は必ず <b>USDC を入金</b> ボタンから、ご自身のウォレットで行ってください。他のアドレスへ手動で送金しないでください。", "cta": "USDC を入金", "ok": "わかりました", "cl": "閉じる", "aria": "Sectora DEX に 3 ステップで入金する方法", "hl": "Hyperliquid と同じ仕組み：同じく Arbitrum 経由で入金します。"},
    ko: {"eb": "첫 거래 전에", "h": "<b>3단계</b>로 입금하세요.", "lead": "무기한 선물을 거래하려면 자금이 <b>Arbitrum</b> 네트워크에 있어야 합니다. 이더리움이 아닙니다.", "wal": "내 지갑", "acc": "거래 계정", "min1": "≈ 1분", "s1": "지갑의 Arbitrum 네트워크에 준비하세요:", "c1": "USDC · 최소 5", "c2": "ETH · 약 $1", "s1n": "ETH는 네트워크 수수료로 쓰입니다. USDC.e가 아닌 일반 USDC.", "s2": "<b>USDC 입금</b>을 누르고 확인하세요.", "s3": "약 1분 후 거래할 수 있습니다.", "ct": "다른 경우인가요?", "a1": "<b>이더리움에 ETH가 있나요?</b> Sectora 지갑으로 Arbitrum에 옮기세요:", "a2": "<b>USDC가 거래소에 있나요?</b> <b>Arbitrum One</b> 네트워크로 출금하고, 약 $1의 ETH도 함께 출금하세요.", "a3": "<b>$SECT를 사고 싶나요?</b> 이더리움 네트워크에서 진행합니다: USDT + 약 $5의 ETH.", "wn": "<b>USDC 입금</b> 버튼으로, 본인 지갑에서만 입금하세요. 다른 주소로 직접 송금하지 마세요.", "cta": "USDC 입금", "ok": "확인", "cl": "닫기", "aria": "Sectora DEX에 3단계로 입금하는 방법", "hl": "Hyperliquid와 같은 방식: 똑같이 Arbitrum으로 입금합니다."},
    hi: {"eb": "अपने पहले ट्रेड से पहले", "h": "<b>3 चरणों</b> में जमा करें।", "lead": "परपेचुअल्स ट्रेड करने के लिए आपका पैसा <b>Arbitrum</b> नेटवर्क पर होना चाहिए। Ethereum पर नहीं।", "wal": "आपका वॉलेट", "acc": "ट्रेडिंग खाता", "min1": "≈ 1 मिनट", "s1": "अपने वॉलेट में, Arbitrum नेटवर्क पर यह रखें:", "c1": "USDC · न्यूनतम 5", "c2": "ETH · लगभग $1", "s1n": "ETH से नेटवर्क फ़ीस चुकती है। सामान्य USDC, USDC.e नहीं।", "s2": "<b>USDC जमा करें</b> दबाएँ और पुष्टि करें।", "s3": "लगभग 1 मिनट में आप ट्रेड कर सकते हैं।", "ct": "आपका मामला अलग है?", "a1": "<b>Ethereum पर ETH है?</b> Sectora वॉलेट से उसे Arbitrum पर ले जाएँ:", "a2": "<b>USDC किसी एक्सचेंज पर है?</b> <b>Arbitrum One</b> नेटवर्क चुनकर निकालें, साथ में लगभग $1 का ETH भी।", "a3": "<b>$SECT ख़रीदना है?</b> यह Ethereum नेटवर्क पर होता है: USDT + लगभग $5 का ETH।", "wn": "केवल <b>USDC जमा करें</b> बटन से, अपने ही वॉलेट से जमा करें। कभी भी किसी दूसरे पते पर हाथ से पैसे न भेजें।", "cta": "USDC जमा करें", "ok": "समझ गया", "cl": "बंद करें", "aria": "Sectora DEX पर 3 चरणों में जमा कैसे करें", "hl": "Hyperliquid जैसा ही काम करता है: वही Arbitrum से जमा।"},
    ar: {"eb": "قبل أول صفقة لك", "h": "أودِع في <b>3 خطوات.</b>", "lead": "لتداول العقود الدائمة، يجب أن تكون أموالك على شبكة <b>Arbitrum</b>. وليس على Ethereum.", "wal": "محفظتك", "acc": "حساب التداول", "min1": "≈ دقيقة", "s1": "احتفظ بهذا في محفظتك على شبكة Arbitrum:", "c1": "USDC · 5 كحد أدنى", "c2": "ETH · نحو 1$", "s1n": "يُستخدم ETH لدفع رسوم الشبكة. USDC العادي، وليس USDC.e.", "s2": "اضغط <b>إيداع USDC</b> ثم أكِّد.", "s3": "خلال دقيقة تقريبًا يمكنك التداول.", "ct": "حالتك مختلفة؟", "a1": "<b>لديك ETH على Ethereum؟</b> انقله إلى Arbitrum بمحفظة Sectora:", "a2": "<b>USDC في منصة تداول؟</b> اسحبه عبر شبكة <b>Arbitrum One</b>، مع ETH بقيمة 1$ تقريبًا.", "a3": "<b>تريد شراء $SECT؟</b> يتم ذلك على شبكة Ethereum: ‏USDT و‏ETH بقيمة 5$ تقريبًا.", "wn": "أودِع فقط عبر زر <b>إيداع USDC</b> ومن محفظتك الخاصة. لا ترسل الأموال يدويًا إلى أي عنوان آخر أبدًا.", "cta": "إيداع USDC", "ok": "فهمت", "cl": "إغلاق", "aria": "كيفية الإيداع في Sectora DEX في 3 خطوات", "hl": "يعمل بنفس طريقة Hyperliquid: الإيداع نفسه عبر Arbitrum."}
  };

  var I = {
    usdc: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#2775CA"/><path fill="#fff" d="M20.4 18.3c0-2.3-1.4-3.1-4.2-3.4-2-.3-2.4-.8-2.4-1.7s.7-1.5 2-1.5c1.2 0 1.8.4 2.1 1.4.1.2.2.3.4.3h1.1c.3 0 .5-.2.5-.5-.3-1.4-1.4-2.5-2.9-2.6V8.9c0-.3-.2-.5-.6-.5h-1c-.3 0-.5.2-.6.5v1.4c-2 .3-3.2 1.6-3.2 3.2 0 2.2 1.3 3 4.1 3.4 1.9.3 2.5.7 2.5 1.8s-1 1.8-2.3 1.8c-1.8 0-2.4-.8-2.6-1.8-.1-.3-.3-.4-.5-.4h-1.2c-.3 0-.5.2-.5.5.3 1.6 1.3 2.7 3.4 3v1.4c0 .3.2.5.6.5h1c.3 0 .5-.2.6-.5v-1.4c2-.3 3.3-1.7 3.3-3.4z"/><path fill="#fff" d="M12.8 25.2c-5.1-1.8-7.8-7.5-5.9-12.6 1-2.8 3.2-4.9 5.9-5.9.3-.1.4-.3.4-.6v-.9c0-.3-.1-.5-.4-.5h-.1C6.6 6.6 3.2 13.2 5.1 19.3c1.1 3.6 3.9 6.4 7.6 7.6.3.1.5 0 .6-.3v-.9c-.1-.2-.3-.4-.5-.5zm6.5-20.5c-.3-.1-.5 0-.6.3v.9c0 .3.2.5.4.6 5.1 1.8 7.8 7.5 5.9 12.6-1 2.8-3.2 4.9-5.9 5.9-.3.1-.4.3-.4.6v.9c0 .3.1.5.4.5h.1c6.1-1.9 9.5-8.5 7.6-14.6-1.1-3.7-3.9-6.5-7.5-7.7z"/></svg>',
    usdt: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#26A17B"/><path fill="#fff" d="M17.9 17.9c-.1 0-.7.1-1.9.1-1 0-1.7 0-1.9-.1-3.8-.2-6.6-.8-6.6-1.6s2.8-1.5 6.6-1.6v2.6c.3 0 .9.1 2 .1 1.2 0 1.7-.1 1.9-.1v-2.6c3.8.2 6.6.8 6.6 1.6s-2.8 1.4-6.7 1.6zm0-3.5v-2.3h5.3V8.6H8.8v3.5h5.3v2.3c-4.3.2-7.5 1-7.5 2s3.2 1.8 7.5 2v7.3h3.8v-7.3c4.3-.2 7.5-1 7.5-2s-3.2-1.8-7.5-2z"/></svg>',
    eth: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#627EEA"/><g fill="#fff"><path fill-opacity=".6" d="M16.5 4v8.87l7.5 3.35z"/><path d="M16.5 4 9 16.22l7.5-3.35z"/><path fill-opacity=".6" d="M16.5 21.97V28L24 17.62z"/><path d="M16.5 28v-6.03L9 17.62z"/><path fill-opacity=".2" d="m16.5 20.57 7.5-4.35-7.5-3.35z"/><path fill-opacity=".6" d="m9 16.22 7.5 4.35v-7.7z"/></g></svg>',
    arb: '<img src="dex-icons/arb.png" alt="" width="96" height="96" decoding="async">',
    sx: '<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="9" fill="#1569ff"/><circle cx="50" cy="50" r="27.2" fill="none" stroke="#fff" stroke-width="6.1"/></svg>',
    wal: '<svg viewBox="0 0 24 24" fill="none" stroke="#dfe3ea" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7.5V7a2 2 0 0 1 2-2h11.5v2.5"/><rect x="3.5" y="7.5" width="17" height="11.5" rx="1.8"/><path d="M15.5 13.2h2.3"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><path d="M12 7.6v.1"/></svg>'
  };

  I.warn = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5 2.8 19.5h18.4z"/><path d="M12 10v4.6"/><path d="M12 17.2v.1"/></svg>';
  I.ok = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.7 2.7L16.2 9.5"/></svg>';
  I.q = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6"/><path d="M12 17.1v.1"/></svg>';

  var M = "'SxH Mono','IBM Plex Mono',monospace";
  var css = d.createElement("style");
  css.textContent =
    "#sxFund{position:fixed;inset:0;z-index:2147482100;display:grid;place-items:center;padding:max(14px,env(safe-area-inset-top)) max(14px,env(safe-area-inset-right)) max(14px,env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left));overflow-y:auto;overscroll-behavior:contain;background:rgba(0,0,0,.66);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;transition:opacity .35s ease;font-family:'SxH Plex','IBM Plex Sans',system-ui,sans-serif;color:#fff;-webkit-font-smoothing:antialiased}" +
    "#sxFund.on{opacity:1}#sxFund *{box-sizing:border-box}#sxFund b{font-weight:500;color:#fff}" +
    "#sxFund .fc{outline:0;position:relative;width:min(860px,100%);max-height:calc(100vh - 28px);max-height:calc(100dvh - 28px);overflow-y:auto;overscroll-behavior:contain;background:#07090d;border:1px solid rgba(255,255,255,.1);box-shadow:0 40px 120px rgba(0,0,0,.7);transform:translateY(14px) scale(.985);transition:transform .45s cubic-bezier(.22,.72,.24,1)}" +
    "#sxFund.on .fc{transform:none}" +
    "#sxFund .x{position:absolute;top:14px;right:14px;z-index:3;width:34px;height:34px;display:grid;place-items:center;padding:0;border:1px solid rgba(255,255,255,.14);background:#07090d;color:#c6ccd8;font-size:18px;line-height:1;cursor:pointer}#sxFund .x:hover{color:#fff;border-color:rgba(255,255,255,.35)}" +
    /* banda superior: el recorrido del dinero */
    "#sxFund .fb{position:relative;height:150px;overflow:hidden;border-bottom:1px solid rgba(255,255,255,.08);background:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px) 0 0/24px 24px,linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px) 0 0/24px 24px,radial-gradient(60% 120% at 50% 0%,rgba(21,105,255,.26),transparent 70%),#05070b}" +
    "#sxFund .tg{position:absolute;left:18px;top:16px;font:500 10px " + M + ";letter-spacing:.18em;color:#7c8496;text-transform:uppercase}#sxFund .tg b{color:#dfe3ea}" +
    "#sxFund .fl{position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);width:min(600px,calc(100% - 48px));display:grid;grid-template-columns:auto 1fr auto 1fr auto;align-items:start}" +
    "#sxFund .nd{display:grid;justify-items:center;gap:8px;min-width:0;width:150px}" +
    "#sxFund .nb{position:relative;width:50px;height:50px;display:grid;place-items:center;border:1px solid rgba(255,255,255,.14);background:#0a0d13}" +
    "#sxFund .nb svg,#sxFund .nb img{width:26px;height:26px;display:block}#sxFund .nb.ar{border-color:rgba(40,160,240,.55);box-shadow:0 0 0 4px rgba(40,160,240,.08),0 0 28px rgba(40,160,240,.22)}#sxFund .nb.ar img{width:30px;height:30px}" +
    "#sxFund .nb.sx{border-color:rgba(21,105,255,.6);box-shadow:0 0 0 4px rgba(21,105,255,.1),0 0 28px rgba(21,105,255,.3)}" +
    "#sxFund .nb:before,#sxFund .nb:after{content:'';position:absolute;width:6px;height:6px;border:1px solid rgba(255,255,255,.5)}#sxFund .nb:before{left:-4px;top:-4px;border-right:0;border-bottom:0}#sxFund .nb:after{right:-4px;bottom:-4px;border-left:0;border-top:0}" +
    "#sxFund .nl{font:500 10px " + M + ";letter-spacing:.14em;text-transform:uppercase;color:#dfe3ea;text-align:center;line-height:1.35;overflow-wrap:break-word;max-width:100%}#sxFund .nl small{display:block;color:#7c8496;letter-spacing:.1em;font-size:9.5px;margin-top:2px}" +
    "#sxFund .ln{position:relative;height:1px;margin-top:25px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.28) 0 4px,transparent 4px 8px)}" +
    "#sxFund .ln i{position:absolute;top:-2.5px;left:0;width:6px;height:6px;background:#1f8fff;box-shadow:0 0 10px #1f8fff,0 0 2px #fff;animation:sxFd 2.4s linear infinite}#sxFund .ln.g i{background:#0ecb81;box-shadow:0 0 10px #0ecb81,0 0 2px #fff;animation-delay:1.2s}" +
    "@keyframes sxFd{0%{left:0;opacity:0}12%{opacity:1}88%{opacity:1}100%{left:calc(100% - 6px);opacity:0}}" +
    /* texto */
    "#sxFund .tx{padding:22px 28px 26px;display:grid;gap:16px}" +
    "#sxFund .eb{display:inline-flex;align-items:center;gap:8px;font:500 10.5px " + M + ";letter-spacing:.16em;text-transform:uppercase;color:#7fb0ff}" +
    "#sxFund .eb i{width:7px;height:7px;border-radius:50%;background:#1f8fff;box-shadow:0 0 0 4px rgba(31,143,255,.16),0 0 10px rgba(31,143,255,.8)}" +
    "#sxFund .hd{display:grid;gap:10px}#sxFund h2{margin:0;font-weight:300;font-size:32px;line-height:1.08;letter-spacing:-.025em;overflow-wrap:anywhere}#sxFund h2 b{font-weight:500}" +
    "#sxFund .lead{margin:0;font-size:15px;line-height:1.55;color:#c6ccd8;overflow-wrap:break-word}" +
    "#sxFund .hl{justify-self:start;display:inline-flex;align-items:center;gap:8px;max-width:100%;padding:6px 11px 6px 8px;border:1px solid rgba(14,203,129,.4);background:rgba(14,203,129,.08);font-size:13px;line-height:1.35;color:#d6f5e7}#sxFund .hl svg{flex:none;width:16px;height:16px;color:#0ecb81}" +
    "#sxFund .cols{display:grid;grid-template-columns:1.05fr 1fr;gap:14px;align-items:start}" +
    /* los 3 pasos */
    "#sxFund .st{border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.02);position:relative}" +
    "#sxFund .st:before{content:'';position:absolute;left:-1px;right:-1px;top:-1px;height:2px;background:#1f8fff;box-shadow:0 0 14px rgba(31,143,255,.6)}" +
    "#sxFund .sp{display:grid;grid-template-columns:34px 1fr;gap:12px;padding:13px 14px;min-width:0}#sxFund .sp+.sp{border-top:1px solid rgba(255,255,255,.06)}" +
    "#sxFund .sn{width:34px;height:34px;display:grid;place-items:center;border:1px solid rgba(31,143,255,.6);background:rgba(21,105,255,.14);font:500 12px " + M + ";letter-spacing:.06em;color:#fff}" +
    "#sxFund .sp p{margin:0;font-size:14.5px;line-height:1.45;color:#dfe3ea;align-self:center;overflow-wrap:break-word}" +
    "#sxFund .chs{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}" +
    "#sxFund .chs span{display:inline-flex;align-items:center;gap:7px;height:30px;padding:0 10px 0 6px;border:1px solid rgba(255,255,255,.12);background:#0a0d13;font:500 10.5px " + M + ";letter-spacing:.06em;text-transform:uppercase;color:#fff;white-space:nowrap}" +
    "#sxFund .chs span.hi{border-color:rgba(31,143,255,.55);background:rgba(21,105,255,.14)}#sxFund .chs svg,#sxFund .chs img{width:18px;height:18px;display:block}" +
    "#sxFund .sm{display:block;margin-top:7px;font-size:12.5px;color:#8b93a3}" +
    /* casos comunes */
    "#sxFund .cs{border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.02)}" +
    "#sxFund .ck{padding:12px 14px 10px;font:500 10.5px " + M + ";letter-spacing:.16em;text-transform:uppercase;color:#7c8496;border-bottom:1px solid rgba(255,255,255,.06)}" +
    "#sxFund .qa{display:grid;grid-template-columns:18px 1fr;gap:10px;padding:11px 14px;min-width:0}#sxFund .qa+.qa{border-top:1px solid rgba(255,255,255,.06)}" +
    "#sxFund .qa svg{width:18px;height:18px;margin-top:1px;color:#7fb0ff}" +
    "#sxFund .qa span{display:block;font-size:13.5px;line-height:1.5;color:#a3abba;overflow-wrap:break-word}#sxFund .qa span b{color:#fff}" +
    "#sxFund .qa a{color:#7fb0ff;text-decoration:none;border-bottom:1px solid rgba(127,176,255,.35);white-space:nowrap}#sxFund .qa a:hover{color:#fff;border-color:#fff}" +
    /* aviso de seguridad */
    "#sxFund .wn{display:grid;grid-template-columns:18px 1fr;gap:10px;padding:11px 14px;border:1px solid rgba(255,159,67,.35);background:rgba(255,159,67,.07);font-size:13.5px;line-height:1.5;color:#f1e3d4}#sxFund .wn svg{width:18px;height:18px;color:#ff9f43;margin-top:1px}" +
    "#sxFund .row{position:sticky;bottom:0;z-index:2;display:flex;flex-wrap:wrap;gap:10px;margin:0 -28px -26px;padding:10px 28px 26px;background:linear-gradient(rgba(7,9,13,0),#07090d 14px)}" +
    "#sxFund .b1,#sxFund .b2{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:48px;padding:0 22px;border:0;font:500 11.5px " + M + ";letter-spacing:.16em;text-transform:uppercase;white-space:nowrap;cursor:pointer}" +
    "#sxFund .b1{background:#1569ff;color:#fff;box-shadow:0 10px 34px rgba(21,105,255,.35)}#sxFund .b1:hover{background:#2a78ff}" +
    "#sxFund .b2{background:transparent;color:#c6ccd8;border:1px solid rgba(255,255,255,.1)}#sxFund .b2:hover{color:#fff;border-color:rgba(255,255,255,.3)}" +
    "#sxFund[dir=rtl] .tg{left:auto;right:18px}#sxFund[dir=rtl] .x{right:auto;left:14px}#sxFund[dir=rtl] .fl{direction:ltr}" +
    "@media (max-width:760px){#sxFund .cols{grid-template-columns:1fr;gap:10px}}" +
    "@media (max-width:640px){#sxFund{padding:10px}#sxFund .fb{height:118px}#sxFund .tg{left:13px;top:12px;font-size:8.5px;letter-spacing:.14em}#sxFund .fl{top:62%;width:calc(100% - 20px)}#sxFund .nd{width:92px;gap:6px}#sxFund .nb{width:42px;height:42px}#sxFund .nb svg,#sxFund .nb img{width:22px;height:22px}#sxFund .nb.ar img{width:25px;height:25px}#sxFund .ln{margin-top:21px}#sxFund .nl{font-size:8.5px;letter-spacing:.08em}#sxFund .nl small{font-size:8px;letter-spacing:.06em}#sxFund .fc{width:100%}#sxFund .tx{padding:16px 14px 12px;gap:10px}#sxFund .hd{gap:7px}#sxFund h2{font-size:25px}#sxFund .lead{font-size:14px;line-height:1.45}#sxFund .hl{font-size:12px;padding:5px 9px 5px 7px;gap:7px}#sxFund .hl svg{width:14px;height:14px}" +
    "#sxFund .sp{grid-template-columns:28px 1fr;padding:9px 11px;gap:10px}#sxFund .sn{width:28px;height:28px;font-size:11px}#sxFund .sp p{font-size:14px;line-height:1.4}#sxFund .chs{margin-top:7px;gap:5px;flex-wrap:nowrap}#sxFund .chs span{height:27px;font-size:9.5px;letter-spacing:.04em;padding:0 8px 0 5px;gap:6px}#sxFund .chs svg{width:16px;height:16px}#sxFund .sm{margin-top:6px;font-size:12px;line-height:1.4}" +
    "#sxFund .ck{padding:8px 11px 7px;font-size:9.5px}#sxFund .qa{grid-template-columns:16px 1fr;gap:9px;padding:8px 11px}#sxFund .qa svg{width:16px;height:16px}#sxFund .qa span{font-size:12.5px;line-height:1.45}#sxFund .wn{grid-template-columns:16px 1fr;gap:9px;padding:8px 11px;font-size:12.5px;line-height:1.45}#sxFund .wn svg{width:16px;height:16px}" +
    "#sxFund .row{position:static;gap:2px;margin:0;padding:0;background:none}#sxFund .row .b1{flex:1 1 100%;height:46px}#sxFund .row .b2{flex:1 1 100%;height:34px;border:0;color:#7c8496}#sxFund .x{top:7px;right:7px;width:28px;height:28px;font-size:16px}#sxFund[dir=rtl] .x{left:7px}}" +
    "@media (max-width:360px){#sxFund h2{font-size:23px}#sxFund .lead{font-size:13.5px}#sxFund .chs span{font-size:9px;padding:0 6px 0 4px}#sxFund .b1{font-size:10.5px;letter-spacing:.12em;padding:0 12px}}" +
    "@media (max-height:760px) and (min-width:641px){#sxFund .fb{height:118px}#sxFund .fl{top:58%}#sxFund .nb{width:44px;height:44px}#sxFund .ln{margin-top:22px}#sxFund .tx{padding-top:18px}}" +
    "@media (max-width:640px) and (max-height:760px){#sxFund .eb,#sxFund .ck{display:none}#sxFund .row{flex-wrap:nowrap;gap:8px}#sxFund .row .b1{flex:1 1 auto;min-width:0;height:44px}#sxFund .row .b2{flex:0 0 auto;width:auto;height:44px;padding:0 14px;border:1px solid rgba(255,255,255,.1);color:#c6ccd8}}" +
    "@media (max-width:640px) and (max-height:700px){#sxFund .fb{height:100px}#sxFund .fl{top:61%}#sxFund .nb{width:36px;height:36px}#sxFund .nb svg,#sxFund .nb img{width:19px;height:19px}#sxFund .nb.ar img{width:22px;height:22px}#sxFund .ln{margin-top:18px}#sxFund .nd{gap:5px}#sxFund .nl small{display:none}}" +
    "@media (max-width:640px) and (max-height:640px){#sxFund .lead{display:none}#sxFund h2{font-size:23px}#sxFund .tx{padding-top:14px}}" +
    "@media (max-width:360px) and (max-height:760px){#sxFund .row .b1{font-size:10px;letter-spacing:.1em;padding:0 10px}#sxFund .row .b2{font-size:10px;letter-spacing:.1em;padding:0 10px}}" +
    "@media (max-height:560px) and (min-width:560px){#sxFund .eb,#sxFund .ck,#sxFund .lead{display:none}#sxFund .sp{padding:7px 10px}#sxFund .qa{padding:7px 10px}#sxFund .wn{padding:7px 10px}#sxFund .x{top:8px;right:8px;width:28px;height:28px}}" +
    "@media (max-height:560px) and (min-width:560px){#sxFund .fb{height:86px}#sxFund .tg{top:10px;font-size:8.5px}#sxFund .fl{top:60%;width:min(520px,calc(100% - 140px))}#sxFund .nd{gap:5px;width:120px}#sxFund .nb{width:34px;height:34px}#sxFund .nb svg,#sxFund .nb img{width:18px;height:18px}#sxFund .nb.ar img{width:21px;height:21px}#sxFund .ln{margin-top:17px}#sxFund .nl{font-size:8.5px}#sxFund .nl small{display:none}#sxFund .fc{width:min(900px,100%)}#sxFund .tx{padding:14px 18px 12px;gap:9px}#sxFund h2{font-size:22px}#sxFund .lead{font-size:13px}#sxFund .cols{grid-template-columns:1fr 1fr;gap:10px}#sxFund .row{position:static;flex-wrap:nowrap;margin:0;padding:0;background:none}#sxFund .row .b1{flex:1 1 auto;height:40px}#sxFund .row .b2{flex:0 0 auto;width:auto;height:40px;padding:0 16px;border:1px solid rgba(255,255,255,.1)}}" +
    "@media (prefers-reduced-motion:reduce){#sxFund,#sxFund .fc{transition:none}#sxFund .ln i{animation:none;left:50%}}";

  function bi(s) { return String(s).replace(/\$SECT/g, function () { return '<bdi dir="ltr">$SECT</bdi>'; }); }
  var GS = '<a href="https://getsectora.app" target="_blank" rel="noopener noreferrer">getsectora.app ↗</a>';

  function show() {
    if (d.getElementById("sxFund") || d.getElementById("sxPop")) return false;
    var l = (de.getAttribute("lang") || "en").slice(0, 2), T0 = TX[l] || TX.en, T = {}; for (var k in T0) T[k] = bi(T0[k]);
    d.head.appendChild(css);
    var root = d.createElement("div"); root.id = "sxFund"; root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", T0.aria);
    if (de.getAttribute("dir") === "rtl") root.setAttribute("dir", "rtl");
    root.innerHTML = '<div class="fc" tabindex="-1"><button class="x" type="button" aria-label="' + T.cl + '">×</button>' +
      '<div class="fb" aria-hidden="true"><span class="tg"><b>Sectora DEX</b> · SF·DX·FUND</span><div class="fl">' +
        '<div class="nd"><span class="nb">' + I.wal + '</span><span class="nl">' + T.wal + "</span></div>" +
        '<span class="ln"><i></i></span>' +
        '<div class="nd"><span class="nb ar">' + I.arb + '</span><span class="nl">Arbitrum<small>USDC + ETH</small></span></div>' +
        '<span class="ln g"><i></i></span>' +
        '<div class="nd"><span class="nb sx">' + I.sx + '</span><span class="nl">' + T.acc + "<small>" + T.min1 + "</small></span></div>" +
      "</div></div>" +
      '<div class="tx"><div class="hd"><span class="eb"><i></i>' + T.eb + "</span><h2>" + T.h + '</h2><p class="lead">' + T.lead + '</p><span class="hl">' + I.ok + '<span>' + T.hl + '</span></span></div>' +
        '<div class="cols">' +
          '<div class="st">' +
            '<div class="sp"><span class="sn">01</span><div><p>' + T.s1 + '</p><div class="chs"><span class="hi">' + I.usdc + T.c1 + "</span><span>" + I.eth + T.c2 + '</span></div><span class="sm">' + T.s1n + "</span></div></div>" +
            '<div class="sp"><span class="sn">02</span><p>' + T.s2 + "</p></div>" +
            '<div class="sp"><span class="sn">03</span><p>' + T.s3 + "</p></div>" +
          "</div>" +
          '<div class="cs"><div class="ck">' + T.ct + "</div>" +
            '<div class="qa">' + I.q + "<span>" + T.a1 + " " + GS + "</span></div>" +
            '<div class="qa">' + I.q + "<span>" + T.a2 + "</span></div>" +
            '<div class="qa">' + I.q + "<span>" + T.a3 + "</span></div>" +
          "</div>" +
        "</div>" +
        '<div class="wn">' + I.warn + "<span>" + T.wn + "</span></div>" +
        '<div class="row"><button class="b1" type="button">' + T.cta + ' <span aria-hidden="true">' + (de.getAttribute("dir") === "rtl" ? "←" : "→") + '</span></button><button class="b2" type="button">' + T.ok + "</button></div>" +
      "</div></div>";
    d.body.appendChild(root);
    var fc = root.querySelector(".fc");
    function fit() {
      fc.style.zoom = ""; fc.style.width = ""; fc.style.maxHeight = "none";
      var cs = getComputedStyle(root), ah = root.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      var w0 = fc.getBoundingClientRect().width, z = 1;
      for (var i = 0; i < 5; i++) {
        var hv = fc.getBoundingClientRect().height; if (hv <= ah + 0.5) break;
        z = Math.max(0.6, Math.min(1, ah / (hv / z) - 0.002));
        fc.style.zoom = z; fc.style.width = (w0 / z) + "px";
        if (z <= 0.6) { fc.style.maxHeight = (ah / z) + "px"; break; }
      }
      root.setAttribute("data-z", z.toFixed(3));
    }
    fit(); addEventListener("resize", fit); try { d.fonts && d.fonts.ready.then(fit); } catch (e) {}
    function close(dep) {
      try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
      removeEventListener("keydown", key, true); removeEventListener("resize", fit);
      root.classList.remove("on"); setTimeout(function () { if (root.parentNode) root.parentNode.removeChild(root); }, still ? 0 : 360);
      if (dep) {
        var t = d.querySelector('#dexTabs [data-tab="perps"]'); if (t && !t.classList.contains("is-active")) t.click();
        setTimeout(function () {
          var b = d.querySelector('#hpAcct [data-acct="dep"]') || d.querySelector('#hpAcct [data-acct="connect"]');
          if (b) b.click(); else if (window.SectoraWallet) window.SectoraWallet.connect();
        }, 350);
      }
    }
    function key(e) { if (e.key === "Escape") { e.stopPropagation(); close(false); } }
    root.querySelector(".x").addEventListener("click", function () { close(false); });
    root.querySelector(".b2").addEventListener("click", function () { close(false); });
    root.querySelector(".b1").addEventListener("click", function () { close(true); });
    root.addEventListener("click", function (e) { if (e.target === root) close(false); });
    addEventListener("keydown", key, true);
    requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add("on"); }); });
    setTimeout(function () { try { fc.focus({ preventScroll: true }); } catch (e) {} }, 400);
    return true;
  }

  // sale cuando la terminal del DEX ya esta a la vista: sin portada, sin intro de carga y sin otro aviso abierto
  var done = false, timer = 0;
  function check() {
    if (done) return;
    if (de.classList.contains("sxh-on") || d.getElementById("sxIn") || d.getElementById("sxPop") || d.getElementById("sxFund")) return;
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (done || de.classList.contains("sxh-on") || d.getElementById("sxIn") || d.getElementById("sxPop")) return;
      if (show()) done = true;
    }, 1100);
  }
  function start() {
    check();
    new MutationObserver(check).observe(de, { attributes: true, attributeFilter: ["class"] });
    new MutationObserver(check).observe(d.body, { childList: true });
  }
  if (d.readyState === "complete") start(); else addEventListener("load", start);
})();
