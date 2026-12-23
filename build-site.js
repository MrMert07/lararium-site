const fs = require('fs');
/** Sayfaları üretir: node build-site.js (yalnızca site; uygulama kodu yok) */
const dir = process.argv[2] || __dirname;
const lotus = '<svg class="lotus" viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="#e8c886" stroke-width="1.4" stroke-linejoin="round"><path d="M32 12c6 7 7 16 0 26c-7-10-6-19 0-26z"/><path d="M32 38c-6-6-14-9-21-8c1 7 8 12 21 8z"/><path d="M32 38c6-6 14-9 21-8c-1 7-8 12-21 8z"/><path d="M32 38c-4-9-11-14-17-15c0 7 6 13 17 15z" opacity=".75"/><path d="M32 38c4-9 11-14 17-15c0 7-6 13-17 15z" opacity=".75"/><path d="M14 46h36" opacity=".6"/></g></svg>';
const MAIL = 'lararium.destek@gmail.com';
const RC_PRIVACY = 'https://www.revenuecat.com/privacy';
const RC_SUB = 'https://www.revenuecat.com/subprocessors';
const APPLE_TR = 'https://www.apple.com/legal/privacy/tr/';
const APPLE_EN = 'https://www.apple.com/legal/privacy/';
const A = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;
const DATE_TR = '18 Aralık 2026';
const DATE_EN = 'December 18, 2026';
const UPDATED_TR = '23 Aralık 2026';
const UPDATED_EN = 'December 23, 2026';
/** Yalnızca 1.0.0 (1) deneme sürümü için. O sürüm kapatılınca ikisini de '' yap. */
const TRIAL_TR = " TestFlight'taki 1.0.0 (1) deneme sürümü ise RevenueCat'e uygulama her açıldığında bağlanır.";
const TRIAL_EN = ' The 1.0.0 (1) TestFlight test version, however, connects to RevenueCat every time the app is opened.';
const nav = (cur) => `<nav aria-label="Sayfalar / Pages">${[
  ['index.html', 'Ana sayfa'],
  ['gizlilik.html', 'Gizlilik Politikası'],
  ['destek.html', 'Destek'],
  ['kosullar.html', 'Kullanım Koşulları'],
].map(([h, t]) => `<a href="${h}"${h === cur ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>`;
/** Eski ya da yayınlanmaması gereken ifade kalırsa sayfa üretilmez. */
const FORBIDDEN = /abone olmasan da, internet|even if you are not a subscriber|RevenueCat şu anda kullanılmıyor|RevenueCat is not used|hiçbir (kişisel )?veri toplan|TASLAK|TODO|undefined|appl_|sk_[a-z0-9]|BEGIN PRIVATE|hotmail/i;
const page = (file, title, lead, body) => check(file, `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<title>${title} · Lararium</title>
<meta name="description" content="${lead}">
<link rel="stylesheet" href="style.css">
</head>
<body>
<div class="wrap">
<header>
${lotus}
<p class="brand">LARARIUM</p>
<h1>${title}</h1>
<p class="lead">${lead}</p>
${nav(file)}
</header>
<main>
${body}
</main>
<footer>
<p>Lararium · <a href="mailto:${MAIL}">${MAIL}</a></p>
<p>Bu site çerez, analitik ya da dış kaynak kullanmaz. / This site uses no cookies, analytics or third-party resources.</p>
</footer>
</div>
</body>
</html>
`);
function check(file, html) {
  const bad = html.match(FORBIDDEN);
  if (bad) throw new Error(`${file}: "${bad[0]}" yayınlanamaz`);
  return html;
}
const P = (h, inner) => `<section class="panel">${h ? `<h2>${h}</h2>` : ''}${inner}</section>`;
const en = (title, inner) => `\n<div class="lang" lang="en"><p class="lang-label">English</p><h2 style="text-align:center;margin-top:12px">${title}</h2>\n${inner}\n</div>`;

// ---------- Gizlilik ----------
const CONTROLLER = 'Mert Beker';
const privacyTr = [
  P('Veri sorumlusu', `<p>6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) bakımından veri sorumlusu Lararium'un geliştiricisi ${CONTROLLER}'dir.</p><p>İletişim: <a href="mailto:${MAIL}">${MAIL}</a></p>`),
  P('Yazdıkların cihazında kalır', `<p>Uygulamaya girdiğin bilgiler (adın ya da takma adın, yaş onayın, günlük yazıların, ruh hâli kayıtların ve diğer içeriklerin) yalnızca senin cihazında işlenir ve saklanır. Bunlar bize, bir sunucuya ya da üçüncü kişilere gönderilmez; biz bu bilgilere erişemeyiz.</p><p>Uygulamanın cihazından gönderdiği tek bilgi abonelikle ilgilidir ve sınırlıdır. Hangi bilgilerin ne zaman RevenueCat'e gittiği "Satın alımlar ve RevenueCat" bölümünde yazar. Lararium'da üyelik hesabı, bulut eşitlemesi, reklam ya da reklam amaçlı izleme yoktur.</p>`),
  P('Cihazında ne saklanır?', `<ul>
