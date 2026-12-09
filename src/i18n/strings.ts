import type { Lang } from "./index";
import { EXTRA } from "./strings.extra";

/**
 * Ekran metinleri: Türkçe kaynak | English | Azərbaycanca
 *
 * Anahtar Türkçe metnin kendisidir. Böylece yeni bir metin eklerken
 * uydurma anahtar üretmek gerekmez; çeviri yoksa metin Türkçe kalır.
 * {0}, {1} yer tutucuları t("...", a, b) ile doldurulur.
 */
const RAW = `
# --- kabuk / gezinme ---
Ana gezinme|Main navigation|Əsas naviqasiya
Açık / koyu tema|Light / dark theme|İşıqlı / qaranlıq tema
Tema|Theme|Tema
Temayı değiştir|Change theme|Temanı dəyiş
Sunucudan yükle|Load from server|Serverdən yüklə
Bu cihazı koru|Keep this device|Bu cihazı qoru
Bu plan başka bir cihazda değişti. Otomatik kayıt, sen karar verene kadar durduruldu.|This plan changed on another device. Auto-save is paused until you decide.|Bu plan başqa cihazda dəyişdi. Avtomatik yaddaş sən qərar verənə qədər dayandı.
Çevrimdışısın — değişiklikler bu cihazda saklanıyor, bağlantı gelince gönderilecek.|You are offline — changes stay on this device and are sent when the connection returns.|Oflaynsan — dəyişikliklər bu cihazda qalır, bağlantı gələndə göndərilir.
Değişiklikler gönderilemedi — bağlantı gelince tekrar denenecek.|Changes could not be sent — they will be retried when the connection returns.|Dəyişikliklər göndərilmədi — bağlantı gələndə yenidən cəhd ediləcək.

# --- giriş ---
ADHD dostu rutin asistanı|ADHD-friendly routine assistant|ADHD-dostu rutin köməkçisi
Tekrar hoş geldin.|Welcome back.|Yenidən xoş gəldin.
Bugün başla.|Start today.|Bu gün başla.
Planını kur, odağını koru, günü kapat. Fazlası yok.|Set your plan, protect your focus, close the day. Nothing more.|Planını qur, fokusunu qoru, günü bağla. Artıq heç nə yox.
Google ile Giriş Yap|Sign in with Google|Google ilə daxil ol
Google ile bağlanılıyor...|Connecting to Google...|Google ilə bağlanılır...
veya|or|və ya
Giriş Yap|Sign in|Daxil ol
Kayıt Ol|Create account|Qeydiyyat
Ad Soyad|Full name|Ad Soyad
E-posta|Email|E-poçt
Şifre|Password|Şifrə
Şifre (tekrar)|Password (repeat)|Şifrə (təkrar)
Giriş yapılıyor...|Signing in...|Daxil olunur...
Hesap oluşturuluyor...|Creating account...|Hesab yaradılır...
Hesabın yok mu? Kayıt ol|No account yet? Sign up|Hesabın yoxdur? Qeydiyyatdan keç
Zaten hesabın var mı? Giriş yap|Already have an account? Sign in|Artıq hesabın var? Daxil ol
Hızlı Deneme|Quick demo|Sürətli sınaq
Demo hesapla gir|Enter with the demo account|Demo hesabla daxil ol
Şifreler eşleşmiyor.|Passwords do not match.|Şifrələr uyğun gəlmir.
Şifre en az 6 karakter olmalı.|Password must be at least 6 characters.|Şifrə ən azı 6 simvol olmalıdır.
Adını gir.|Enter your name.|Adını yaz.

# --- analitik ---
Analiz|Analytics|Analitika
Ritminin fotoğrafı|A snapshot of your rhythm|Ritminin fotosu
Bugün tamamlanan|Completed today|Bu gün tamamlanan
tamamlandı|completed|tamamlandı
Odak süresi (7 gün)|Focus time (7 days)|Fokus vaxtı (7 gün)
sa|h|sa
dk|min|dəq
{0}/{1} gün görev tamamlandı|{0}/{1} days with completed tasks|{0}/{1} gündə tapşırıq tamamlandı
Bu hafta kazandıkların|What you earned this week|Bu həftə qazandıqların
puan|points|xal
{0} görev · seviye {1} {2}|{0} tasks · level {1} {2}|{0} tapşırıq · səviyyə {1} {2}
sonraki: {0}|next: {0}|növbəti: {0}
en yüksek seviye|highest level|ən yüksək səviyyə
Seri: {0} gün|Streak: {0} days|Seriya: {0} gün
bu ay {0}/{1} dondurma hakkı|{0}/{1} freezes left this month|bu ay {0}/{1} dondurma haqqı
Dünü dondur (seriyi koru)|Freeze yesterday (keep the streak)|Dünəni dondur (seriyanı qoru)
Bu hafta yeni rozet yok. Bir görev daha tamamlamak yeterli.|No new badge this week. One more completed task is enough.|Bu həftə yeni nişan yoxdur. Bir tapşırıq daha tamamlamaq kifayətdir.
Toplam {0}/8 rozet · puan yalnızca tamamlanan görevlerden gelir.|{0}/8 badges total · points come only from completed tasks.|Cəmi {0}/8 nişan · xal yalnız tamamlanan tapşırıqlardan gəlir.
Haftalık değerlendirme|Weekly review|Həftəlik dəyərləndirmə
{0}/{1} gün planlı|{0}/{1} planned days|{0}/{1} gün planlı
tamamlama|completion|tamamlama
odak|focus|fokus
devreden|carried over|keçən
{0}/{1} görev tamamlandı|{0}/{1} tasks completed|{0}/{1} tapşırıq tamamlandı
en verimli gün: {0}|best day: {0}|ən məhsuldar gün: {0}
Haftalık özeti görsel olarak indir|Download the weekly summary as an image|Həftəlik xülasəni şəkil kimi endir
Uyku ve tamamlama|Sleep and completion|Yuxu və tamamlama
7 saatten az uyuduğun günlerde tamamlama %{0}, 7 saat ve üzerinde %{1}.|On days you sleep under 7 hours completion is {0}%, at 7+ hours it is {1}%.|7 saatdan az yatdığın günlərdə tamamlama {0}%, 7 saat və yuxarıda {1}%.
Uykuyu korumak doğrudan plana yarıyor.|Protecting your sleep pays straight into the plan.|Yuxunu qorumaq birbaşa plana işləyir.
Fark küçük; başka etkenler de var.|The gap is small; other factors are at play.|Fərq kiçikdir; başqa amillər də var.
{0} az uyku · {1} yeterli uyku günü|{0} short-sleep · {1} enough-sleep days|{0} az yuxu · {1} kifayət yuxu günü
Karşılaştırma için 7 saatin altında ve üstünde en az ikişer gün gerekiyor. Günlükte uyku saatini doldur.|The comparison needs at least two days below and two above 7 hours. Fill in sleep hours in the journal.|Müqayisə üçün 7 saatdan aşağı və yuxarı ən azı ikişər gün lazımdır. Gündəlikdə yuxu saatını doldur.
Süre tahminin tutuyor mu?|Do your time estimates hold?|Vaxt təxminin tutur?
Bir göreve biçtiğin süre ile gerçekte süren süreyi karşılaştırır. 1.0 = tam isabet. 1.4 = o tür işlerde planladığından %40 daha uzun sürüyor. Faiz değil; sadece “tahminim ne kadar gerçekçi” ölçüsü.|It compares the time you budgeted for a task with the time it actually took. 1.0 = exact. 1.4 = that kind of work takes 40% longer than you plan. Not interest; just how realistic your estimate is.|Bir tapşırığa verdiyin vaxtı reallıqda çəkən vaxtla müqayisə edir. 1.0 = tam dəqiq. 1.4 = belə işlər planladığından 40% uzun çəkir. Faiz deyil; sadəcə “təxminim nə qədər realdır” ölçüsü.
{0}× · {1} görev · gerçekte ort. {2} dk|{0}× · {1} tasks · actual avg {2} min|{0}× · {1} tapşırıq · real orta {2} dəq
Hesap verebilirlik (bugün)|Accountability (today)|Hesabatlılıq (bu gün)
{0}/{1} kontrol yanıtlandı|{0}/{1} checks answered|{0}/{1} yoxlama cavablandı
Tamamlanan|Completed|Tamamlanan
Geciken|Overdue|Gecikən
Ertelenen|Delayed|Təxirə salınan
süresi geçmiş|past due|vaxtı keçmiş
görev|tasks|tapşırıq
zamanında|on time|vaxtında
Planlanan süre: {0} dk|Planned time: {0} min|Planlanan vaxt: {0} dəq
Bildirilen çalışma: {0} dk|Reported work: {0} min|Bildirilən iş: {0} dəq
Yalnızca senin bildirdiğin aktiviteler sayılır; tahmin edilen süre istatistiğe eklenmez.|Only activities you report are counted; estimated time is not added to the stats.|Yalnız sənin bildirdiyin aktivlər sayılır; təxmini vaxt statistikaya əlavə olunmur.
başka iş|other work|başqa iş
dinlenme|rest|istirahət
Son bildirimler|Recent reports|Son bildirişlər
Son 7 Gün|Last 7 days|Son 7 gün
Aktif gün: {0}|Active days: {0}|Aktiv gün: {0}
7 gün önce|7 days ago|7 gün əvvəl
Bugün|Today|Bu gün
Son 30 Gün|Last 30 days|Son 30 gün
Saatsiz bekleyen|Unscheduled pending|Saatsız gözləyən
Son Günler|Recent days|Son günlər
{0} tamamlandı|{0} completed|{0} tamamlandı
bitiş {0}|ends {0}|bitiş {0}
Geçmiş yükleniyor...|Loading history...|Tarixçə yüklənir...
Henüz istatistik yok. bugün görev ekle ve takip et.|No stats yet. Add a task today and track it.|Hələ statistika yoxdur. Bu gün tapşırıq əlavə et və izlə.
En yüksek gün 100% kabul edilir; toplam görev sayısı çubukları kısaltmaz.|The best day counts as 100%; the total task count no longer shrinks the bars.|Ən yüksək gün 100% sayılır; ümumi tapşırıq sayı sütunları qısaltmır.

# --- mentor ---
Hesap verebilirlik|Accountability|Hesabatılıq
Saatlik hesap verebilirlik|Hourly accountability|Saatlıq hesabatlılıq
kontroller kapalı|checks off|yoxlamalar bağlı
sonraki kontrol {0}|next check {0}|növbəti yoxlama {0}
program yok|no schedule|proqram yoxdur
AI aktif|AI active|AI aktivdir
Yerel fallback|Local fallback|Yerli fallback
Kontrol et|Check|Yoxla
Mentor ayarları|Mentor settings|Mentor parametrləri
Çok hızlı bastın; {0} sn sonra tekrar dene.|Too fast; try again in {0}s.|Çox tez basdın; {0} san sonra yenidən cəhd et.
AI yanıt veremedi; kural tabanlı mesaj üretildi. Tekrar deneyebilirsin.|AI could not answer; a rule-based message was generated. You can retry.|AI cavab verə bilmədi; qayda əsaslı mesaj yaradıldı. Yenidən cəhd edə bilərsən.
Yeni AI mesajı üretildi.|New AI message generated.|Yeni AI mesajı yaradıldı.
Şu an bekleyen kontrol yok.|No pending check right now.|Hazırda gözləyən yoxlama yoxdur.
Dinlenme modundasın, {0} devam eder.|You are in rest mode, it lasts {0}.|İstirahət rejimindəsən, {0} davam edir.
Bir sonraki kontrolde ilerlemeni soracağım.|I will ask about your progress at the next check.|Növbəti yoxlamada irəliləyişini soruşacağam.
Manuel kontrol başlat|Start a manual check|Manual yoxlama başlat
Yeniden üret|Regenerate|Yenidən yarat
AI yeni mesajı yazıyor…|AI is writing a new message…|AI yeni mesajı yazır…
Günlük başlangıç|Daily launch|Günlük başlanğıc
yenile|refresh|yenilə
Yeniden oluştur|Regenerate|Yenidən yarat
Günlük başlangıç ayarı (kaç madde)|Daily launch setting (how many items)|Günlük başlanğıc ayarı (neçə maddə)
Kaç madde?|How many items?|Neçə maddə?
Oluşturulamadı — yenile'ye bas.|Could not generate — press refresh.|Yaradıla bilmədi — yenilə'yə bas.
Hazırlanıyor...|Preparing...|Hazırlanır...
İlk adımlar|First steps|İlk addımlar
~{0} dk/adım · {1} adım|~{0} min/step · {1} steps|~{0} dəq/addım · {1} addım
Süre (dakika)|Duration (minutes)|Müddət (dəqiqə)
Görev seç...|Pick a task...|Tapşırıq seç...
Adımları üret|Generate steps|Addımları yarat
Kayıtlı ilk adım: {0}|Saved first step: {0}|Yadda saxlanan ilk addım: {0}
AI önerisi|AI suggestion|AI təklifi
Yerel öneri|Local suggestion|Yerli təklif
Tümünü seç|Select all|Hamısını seç
Temizle|Clear|Təmizlə
Seçilenleri alt görev ekle ({0})|Add selected as subtasks ({0})|Seçilənləri alt tapşırıq əlavə et ({0})
İlk adımı kaydet|Save the first step|İlk addımı yadda saxla
İlk adım göreve kaydedildi: “{0}”|First step saved to the task: “{0}”|İlk addım tapşırığa yadda saxlanıldı: “{0}”
{0} adım “{1}” görevine alt görev olarak eklendi.|{0} steps added to “{1}” as subtasks.|{0} addım “{1}” tapşırığına alt tapşırıq kimi əlavə edildi.
Bugünün kontrolleri|Today's checks|Bu günün yoxlamaları
Bugün henüz kontrol yok.|No checks today yet.|Bu gün hələ yoxlama yoxdur.
yanıtlandı|answered|cavablandı
bekliyor|pending|gözləyir
Notun: {0}|Your note: {0}|Qeydin: {0}
Bugünkü aktivite|Today's activity|Bu günkü aktivlik
odak {0}dk · dinlenme {1}dk|focus {0}min · rest {1}min|fokus {0}dəq · istirahət {1}dəq
Henüz aktivite bildirilmedi. Kontrollerde verdiğin cevaplar burada listelenir.|No activity reported yet. The answers you give on checks are listed here.|Hələ aktivlik bildirilmədi. Yoxlamalarda verdiyin cavablar burada göstərilir.
Mentor kontrolü|Mentor check|Mentor yoxlaması
Saatlik kontrol|Hourly check|Saatlıq yoxlama

# --- ayarlar: görünüm ---
Aydınlık Moda Geç|Switch to light mode|İşıqlı rejimə keç
Karanlık Moda Geç|Switch to dark mode|Qaranlıq rejimə keç
İndigo|Indigo|İndiqo
Orman|Forest|Meşə
Okyanus|Ocean|Okean
Kum|Sand|Qum
Böğürtlen|Berry|Moruq
Özel|Custom|Fərdi
Özel tema|Custom theme|Fərdi tema
Ana renk|Primary color|Əsas rəng
Arka plan|Background|Fon
Önizleme|Preview|Önizləmə
Kaydet|Save|Yadda saxla
Kaydedildi|Saved|Yadda saxlanıldı
Varsayılana dön|Back to default|Standarta qayıt
Kaydedilmemiş değişiklik var.|You have unsaved changes.|Yadda saxlanmamış dəyişiklik var.
Renkler tüm uygulamaya anında uygulanır; beğenmezsen Kaydet'e basmadan geri dönebilirsin.|Colors apply to the whole app instantly; if you do not like them, go back without pressing Save.|Rənglər bütün tətbiqə dərhal tətbiq olunur; bəyənməsən Yadda saxla'ya basmadan geri qayıda bilərsən.
Geri al|Revert|Geri qaytar

# --- ayarlar: başlık ---
Ayarlar|Settings|Parametrlər
Senin alanın.|Your space.|Sənin məkanın.
Hesap, mentor, bildirim ve görünüm ayarların — hepsi tek yerde, sakin sakin.|Account, mentor, notifications and appearance — all in one calm place.|Hesab, mentor, bildiriş və görünüş parametrlərin — hamısı bir yerdə, sakitcə.

# --- giriş vitrini ---
Adınız|Your name|Adınız
Hesap Oluştur|Create account|Hesab yarat
Sakin · Net · Nazik|Calm · Clear · Kind|Sakit · Aydın · Mehriban
Günü değil,|Not the day,|Günü deyil,
ritmini kur.|build your rhythm.|ritmini qur.
Karmaşık panolar yok. Sadece bugün, sıradaki adım ve seni yormayan bir akış.|No complicated boards. Just today, the next step, and a flow that does not wear you out.|Mürəkkəb lövhələr yoxdur. Sadəcə bu gün, növbəti addım və səni yormayan axın.
Rutin|Routine|Rutin
Odak|Focus|Fokus
Günlük|Journal|Gündəlik
Firebase yapılandırması eksik olduğu için giriş kapalı.|Sign-in is disabled because the Firebase config is missing.|Firebase konfiqurasiyası olmadığı üçün giriş bağlıdır.
`;

function parse(): Record<Lang, Record<string, string>> {
  const out: Record<Lang, Record<string, string>> = { tr: {}, az: {}, en: {} };
  for (const line of `${RAW}\n${EXTRA}`.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const parts = trimmed.split("|");
    if (parts.length < 2) continue;
    const [tr, en, az] = parts;
    out.tr[tr] = tr;
    if (en) out.en[tr] = en;
    if (az) out.az[tr] = az;
  }
  return out;
}

export const SOURCE_STRINGS = parse();
