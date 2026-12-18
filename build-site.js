const fs = require('fs');
/** Sayfaları üretir: node build-site.js (yalnızca site; uygulama kodu yok) */
const dir = process.argv[2] || __dirname;
const lotus = '<svg class="lotus" viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="#e8c886" stroke-width="1.4" stroke-linejoin="round"><path d="M32 12c6 7 7 16 0 26c-7-10-6-19 0-26z"/><path d="M32 38c-6-6-14-9-21-8c1 7 8 12 21 8z"/><path d="M32 38c6-6 14-9 21-8c-1 7-8 12-21 8z"/><path d="M32 38c-4-9-11-14-17-15c0 7 6 13 17 15z" opacity=".75"/><path d="M32 38c4-9 11-14 17-15c0 7-6 13-17 15z" opacity=".75"/><path d="M14 46h36" opacity=".6"/></g></svg>';
const MAIL = 'lararium.destek@gmail.com';
const DATE_TR = '18 Aralık 2026';
const DATE_EN = 'December 18, 2026';
const UPDATED_TR = '18 Aralık 2026';
const UPDATED_EN = 'December 18, 2026';
const nav = (cur) => `<nav aria-label="Sayfalar / Pages">${[
  ['index.html', 'Ana sayfa'],
  ['gizlilik.html', 'Gizlilik Politikası'],
  ['destek.html', 'Destek'],
  ['kosullar.html', 'Kullanım Koşulları'],
].map(([h, t]) => `<a href="${h}"${h === cur ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>`;
const page = (file, title, lead, body) => `<!DOCTYPE html>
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
`;
const P = (h, inner) => `<section class="panel">${h ? `<h2>${h}</h2>` : ''}${inner}</section>`;
const en = (title, inner) => `\n<div class="lang" lang="en"><p class="lang-label">English</p><h2 style="text-align:center;margin-top:12px">${title}</h2>\n${inner}\n</div>`;

// ---------- Gizlilik ----------
const CONTROLLER = 'Mert Beker';
const privacyTr = [
  P('Veri sorumlusu', `<p>6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) bakımından veri sorumlusu Lararium'un geliştiricisi ${CONTROLLER}'dir.</p><p>İletişim: <a href="mailto:${MAIL}">${MAIL}</a></p>`),
  P('Bilgilerin yalnızca cihazında', `<p>Uygulamaya girdiğin bilgiler (ad ya da takma ad, yaş onayı, yazıların, ruh hâli kayıtların ve diğer içeriklerin) yalnızca senin cihazında işlenir ve saklanır. Bu bilgiler bize, herhangi bir sunucuya ya da üçüncü kişilere iletilmez; biz bu verilere erişemeyiz.</p><p>Lararium'da hesap, sunucu, bulut eşitlemesi, analitik, reklam ya da izleme aracı yoktur.</p>`),
  P('Cihazında ne saklanır?', `<ul>
<li>İstersen yazdığın ad ya da takma ad ve 18 yaş onayın (doğum tarihi istenmez).</li>
<li>Avatar ve tema seçimlerin.</li>
<li>Tanışma sorularına verdiğin cevaplar, ruh hâli kayıtların, günlük sayfaların, notların, hayallerin, mektupların, zaman kapsüllerin ve ritüel geçmişin.</li>
<li>Ses, bildirim ve defter kilidi gibi ayarların.</li>
</ul>
<p>Bunlar uygulamanın cihazdaki kendi veritabanında tutulur. Ekran çizimlerini hızlandırmak için cihazın geçici önbelleğine resim dosyaları da kaydedilir; bunlar kişisel bilgi içermez. E-posta, telefon numarası, konum, rehber ya da fotoğraf erişimi istenmez.</p>`),
  P('Yedekler ve Anahtar Zinciri', `<p>iPhone'unda iCloud Yedekleme açıksa (ya da cihazını bilgisayara yedekliyorsan) Lararium'un verileri, diğer uygulamaların verileriyle birlikte cihaz yedeğine dahil olabilir. Bu yedekleri Apple yönetir ve senin Apple hesabına bağlıdır; bizim bu yedeklere erişimimiz yoktur. Geçici önbellek yedeğe dahil edilmez.</p>
<p>"Tüm verilerimi sil" cihazındaki verileri siler. Daha önce alınmış bir yedek, yerine yenisi alınana ya da sen iCloud ayarlarından silene kadar Apple'da kalabilir.</p>
<p>Lararium Anahtar Zinciri'nde (Keychain) hiçbir bilgi saklamaz.</p>`),
  P('Yerel bildirimler', `<p>Hatırlatıcıları açarsan bildirimler cihazında, cihazının kendi bildirim sistemiyle zamanlanır. Bildirim sunucusu ya da bildirim kimliği kullanılmaz; bu ayarlar hiçbir yere gönderilmez.</p>`),
  P('Face ID, Touch ID ve cihaz kilidi', `<p>Defter kilidini açarsan defterin Face ID, Touch ID ya da cihaz şifrenle açılır. Doğrulamayı cihazının işletim sistemi yapar; yüz, parmak izi ya da şifre bilgisi uygulamaya gelmez, saklanmaz ve paylaşılmaz.</p>`),
  P('Cihazda çalışan diğer özellikler', `<p>Sesli okuma cihazının kendi ses motoruyla, bazı ritüellerdeki hareket algılama cihazının sensörleriyle çalışır. Panoya kopyalama ve paylaşma yalnızca sen dokunduğunda olur. Uygulamada yapay zekâ kullanılmaz; öneriler cihazında, sabit kurallarla hazırlanır.</p>`),
  P('Satın alımlar ve RevenueCat', `<p>Premium aboneliğin satın alınması ve ödemesi Apple tarafından, Apple hesabın üzerinden yapılır. Ödeme bilgilerini biz görmeyiz. Apple'ın işlediği veriler Apple'ın gizlilik politikasına tabidir.</p>
<p>RevenueCat şu anda kullanılmıyor. İleride eklenirse yalnızca satın alma durumunu doğrulamak için Apple'ın satın alma bilgisini ve rastgele oluşturulmuş bir kullanıcı kimliğini işleyecek; adın, yazıların ya da uygulamadaki diğer verilerin asla gönderilmeyecek. RevenueCat eklendiğinde bu politika güncellenir.</p>`),
  P('Bize e-posta gönderirsen', `<p>Bize yazdığında e-posta adresini ve mesajını yalnızca sana yanıt vermek için kullanırız. E-posta hizmeti Google (Gmail) üzerinden sağlanır. Yazışmalar talebin sonuçlandıktan sonra en fazla 2 yıl saklanır, ardından silinir.</p>`),
  P('Saklama süresi', `<p>Uygulamadaki veriler, sen silene ya da uygulamayı kaldırana kadar yalnızca cihazında durur. Bizde bu verilerin bir kopyası yoktur.</p>`),
  P('Güvenlik', `<p>Verilerin cihazının kendi korumalarıyla (cihaz şifresi, Face ID ya da Touch ID ve iOS'un veri şifrelemesi) korunur. İstersen Günlüğüm'ü defter kilidiyle ayrıca kilitleyebilirsin: kilit açıkken defter yalnızca doğrulamayla açılır, uygulamadan bir dakikadan uzun ayrılınca yeniden kilitlenir ve uygulama değiştiricide içeriği örtülür. Cihazına erişebilen biri verilerini görebileceği için cihaz şifresi kullanmanı öneririz.</p>`),
  P('Verilerini silme', `<p>Uygulamada <strong>Ben › Tüm verilerimi sil</strong> ile bütün verilerini istediğin an silebilirsin. Bu işlem kayıtlarını, ayarlarını, önbelleği, zamanlanmış bildirimleri ve defter kilidi ayarını siler; geri alınamaz. Uygulamayı cihazından kaldırdığında da cihazdaki tüm veriler silinir.</p>`),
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
<p>Verilerin yalnızca cihazında olduğu için bu hakların çoğunu uygulama içinden kendin kullanabilirsin: bilgilerini <strong>Ben</strong> sekmesinde görüp düzeltebilir, <strong>Ben › Tüm verilerimi sil</strong> ile silebilirsin.</p>
<p>Diğer talepler için Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ'e uygun olarak <a href="mailto:${MAIL}">${MAIL}</a> adresine yazabilirsin. Başvuruna en geç 30 gün içinde ücretsiz yanıt verilir. Başvurun reddedilirse, yanıtı yetersiz bulursan ya da süresinde yanıt verilmezse Kişisel Verileri Koruma Kurulu'na şikâyette bulunabilirsin.</p>`),
  P('Değişiklikler', `<p>Bu politika değişirse güncel metin bu sayfada yayımlanır ve aşağıdaki tarih güncellenir.</p><p class="note">Yürürlük tarihi: ${DATE_TR}<br>Son güncelleme: ${UPDATED_TR}</p>`),
].join('\n');
const privacyEn = [
  P('Data controller', `<p>Under Turkey's Law No. 6698 on the Protection of Personal Data (KVKK), the data controller is ${CONTROLLER}, the developer of Lararium.</p><p>Contact: <a href="mailto:${MAIL}">${MAIL}</a></p>`),
  P('Your information stays on your device', `<p>The information you enter in the app (your name or nickname, age confirmation, your writing, mood entries and other content) is processed and stored only on your device. It is not sent to us, to any server or to third parties, and we cannot access it.</p><p>Lararium has no accounts, servers, cloud sync, analytics, ads or tracking tools.</p>`),
  P('What is stored on your device?', `<ul>
<li>The name or nickname you choose to enter, and your confirmation that you are 18 or older (no date of birth is asked).</li>
<li>Your avatar and theme choices.</li>
<li>Your answers to the welcome questions, mood entries, journal pages, notes, dreams, letters, time capsules and ritual history.</li>
<li>Settings such as sound, notifications and the journal lock.</li>
</ul>
<p>These are kept in the app's own database on your device. To draw screens faster, image files are also saved in the device's temporary cache; they contain no personal information. We do not ask for your email, phone number, location, contacts or photos.</p>`),
  P('Backups and Keychain', `<p>If iCloud Backup is on (or you back up your device to a computer), Lararium's data may be included in your device backup along with other apps' data. Apple manages these backups and they are tied to your Apple Account; we have no access to them. The temporary cache is not backed up.</p>
<p>"Tüm verilerimi sil" (Delete all my data) removes the data on your device. A backup made earlier may remain with Apple until it is replaced by a newer one or you delete it in your iCloud settings.</p>
<p>Lararium stores nothing in the Keychain.</p>`),
  P('Local notifications', `<p>If you turn on reminders, they are scheduled on your device by its own notification system. No notification server or push token is used, and these settings are not sent anywhere.</p>`),
  P('Face ID, Touch ID and device passcode', `<p>If you turn on the journal lock, your journal opens with Face ID, Touch ID or your device passcode. Your device's operating system performs the check; face, fingerprint or passcode data never reaches the app and is not stored or shared.</p>`),
  P('Other on-device features', `<p>Read-aloud uses your device's own speech engine, and motion in some rituals uses your device's sensors. Copying and sharing only happen when you tap them. The app uses no artificial intelligence; suggestions are prepared on your device with fixed rules.</p>`),
  P('Purchases and RevenueCat', `<p>Premium subscriptions are bought and paid for through Apple, with your Apple Account. We never see your payment details. Data processed by Apple is subject to Apple's privacy policy.</p>
<p>RevenueCat is not used at the moment. If it is added later, it will process only Apple's purchase information and a randomly generated user ID, solely to verify your subscription status; your name, your writing and other app data will never be sent. When RevenueCat is added, this policy will be updated.</p>`),
  P('If you email us', `<p>When you write to us, we use your email address and message only to reply to you. Email is provided through Google (Gmail). Correspondence is kept for at most 2 years after your request is resolved, then deleted.</p>`),
  P('Retention', `<p>App data stays only on your device until you delete it or remove the app. We hold no copy of it.</p>`),
  P('Security', `<p>Your data is protected by your device's own safeguards (device passcode, Face ID or Touch ID, and iOS data encryption). You can also lock your journal with the journal lock: while it is on, the journal opens only after verification, locks again when you leave the app for more than a minute, and its content is hidden in the app switcher. Anyone with access to your device could see your data, so we recommend using a device passcode.</p>`),
  P('Deleting your data', `<p>In the app, <strong>Ben › Tüm verilerimi sil</strong> (Delete all my data) removes all of your data at any time: your entries, settings, cache, scheduled notifications and the journal lock setting. This cannot be undone. Deleting the app from your device also removes all data on the device.</p>`),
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
<p>Because your data is only on your device, you can use most of these rights yourself in the app: view and correct your information in the <strong>Ben</strong> tab, and delete it with <strong>Ben › Tüm verilerimi sil</strong>.</p>
<p>For other requests, write to <a href="mailto:${MAIL}">${MAIL}</a> in line with the Communiqué on the Procedures and Principles of Application to the Data Controller. We will reply free of charge within 30 days at the latest. If your request is refused, you find the answer insufficient or you do not receive an answer in time, you can file a complaint with the Personal Data Protection Board (Kişisel Verileri Koruma Kurulu).</p>`),
  P('Changes', `<p>If this policy changes, the current version will be published on this page and the date below will be updated.</p><p class="note">Effective date: ${DATE_EN}<br>Last updated: ${UPDATED_EN}</p>`),
].join('\n');
fs.writeFileSync(dir + '/gizlilik.html', page('gizlilik.html', 'Gizlilik Politikası', 'Bilgilerin yalnızca senin cihazında kalır.', privacyTr + en('Privacy Policy', privacyEn)));

// ---------- Destek ----------
const faqTr = [
  ['Verilerim nerede?', `Yalnızca kendi cihazında (iCloud Yedekleme açıksa cihaz yedeğinde de). Hesap ya da sunucu yoktur; yazdıklarını biz göremeyiz. Ayrıntılar için <a href="gizlilik.html">Gizlilik Politikası</a>.`],
  ['Verilerimi nasıl silerim?', `Uygulamada <strong>Ben › Tüm verilerimi sil</strong>. Yalnızca soru cevaplarını silmek için <strong>Cevaplarımı sil</strong>. Silme işlemi geri alınamaz. Uygulamayı kaldırmak da tüm verileri siler.`],
  ['Premium aboneliğimi nasıl iptal ederim?', `iPhone'unda <strong>Ayarlar › Apple Kimliği (adın) › Abonelikler › Lararium</strong> bölümünden. Dönem bitiminden en az 24 saat önce iptal edersen yeni dönemin ücreti alınmaz. Ücretsiz deneme sırasında iptal edersen ücret alınmaz.`],
  ['Satın alımlarımı nasıl geri yüklerim?', `Aynı Apple Kimliği ile giriş yapılmış cihazda Premium ekranını aç ve <strong>Satın alımları geri yükle</strong>'ye dokun.`],
  ['Bu bir terapi uygulaması mı?', `Hayır. Lararium bir sağlık hizmeti değildir; profesyonel psikolojik destek, tanı ya da tedavinin yerine geçmez. Kendine zaman ayırman için küçük bir sığınaktır. Zorlanıyorsan bir uzmana danışmak iyi gelebilir.`],
  ['Zor bir andayım, ne yapmalıyım?', `Şu an kendini ya da başkasını tehlikede hissediyorsan hemen <strong>112</strong>'yi ara. Uzun süredir zorlanıyorsan bir psikolog, psikiyatrist ya da aile hekimine başvurmak iyi bir adımdır. Uygulamadaki <strong>Zor an</strong> düğmesi de destek seçeneklerini gösterir; bu ekran her zaman ücretsizdir.`],
];
const faqEn = [
  ['Where is my data?', `Only on your own device (and in your device backup if iCloud Backup is on). There is no account or server, and we cannot see what you write. See the <a href="gizlilik.html">Privacy Policy</a> for details.`],
  ['How do I delete my data?', `In the app, go to <strong>Ben › Tüm verilerimi sil</strong> (Delete all my data). To delete only your answers, use <strong>Cevaplarımı sil</strong>. Deletion cannot be undone. Removing the app also deletes all data.`],
  ['How do I cancel Premium?', `On your iPhone, go to <strong>Settings › Apple Account (your name) › Subscriptions › Lararium</strong>. Cancel at least 24 hours before the period ends to avoid the next charge. If you cancel during the free trial, you are not charged.`],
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
<li><strong>3 gün ücretsiz deneme:</strong> yalnızca daha önce deneme kullanmamış hesaplar içindir. Deneme bitmeden iptal edersen ücret alınmaz.</li>
<li><strong>Otomatik yenileme:</strong> Ödeme, satın almayı onayladığında Apple Kimliği hesabından alınır. Abonelik, dönem bitiminden en az 24 saat önce iptal edilmezse aynı süre ve fiyatla otomatik olarak yenilenir; yenileme ücreti dönem bitmeden önceki 24 saat içinde alınır.</li>
<li><strong>İptal:</strong> iPhone'unda Ayarlar › Apple Kimliği › Abonelikler bölümünden aboneliğini yönetebilir ve iptal edebilirsin. İptal, mevcut dönemin sonunda geçerli olur.</li>
<li>Destek ekranı ve verilerini silme her zaman ücretsizdir.</li>
</ul>`),
  P('Sağlık uyarısı', `<p>Lararium bir sağlık hizmeti değildir; profesyonel psikolojik destek, tanı ya da tedavinin yerine geçmez. Acil bir durumda 112'yi ara.</p>`),
  P('İletişim', `<p><a href="mailto:${MAIL}">${MAIL}</a></p><p class="note">Son güncelleme: ${DATE_TR}</p>`),
].join('\n');
const termsEn = [
  P('License agreement', `<p>Your use of Lararium is governed by Apple's standard end user license agreement (EULA): <a href="${EULA}" rel="noopener">Apple Standard License Agreement</a>.</p>`),
  P('Lararium Premium subscription', `<ul>
<li><strong>Monthly:</strong> ₺99.99 / month · <strong>Yearly:</strong> ₺799.99 / year. The App Store may show prices in your local currency.</li>
<li><strong>3-day free trial:</strong> only for accounts that have not used a trial before. If you cancel before the trial ends, you are not charged.</li>
<li><strong>Auto-renewal:</strong> Payment is charged to your Apple Account when you confirm the purchase. The subscription renews automatically for the same period and price unless cancelled at least 24 hours before the end of the current period; the renewal is charged within the 24 hours before the period ends.</li>
<li><strong>Cancelling:</strong> Manage or cancel your subscription on your iPhone in Settings › Apple Account › Subscriptions. Cancellation takes effect at the end of the current period.</li>
<li>The support screen and deleting your data are always free.</li>
</ul>`),
  P('Health notice', `<p>Lararium is not a health service and does not replace professional psychological support, diagnosis or treatment. In an emergency, call 112 or your local emergency number.</p>`),
  P('Contact', `<p><a href="mailto:${MAIL}">${MAIL}</a></p><p class="note">Last updated: ${DATE_EN}</p>`),
].join('\n');
fs.writeFileSync(dir + '/kosullar.html', page('kosullar.html', 'Kullanım Koşulları', 'Lisans ve abonelik bilgileri.', termsTr + en('Terms of Use', termsEn)));

// ---------- Ana sayfa ----------
const card = (h, t, d) => `<a href="${h}"><section class="panel"><h2>${t}</h2><p class="note">${d}</p></section></a>`;
fs.writeFileSync(dir + '/index.html', page('index.html', 'Lararium', 'Kendine zaman ayırman için küçük bir sığınak. / A small refuge for taking time for yourself.',
  `<div class="cards">
${card('gizlilik.html', 'Gizlilik Politikası', 'Verilerin yalnızca cihazında kalır. / Privacy Policy')}
${card('destek.html', 'Destek', 'Sık sorulanlar ve iletişim. / Support')}
${card('kosullar.html', 'Kullanım Koşulları', 'Lisans ve abonelik bilgileri. / Terms of Use')}
</div>`));
fs.writeFileSync(dir + '/.nojekyll', '');
fs.writeFileSync(dir + '/README.md', `# Lararium site\n\nLararium uygulamasının herkese açık gizlilik politikası, destek ve kullanım koşulları sayfaları (GitHub Pages). Bu depoda uygulama kodu yoktur.\n\nThe public privacy policy, support and terms pages for the Lararium app (GitHub Pages). This repository contains no app code.\n`);
console.log('ok');