<li>İstersen yazdığın ad ya da takma ad ve 18 yaş onayın (doğum tarihi istenmez).</li>
<li>Avatar ve tema seçimlerin.</li>
<li>Tanışma sorularına verdiğin cevaplar, ruh hâli kayıtların, günlük sayfaların, notların, hayallerin, mektupların, zaman kapsüllerin ve ritüel geçmişin.</li>
<li>Ses, bildirim ve defter kilidi gibi ayarların.</li>
<li>Premium'un açık olup olmadığı, bitiş tarihi, satın alma durumu ve (RevenueCat'e bağlanıldıysa) onun oluşturduğu rastgele kimlik.</li>
</ul>
<p>Bunlar uygulamanın cihazdaki kendi alanında tutulur. Ekran çizimlerini hızlandırmak için cihazın geçici önbelleğine resim dosyaları da kaydedilir; bunlar kişisel bilgi içermez. E-posta, telefon numarası, konum, rehber ya da fotoğraf erişimi istenmez.</p>`),
  P('Yedekler ve Anahtar Zinciri', `<p>iPhone'unda iCloud Yedekleme açıksa (ya da cihazını bilgisayara yedekliyorsan) Lararium'un verileri, diğer uygulamaların verileriyle birlikte cihaz yedeğine dahil olabilir. Bu yedekleri Apple yönetir ve senin Apple hesabına bağlıdır; bizim bu yedeklere erişimimiz yoktur. Geçici önbellek yedeğe dahil edilmez.</p>
<p>"Tüm verilerimi sil" cihazındaki verileri siler. Daha önce alınmış bir yedek, yerine yenisi alınana ya da sen iCloud ayarlarından silene kadar Apple'da kalabilir.</p>
<p>Lararium Anahtar Zinciri'nde (Keychain) hiçbir bilgi saklamaz.</p>`),
  P('Yerel bildirimler', `<p>Hatırlatıcıları açarsan bildirimler cihazında, cihazının kendi bildirim sistemiyle zamanlanır. Bildirim sunucusu ya da bildirim kimliği kullanılmaz; bu ayarlar hiçbir yere gönderilmez.</p>`),
  P('Face ID, Touch ID ve cihaz kilidi', `<p>Defter kilidini açarsan defterin Face ID, Touch ID ya da cihaz şifrenle açılır. Doğrulamayı cihazının işletim sistemi yapar; yüz, parmak izi ya da şifre bilgisi uygulamaya gelmez, saklanmaz ve paylaşılmaz.</p>`),
  P('Cihazda çalışan diğer özellikler', `<p>Sesli okuma cihazının kendi ses motoruyla, bazı ritüellerdeki hareket algılama cihazının sensörleriyle çalışır. Panoya kopyalama ve paylaşma yalnızca sen dokunduğunda olur. Uygulamada yapay zekâ kullanılmaz; öneriler cihazında, sabit kurallarla hazırlanır.</p>`),
  P('Satın alımlar ve RevenueCat', `<p><strong>Apple'ın rolü:</strong> Premium aboneliğini Apple hesabınla App Store'dan satın alırsın. Ödemeyi, yenilemeyi, iptali ve iadeyi Apple yürütür. Kart ya da ödeme bilgilerini biz görmeyiz. Apple bu bilgileri ${A(APPLE_TR, 'kendi gizlilik politikasına')} göre işler.</p>
<p><strong>RevenueCat'in rolü:</strong> Aboneliğinin geçerli olup olmadığını anlamak için RevenueCat, Inc. (ABD) hizmetini kullanırız. RevenueCat bu bilgileri bizim adımıza işler. Uygulamayı açman tek başına RevenueCat'e bilgi göndermez. Bağlantı yalnızca şu durumlarda kurulur:</p>
<ul>
<li>Premium ekranını açtığında (fiyatları göstermek için),</li>
<li>satın alma yaptığında ya da "Satın alımları geri yükle"ye dokunduğunda,</li>
<li>bu cihazda daha önce satın alma yaptıysan (ödemesi tamamlanmamış olsa da) ya da aboneliğin bulunduysa, uygulamayı her açtığında ve uygulamaya her döndüğünde (aboneliğin sürüyor mu diye bakmak için).</li>
</ul>
<p>Bağlantı bir kez kurulunca uygulamayı tamamen kapatana kadar açık kalabilir.${TRIAL_TR}</p>
<p>Bağlantı kurulduğunda RevenueCat'e şunlar gider:</p>
<ul>
<li><strong>Satın alma geçmişin (varsa):</strong> Lararium'da hangi planı aldığın, işlem numarası, fiyat, başlangıç, yenileme ve bitiş tarihleri, deneme ve iptal durumu.</li>
<li><strong>Rastgele anonim kimlik:</strong> RevenueCat'in oluşturduğu, adını ya da e-postanı içermeyen bir numara.</li>
<li><strong>Cihaz bilgisi:</strong> cihaz modeli, iOS ve uygulama sürümü, dil tercihin, App Store ülken ve Apple'ın yalnızca aynı geliştiricinin uygulamalarına verdiği cihaz kimliği (reklam kimliği değildir).</li>
<li><strong>Ülke ve son kullanım zamanı:</strong> bağlandığın internet (IP) adresinden anlaşılan ülke ve RevenueCat'e en son ne zaman bağlanıldığı. Kesin konumun alınmaz. RevenueCat, IP adresini müşteri kaydında saklamadığını belirtir.</li>
</ul>
<p><strong>Ne için kullanılır:</strong> aboneliğini doğrulamak, Premium'u açmak ya da kapatmak, satın alımını geri yüklemek, abonelik sorunlarını çözmek ve abonelik sayılarını toplu olarak görmek için. Reklam için kullanılmaz ve satılmaz. Bu kayıtları RevenueCat'in yönetim panelinde biz de görebiliriz; içinde adın, e-postan ya da yazdıkların yoktur.</p>
<p>Adın, günlük yazıların, ruh hâli kayıtların ve uygulamadaki diğer içeriklerin RevenueCat'e gönderilmez. Daha fazlası: ${A(RC_PRIVACY, "RevenueCat'in gizlilik politikası (İngilizce)")}.</p>`),
  P('Bilgilerin yurt dışında işlenmesi', `<p>RevenueCat'e giden bilgiler Türkiye dışında, Amerika Birleşik Devletleri'ndeki sunucularda işlenir ve saklanır. RevenueCat bunun için Amazon Web Services gibi alt hizmet sağlayıcılar kullanır; güncel liste ${A(RC_SUB, 'RevenueCat\'in sayfasındadır (İngilizce)')}.</p><p>Bize e-posta gönderirsen yazışman Google'ın (Gmail) yurt dışındaki sunucularında da işlenebilir. Günlüğün, ruh hâlin ve adın uygulamadan yurt dışına gönderilmez.</p>`),
  P('Bize e-posta gönderirsen', `<p>Bize yazdığında e-posta adresini ve mesajını yalnızca sana yanıt vermek için kullanırız. E-posta hizmeti Google (Gmail) üzerinden sağlanır. Yazışmalar talebin sonuçlandıktan sonra en fazla 2 yıl saklanır, ardından silinir.</p>`),
  P('Saklama süresi', `<ul><li><strong>Cihazındaki bilgiler:</strong> sen silene ya da uygulamayı kaldırana kadar cihazında durur. Bizde bir kopyası yoktur.</li><li><strong>RevenueCat'teki abonelik kaydı:</strong> kendiliğinden silineceği sabit bir süre yoktur. RevenueCat'i kullandığımız sürece ya da silme talebin yerine getirilene kadar tutulur.</li><li><strong>Apple'daki satın alma kaydı:</strong> Apple'ın kendi kurallarına göre tutulur.</li><li><strong>Bize yazdığın e-postalar:</strong> en fazla 2 yıl.</li></ul>`),
  P('Güvenlik', `<p>Verilerin cihazının kendi korumalarıyla (cihaz şifresi, Face ID ya da Touch ID ve iOS'un veri şifrelemesi) korunur. İstersen Günlüğüm'ü defter kilidiyle ayrıca kilitleyebilirsin: kilit açıkken defter yalnızca doğrulamayla açılır, uygulamadan bir dakikadan uzun ayrılınca yeniden kilitlenir ve uygulama değiştiricide içeriği örtülür. Cihazına erişebilen biri verilerini görebileceği için cihaz şifresi kullanmanı öneririz.</p>`),
  P('Verilerini silme', `<p><strong>Cihazındakiler:</strong> Uygulamada <strong>Ben › Tüm verilerimi sil</strong> ile yazılarını, ruh hâli kayıtlarını, adını, ayarlarını, önbelleği, zamanlanmış bildirimleri ve defter kilidi ayarını istediğin an silebilirsin. Bu işlem geri alınamaz. Premium ve satın alma durumu ile rastgele kimlik, aboneliğin çalışmaya devam etsin diye kalır; uygulamayı kaldırdığında cihazdaki her şey silinir.</p>
<p><strong>RevenueCat'teki kayıt:</strong> "Tüm verilerimi sil" bu kaydı silmez. Silinmesini istersen <a href="mailto:${MAIL}">${MAIL}</a> adresine, Apple'ın satın alma e-postasındaki sipariş numarasıyla yaz; kaydını bu numarayla buluruz. Hiç satın alma yapmadıysan kayıtta seni tanıtan bir bilgi olmadığı için hangisinin sana ait olduğunu bulamayabiliriz. Kayıt silindikten sonra RevenueCat'e yeniden bağlanılırsa yeni bir kayıt oluşur.</p>
<p><strong>Aboneliğin:</strong> Verilerini silmek ya da uygulamayı kaldırmak aboneliğini iptal etmez. İptal için iPhone'unda <strong>Ayarlar › adın › Abonelikler › Lararium</strong> bölümüne gir.</p>`),
  P('Yaş sınırı', `<p>Lararium 18 yaş ve üzeri kişiler içindir.</p>`),
  P('KVKK kapsamındaki hakların', `<p>KVKK'nın 11. maddesi uyarınca şu haklara sahipsin:</p>
<ul>
<li>Kişisel verilerinin işlenip işlenmediğini öğrenme ve işlenmişse bilgi talep etme,</li>
<li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
<li>Yurt içinde ya da yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
<li>Eksik ya da yanlış işlenmişse düzeltilmesini isteme,</li>
<li>KVKK'nın 7. maddesindeki şartlar çerçevesinde silinmesini ya da yok edilmesini isteme,</li>
<li>Düzeltme ve silme işlemlerinin, verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
<li>Yalnızca otomatik sistemlerle analiz edilmesi sonucu aleyhine bir sonuç çıkmasına itiraz etme,</li>
<li>Kanuna aykırı işleme nedeniyle zarara uğradıysan zararın giderilmesini talep etme.</li>
</ul>
<p><strong>Nasıl kullanırsın?</strong> Cihazındaki bilgileri uygulamada kendin görebilir, düzeltebilir ve <strong>Ben › Tüm verilerimi sil</strong> ile silebilirsin.</p>
<p>RevenueCat'teki abonelik kaydın, e-posta yazışmaların ve diğer talepler için Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ'e uygun olarak <a href="mailto:${MAIL}">${MAIL}</a> adresine yazabilirsin. Adını, talebini ve abonelik kaydınla ilgiliyse Apple sipariş numaranı yaz; kart bilgisi ya da şifre gönderme. Başvuruna en geç 30 gün içinde ücretsiz yanıt verilir. Başvurun reddedilirse, yanıtı yetersiz bulursan ya da süresinde yanıt verilmezse Kişisel Verileri Koruma Kurulu'na şikâyette bulunabilirsin.</p>`),
  P('Bu internet sitesi', `<p>Bu sayfalar GitHub Pages üzerinde yayınlanır. Sitede çerez ya da analitik yoktur; GitHub, güvenlik amacıyla ziyaretçilerin IP adresini kaydedebilir.</p>`),
  P('Değişiklikler', `<p>Bu politika değişirse güncel metin bu sayfada yayımlanır ve aşağıdaki tarih güncellenir.</p><p class="note">Yürürlük tarihi: ${DATE_TR}<br>Son güncelleme: ${UPDATED_TR}</p>`),
].join('\n');
const privacyEn = [
  P('Data controller', `<p>Under Turkey's Law No. 6698 on the Protection of Personal Data (KVKK), the data controller is ${CONTROLLER}, the developer of Lararium.</p><p>Contact: <a href="mailto:${MAIL}">${MAIL}</a></p>`),
  P('What you write stays on your device', `<p>The information you enter in the app (your name or nickname, age confirmation, journal entries, mood entries and other content) is processed and stored only on your device. It is not sent to us, to a server or to third parties, and we cannot access it.</p><p>The only information the app sends from your device concerns subscriptions and is limited. "Purchases and RevenueCat" explains what is sent to RevenueCat and when. Lararium has no user accounts, cloud sync, ads or advertising tracking.</p>`),
  P('What is stored on your device?', `<ul>
<li>The name or nickname you choose to enter, and your confirmation that you are 18 or older (no date of birth is asked).</li>
<li>Your avatar and theme choices.</li>
<li>Your answers to the welcome questions, mood entries, journal pages, notes, dreams, letters, time capsules and ritual history.</li>
<li>Settings such as sound, notifications and the journal lock.</li>
<li>Whether Premium is active, its end date, purchase status and, if RevenueCat has been contacted, the random ID it created.</li>
</ul>
<p>These are kept in the app's own storage on your device. To draw screens faster, image files are also saved in the device's temporary cache; they contain no personal information. We do not ask for your email, phone number, location, contacts or photos.</p>`),
  P('Backups and Keychain', `<p>If iCloud Backup is on (or you back up your device to a computer), Lararium's data may be included in your device backup along with other apps' data. Apple manages these backups and they are tied to your Apple Account; we have no access to them. The temporary cache is not backed up.</p>
<p>"Tüm verilerimi sil" (Delete all my data) removes the data on your device. A backup made earlier may remain with Apple until it is replaced by a newer one or you delete it in your iCloud settings.</p>
<p>Lararium stores nothing in the Keychain.</p>`),
  P('Local notifications', `<p>If you turn on reminders, they are scheduled on your device by its own notification system. No notification server or push token is used, and these settings are not sent anywhere.</p>`),
  P('Face ID, Touch ID and device passcode', `<p>If you turn on the journal lock, your journal opens with Face ID, Touch ID or your device passcode. Your device's operating system performs the check; face, fingerprint or passcode data never reaches the app and is not stored or shared.</p>`),
  P('Other on-device features', `<p>Read-aloud uses your device's own speech engine, and motion in some rituals uses your device's sensors. Copying and sharing only happen when you tap them. The app uses no artificial intelligence; suggestions are prepared on your device with fixed rules.</p>`),
  P('Purchases and RevenueCat', `<p><strong>Apple's role:</strong> You buy Premium from the App Store with your Apple Account. Apple handles payment, renewal, cancellation and refunds. We never see your card or payment details. Apple processes this information under ${A(APPLE_EN, 'its own privacy policy')}.</p>
<p><strong>RevenueCat's role:</strong> We use RevenueCat, Inc. (USA) to know whether your subscription is valid. RevenueCat processes this information on our behalf. Opening the app does not by itself send anything to RevenueCat. A connection is made only:</p>
<ul>
<li>when you open the Premium screen (to show prices),</li>
<li>when you make a purchase or tap "Satın alımları geri yükle" (Restore Purchases),</li>
<li>each time you open or return to the app, if you made a purchase (even one whose payment was not completed) or a subscription was found on this device before (to check whether it is still active).</li>
</ul>
<p>Once made, the connection may stay open until you fully close the app.${TRIAL_EN}</p>
<p>When connected, the following is sent to RevenueCat:</p>
<ul>
<li><strong>Your purchase history (if any):</strong> which Lararium plan you bought, transaction number, price, start, renewal and expiry dates, trial and cancellation status.</li>
<li><strong>A random anonymous ID:</strong> a number created by RevenueCat that does not contain your name or email.</li>
<li><strong>Device information:</strong> device model, iOS and app version, language preference, App Store country, and the device identifier Apple gives only to apps from the same developer (not an advertising identifier).</li>
<li><strong>Country and last use:</strong> the country inferred from your internet (IP) address and when RevenueCat was last contacted. Your precise location is not collected. RevenueCat states that it does not store the IP address in the customer record.</li>
</ul>
<p><strong>What it is used for:</strong> verifying your subscription, turning Premium on or off, restoring purchases, solving subscription problems and seeing overall subscription numbers. It is not used for advertising and is not sold. We can also see these records in RevenueCat's dashboard; they do not contain your name, email or anything you write.</p>
<p>Your name, journal entries, mood entries and other app content are not sent to RevenueCat. More: ${A(RC_PRIVACY, "RevenueCat's privacy policy")}.</p>`),
  P('Processing outside Turkey', `<p>Information sent to RevenueCat is processed and stored outside Turkey, on servers in the United States. RevenueCat uses subprocessors such as Amazon Web Services for this; ${A(RC_SUB, 'the current list')} is on its website.</p><p>If you email us, your message may also be processed on Google (Gmail) servers outside Turkey. The app does not send your journal, moods or name abroad.</p>`),
  P('If you email us', `<p>When you write to us, we use your email address and message only to reply to you. Email is provided through Google (Gmail). Correspondence is kept for at most 2 years after your request is resolved, then deleted.</p>`),
  P('Retention', `<ul><li><strong>Information on your device:</strong> stays until you delete it or remove the app. We hold no copy.</li><li><strong>Subscription record at RevenueCat:</strong> there is no fixed period after which it is deleted automatically. It is kept for as long as we use RevenueCat or until your deletion request is completed.</li><li><strong>Purchase record at Apple:</strong> kept under Apple's own rules.</li><li><strong>Emails you send us:</strong> at most 2 years.</li></ul>`),
  P('Security', `<p>Your data is protected by your device's own safeguards (device passcode, Face ID or Touch ID, and iOS data encryption). You can also lock your journal with the journal lock: while it is on, the journal opens only after verification, locks again when you leave the app for more than a minute, and its content is hidden in the app switcher. Anyone with access to your device could see your data, so we recommend using a device passcode.</p>`),
  P('Deleting your data', `<p><strong>On your device:</strong> In the app, <strong>Ben › Tüm verilerimi sil</strong> (Delete all my data) removes your writing, mood entries, name, settings, cache, scheduled notifications and journal lock setting at any time. This cannot be undone. Your Premium and purchase status and the random ID remain so your subscription keeps working; removing the app deletes everything on the device.</p>
<p><strong>The record at RevenueCat:</strong> "Tüm verilerimi sil" does not delete it. To have it deleted, write to <a href="mailto:${MAIL}">${MAIL}</a> with the order number from Apple's purchase email; we use that number to find your record. If you have never made a purchase, the record contains nothing that identifies you, so we may not be able to tell which one is yours. If the app connects to RevenueCat again after deletion, a new record is created.</p>
<p><strong>Your subscription:</strong> Deleting your data or removing the app does not cancel your subscription. To cancel, go to <strong>Settings › your name › Subscriptions › Lararium</strong> on your iPhone.</p>`),
  P('Age limit', `<p>Lararium is for people aged 18 and over.</p>`),
  P('Your rights under the KVKK', `<p>Under Article 11 of the KVKK, you have the right to:</p>
<ul>
<li>learn whether your personal data is processed and, if so, request information about it,</li>
<li>learn the purpose of processing and whether it is used accordingly,</li>
<li>know the third parties in Turkey or abroad to whom it is transferred,</li>
<li>request correction if it is incomplete or inaccurate,</li>
<li>request deletion or destruction under the conditions of Article 7 of the KVKK,</li>
<li>request that corrections and deletions be notified to third parties it was transferred to,</li>
<li>object to a result against you arising solely from automated analysis,</li>
<li>claim compensation if you suffer damage from unlawful processing.</li>
</ul>
<p><strong>How to use them:</strong> You can view, correct and delete the information on your device yourself in the app (<strong>Ben › Tüm verilerimi sil</strong>).</p>
<p>For your subscription record at RevenueCat, your emails to us and other requests, write to <a href="mailto:${MAIL}">${MAIL}</a> in line with the Communiqué on the Procedures and Principles of Application to the Data Controller. Include your name, your request and, if it concerns your subscription record, your Apple order number; do not send card details or passwords. We will reply free of charge within 30 days at the latest. If your request is refused, you find the answer insufficient or you do not receive an answer in time, you can file a complaint with the Personal Data Protection Board (Kişisel Verileri Koruma Kurulu).</p>`),
  P('This website', `<p>These pages are hosted on GitHub Pages. The site has no cookies or analytics; GitHub may log visitors' IP addresses for security purposes.</p>`),
  P('Changes', `<p>If this policy changes, the current version will be published on this page and the date below will be updated.</p><p class="note">Effective date: ${DATE_EN}<br>Last updated: ${UPDATED_EN}</p>`),
].join('\n');
fs.writeFileSync(dir + '/gizlilik.html', page('gizlilik.html', 'Gizlilik Politikası', 'Yazdıkların cihazında kalır. Yalnızca abonelik için gereken sınırlı bilgi RevenueCat\'te işlenir.', privacyTr + en('Privacy Policy', privacyEn)));

// ---------- Destek ----------
const faqTr = [
  ['Verilerim nerede?', `Günlüğün, ruh hâlin ve adın yalnızca kendi cihazında (iCloud Yedekleme açıksa cihaz yedeğinde de); biz göremeyiz. Yalnızca Premium ekranını açarsan, satın alma ya da geri yükleme yaparsan veya daha önce abone olduysan satın alma geçmişi, rastgele bir kimlik, cihaz bilgisi ve ülke RevenueCat'te (ABD) işlenir; yazdıkların buna dahil değildir.${TRIAL_TR} Ayrıntılar için <a href="gizlilik.html">Gizlilik Politikası</a>.`],
  ['Verilerimi nasıl silerim?', `Uygulamada <strong>Ben › Tüm verilerimi sil</strong>. Yalnızca soru cevaplarını silmek için <strong>Cevaplarımı sil</strong>. Silme işlemi geri alınamaz. Uygulamayı kaldırmak da cihazdaki tüm verileri siler. Bunlar aboneliğini iptal etmez ve RevenueCat'teki abonelik kaydını silmez; o kaydın silinmesi için Apple sipariş numaranla bize yaz.`],
  ['Premium aboneliğimi nasıl iptal ederim?', `iPhone'unda <strong>Ayarlar</strong>'ı aç, en üstte adına dokun, <strong>Abonelikler › Lararium</strong> bölümünde <strong>Aboneliği İptal Et</strong>'i seç. Dönem bitiminden en az 24 saat önce iptal edersen yeni dönemin ücreti alınmaz. Ücretsiz denemenin bitmesine en az 24 saat kala iptal edersen ücret alınmaz.`],
  ['Satın alımlarımı nasıl geri yüklerim?', `Aynı Apple hesabıyla giriş yapılmış cihazda Premium ekranını aç ve <strong>Satın alımları geri yükle</strong>'ye dokun.`],
  ['Bu bir terapi uygulaması mı?', `Hayır. Lararium bir sağlık hizmeti değildir; profesyonel psikolojik destek, tanı ya da tedavinin yerine geçmez. Kendine zaman ayırman için küçük bir sığınaktır. Zorlanıyorsan bir uzmana danışmak iyi gelebilir.`],
  ['Zor bir andayım, ne yapmalıyım?', `Şu an kendini ya da başkasını tehlikede hissediyorsan hemen <strong>112</strong>'yi ara. Uzun süredir zorlanıyorsan bir psikolog, psikiyatrist ya da aile hekimine başvurmak iyi bir adımdır. Uygulamadaki <strong>Zor an</strong> düğmesi de destek seçeneklerini gösterir; bu ekran her zaman ücretsizdir.`],
];
const faqEn = [
  ['Where is my data?', `Your journal, moods and name are only on your own device (and in your device backup if iCloud Backup is on); we cannot see them. Only if you open the Premium screen, make or restore a purchase, or have subscribed before, purchase history, a random ID, device information and country are processed by RevenueCat (USA); what you write is not part of this.${TRIAL_EN} See the <a href="gizlilik.html">Privacy Policy</a> for details.`],
  ['How do I delete my data?', `In the app, go to <strong>Ben › Tüm verilerimi sil</strong> (Delete all my data). To delete only your answers, use <strong>Cevaplarımı sil</strong>. Deletion cannot be undone. Removing the app also deletes all data on the device. Neither cancels your subscription or deletes your subscription record at RevenueCat; to have that record deleted, write to us with your Apple order number.`],
  ['How do I cancel Premium?', `On your iPhone, go to <strong>Settings › your name › Subscriptions › Lararium</strong> and tap <strong>Cancel Subscription</strong>. Cancel at least 24 hours before the period ends to avoid the next charge. If you cancel at least 24 hours before the free trial ends, you are not charged.`],
  ['How do I restore purchases?', `On a device signed in with the same Apple Account, open the Premium screen and tap <strong>Satın alımları geri yükle</strong> (Restore purchases).`],
  ['Is this a therapy app?', `No. Lararium is not a health service and does not replace professional psychological support, diagnosis or treatment. It is a small refuge for taking time for yourself. If you are struggling, talking to a professional can help.`],
  ['I am going through a hard moment. What should I do?', `If you or someone else is in danger right now, call <strong>112</strong> (the emergency number in Turkey; elsewhere, your local emergency number). If you have been struggling for a while, reaching out to a psychologist, psychiatrist or your doctor is a good step. The <strong>Zor an</strong> (Hard moment) button in the app also shows support options; that screen is always free.`],
];
const faq = (items) => items.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join('\n');
const contactTr = P('İletişim', `<p>Soruların, önerilerin ya da bir sorun için bize yaz: <a href="mailto:${MAIL}">${MAIL}</a></p><p class="note">Bu adres acil durumlar için değildir. Acil bir durumda 112'yi ara.</p>`);
const contactEn = P('Contact', `<p>For questions, suggestions or problems, write to <a href="mailto:${MAIL}">${MAIL}</a>.</p><p class="note">This address is not for emergencies. In an emergency, call 112 or your local emergency number.</p>`);
fs.writeFileSync(dir + '/destek.html', page('destek.html', 'Destek', 'Sık sorulanlar ve iletişim.',
  P('Sık sorulanlar', faq(faqTr)) + '\n' + contactTr + en('Support', P('Frequently asked questions', faq(faqEn)) + '\n' + contactEn)));

// ---------- Koşullar ----------
const EULA = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';
const termsTr = [
  P('Lisans sözleşmesi', `<p>Lararium'u kullanman Apple'ın standart son kullanıcı lisans sözleşmesine (EULA) tabidir: <a href="${EULA}" rel="noopener">Apple Standart Lisans Sözleşmesi</a>.</p>`),
  P('Lararium Premium aboneliği', `<ul>
<li><strong>Aylık:</strong> ₺99,99 / ay · <strong>Yıllık:</strong> ₺799,99 / yıl. Fiyatlar App Store'da ülkene göre farklı gösterilebilir.</li>
<li><strong>3 gün ücretsiz deneme:</strong> yalnızca daha önce deneme kullanmamış hesaplar içindir. Deneme bitince seçtiğin planın ücreti alınır. Bitmesine en az 24 saat kala iptal edersen ücret alınmaz.</li>
<li><strong>Otomatik yenileme:</strong> Ödeme, satın almayı onayladığında (deneme varsa deneme bitince) Apple hesabından alınır. Abonelik, dönem bitiminden en az 24 saat önce iptal edilmezse aynı süre ve fiyatla otomatik olarak yenilenir; yenileme ücreti dönem bitmeden önceki 24 saat içinde alınır.</li>
<li><strong>İptal:</strong> iPhone'unda Ayarlar › adın › Abonelikler bölümünden aboneliğini yönetebilir ve iptal edebilirsin. İptal, mevcut dönemin sonunda geçerli olur.</li>
<li><strong>Abonelik bilgisi:</strong> Aboneliğin RevenueCat ile doğrulanır. Hangi bilgilerin ne zaman işlendiği <a href="gizlilik.html">Gizlilik Politikası</a>'nda yazar.</li>
<li>Destek ekranı ve verilerini silme her zaman ücretsizdir.</li>
</ul>`),
  P('Sağlık uyarısı', `<p>Lararium bir sağlık hizmeti değildir; profesyonel psikolojik destek, tanı ya da tedavinin yerine geçmez. Acil bir durumda 112'yi ara.</p>`),
  P('İletişim', `<p><a href="mailto:${MAIL}">${MAIL}</a></p><p class="note">Son güncelleme: ${UPDATED_TR}</p>`),
].join('\n');
const termsEn = [
  P('License agreement', `<p>Your use of Lararium is governed by Apple's standard end user license agreement (EULA): <a href="${EULA}" rel="noopener">Apple Standard License Agreement</a>.</p>`),
  P('Lararium Premium subscription', `<ul>
<li><strong>Monthly:</strong> ₺99.99 / month · <strong>Yearly:</strong> ₺799.99 / year. The App Store may show prices in your local currency.</li>
<li><strong>3-day free trial:</strong> only for accounts that have not used a trial before. When the trial ends, the price of your chosen plan is charged. If you cancel at least 24 hours before it ends, you are not charged.</li>
<li><strong>Auto-renewal:</strong> Payment is charged to your Apple Account when you confirm the purchase (or when the trial ends, if there is one). The subscription renews automatically for the same period and price unless cancelled at least 24 hours before the end of the current period; the renewal is charged within the 24 hours before the period ends.</li>
<li><strong>Cancelling:</strong> Manage or cancel your subscription on your iPhone in Settings › your name › Subscriptions. Cancellation takes effect at the end of the current period.</li>
<li><strong>Subscription information:</strong> Your subscription is verified with RevenueCat. The <a href="gizlilik.html">Privacy Policy</a> explains which information is processed and when.</li>
<li>The support screen and deleting your data are always free.</li>
</ul>`),
  P('Health notice', `<p>Lararium is not a health service and does not replace professional psychological support, diagnosis or treatment. In an emergency, call 112 or your local emergency number.</p>`),
  P('Contact', `<p><a href="mailto:${MAIL}">${MAIL}</a></p><p class="note">Last updated: ${UPDATED_EN}</p>`),
].join('\n');
fs.writeFileSync(dir + '/kosullar.html', page('kosullar.html', 'Kullanım Koşulları', 'Lisans ve abonelik bilgileri.', termsTr + en('Terms of Use', termsEn)));

// ---------- Ana sayfa ----------
const card = (h, t, d) => `<a href="${h}"><section class="panel"><h2>${t}</h2><p class="note">${d}</p></section></a>`;
fs.writeFileSync(dir + '/index.html', page('index.html', 'Lararium', 'Kendine zaman ayırman için küçük bir sığınak. / A small refuge for taking time for yourself.',
  `<div class="cards">
${card('gizlilik.html', 'Gizlilik Politikası', 'Yazdıkların cihazında kalır; abonelik bilgisi RevenueCat\'te doğrulanır. / Privacy Policy')}
${card('destek.html', 'Destek', 'Sık sorulanlar ve iletişim. / Support')}
${card('kosullar.html', 'Kullanım Koşulları', 'Lisans ve abonelik bilgileri. / Terms of Use')}
</div>`));
fs.writeFileSync(dir + '/.nojekyll', '');
fs.writeFileSync(dir + '/README.md', `# Lararium site\n\nLararium uygulamasının herkese açık gizlilik politikası, destek ve kullanım koşulları sayfaları (GitHub Pages). Bu depoda uygulama kodu yoktur.\n\nThe public privacy policy, support and terms pages for the Lararium app (GitHub Pages). This repository contains no app code.\n`);
console.log('ok');
