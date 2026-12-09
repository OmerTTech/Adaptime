/**
 * Ekran metinleri (2. bölüm): Türkçe kaynak | English | Azərbaycanca
 *
 * strings.ts ile aynı biçim. Anahtar Türkçe metnin kendisidir; çeviri
 * eksikse metin Türkçe kalır. Uzun açıklamalar burada tutulur.
 */
export const EXTRA = `
# --- ayarlar: bölümler ---
Liste görünümü|List view|Siyahı görünüşü
Bildirimler|Notifications|Bildirişlər
Takvim|Calendar|Təqvim
Takvim aboneliği|Calendar subscription|Təqvim abunəliyi
Paylaş|Share|Paylaş
Paylaşım|Sharing|Paylaşım
Özet bildirimleri|Summary notifications|Xülasə bildirişləri
Odak davranışı|Focus behaviour|Fokus davranışı
Olay bazlı sesler|Event sounds|Hadisə səsləri
Özel ses|Custom sound|Fərdi səs
Varsayılan ses|Default sound|Standart səs
Ses dosyası yükle|Upload a sound file|Səs faylı yüklə
Fotoğraf yükle|Upload a photo|Şəkil yüklə
Hesap|Account|Hesab
İlerleme|Progress|İrəliləyiş
Test bildirimi gönder|Send a test notification|Test bildirişi göndər
Toplu düzenle|Bulk edit|Toplu düzəliş
Erteleme süresi (dk)|Snooze time (min)|Təxirə müddəti (dəq)
Mentor en fazla cümle (1-20)|Mentor max sentences (1-20)|Mentor maksimum cümlə (1-20)
En fazla cümle sayısı|Maximum sentence count|Maksimum cümlə sayı
Sekme arka plana geçince sayacı duraklat|Pause the timer when the tab loses focus|Tab arxa plana keçəndə sayğacı dayandır
Odak sırasında uygulama bildirimlerini gösterme|Hide app notifications during focus|Fokus zamanı tətbiq bildirişlərini göstərmə
Tüm görevler birden gösterilir; “kalanı sonra yaparsın” türü rahatlatıcı metinler gizlenir. Varsayılan kapalı.|All tasks show at once; soothing lines like “you can do the rest later” are hidden. Off by default.|Bütün tapşırıqlar birlikdə göstərilir; “qalanı sonra edərsən” kimi rahatladıcı mətnlər gizlədilir. Standart olaraq bağlıdır.
Açıkken başka sekmeye geçince odak sayacı durur; dönünce “Devam” ile sürer. Varsayılan kapalı.|When on, the focus timer stops if you switch tabs and resumes with “Continue”. Off by default.|Açıq olanda başqa taba keçəndə fokus sayğacı dayanır; qayıdanda “Davam” ilə davam edir. Standart olaraq bağlıdır.
AI kapalıyken veya kotada mentör mesajları kural tabanlı üretilir; görev ve bildirim sistemi çalışmaya devam eder.|When AI is off or out of quota, mentor messages come from rules; tasks and notifications keep working.|AI bağlı və ya kvota bitdikdə mentor mesajları qayda əsaslı yaradılır; tapşırıq və bildiriş sistemi işləməyə davam edir.
AI mesajları (Gemini)|AI messages (Gemini)|AI mesajları (Gemini)
Aktivite ve odak geçmişi ayrı koleksiyonlarda tutulur.|Activity and focus history are kept in separate collections.|Aktivlik və fokus tarixçəsi ayrı kolleksiyalarda saxlanılır.
Bir görevi tamamladığında bu adrese tek bir JSON olayı gönderilir (|When you complete a task, one JSON event is sent to this address (|Tapşırığı tamamlayanda bu ünvana bir JSON hadisəsi göndərilir (
). Zapier, Make, n8n veya kendi betiğinle kullanabilirsin. Google Takvim / Notion gibi iki yönlü entegrasyonlar OAuth hesabı gerektirir.|). Use it with Zapier, Make, n8n or your own script. Two-way integrations such as Google Calendar / Notion need an OAuth account.|). Zapier, Make, n8n və ya öz skriptinlə istifadə edə bilərsən. Google Təqvim / Notion kimi ikitərəfli inteqrasiyalar OAuth hesabı tələb edir.
Bu sayfayı Safari'de aç (Chrome'da yükleme olmaz).|Open this page in Safari (installing does not work in Chrome).|Bu səhifəni Safari-də aç (Chrome-da quraşdırma işləmir).
Android'de bildirim için site|For notifications on Android, the site|Android-də bildiriş üçün sayt
ile açılmalı (LAN IP'si http olmaz) ve Chrome'a bildirim izni verilmeli. Bildirimler gecikirse: Android Ayarlar → Uygulamalar → Chrome → Pil → Kısıtlamasız.|must open over (a LAN IP over http will not work) and Chrome needs notification permission. If notifications are late: Android Settings → Apps → Chrome → Battery → Unrestricted.|ilə açılmalıdır (LAN IP http ilə işləmir) və Chrome-a bildiriş icazəsi verilməlidir. Bildirişlər gecikirsə: Android Ayarlar → Tətbiqlər → Chrome → Batareya → Məhdudiyyətsiz.
iOS 16.4+ için push bildirimleri yalnızca ana ekrana eklenmiş uygulamada çalışır; Safari sekmesinde çalışmaz.|On iOS 16.4+ push notifications work only in the app added to the home screen; they do not work in a Safari tab.|iOS 16.4+ üçün push bildirişləri yalnız əsas ekrana əlavə edilmiş tətbiqdə işləyir; Safari tabında işləmir.
İzin verildiğinde uygulama açıkken mentor kontrolleri bildirim olarak gösterilir. Sekme kapalıyken de bildirim istiyorsan aşağıdaki arka plan bildirimlerini aç.|When allowed, mentor checks show as notifications while the app is open. To get them with the tab closed, turn on background notifications below.|İcazə verildikdə tətbiq açıqkən mentor yoxlamaları bildiriş kimi göstərilir. Tab bağlıykən də bildiriş istəyirsənsə, aşağıdaki arxa plan bildirişlərini aç.
Sunucu gönderir; uygulama kapalıyken de gelir. Arka plan bildirimleri açık olmalı. AI kotada değilse mentor mesajları kural tabanlıdır; bildirim başlıkları her zaman şablondur.|The server sends them; they arrive with the app closed. Background notifications must be on. When AI is over quota the mentor messages come from rules; notification titles are always templates.|Server göndərir; tətbiq bağlıykən də gəlir. Arxa plan bildirişləri açıq olmalıdır. AI kvotada deyilsə mentor mesajları qayda əsaslıdır; bildiriş başlıqları həmişə şablondur.
Telefon bildirimleri yine gelir; bu yalnızca uygulama açıkken çıkan masaüstü bildirimlerini susturur.|Phone notifications still arrive; this only mutes desktop notifications shown while the app is open.|Telefon bildirişləri yenə gəlir; bu yalnız tətbiq açıqkən çıxan masaüstü bildirişlərini səssizləşdirir.
Uygulamayı ana ekrandan aç, sonra burada bildirimleri aç.|Open the app from the home screen, then turn notifications on here.|Tətbiqi əsas ekrandan aç, sonra burada bildirişləri aç.
Salt-okunur ICS adresi. Google Takvim → “Takvim ekle → URL ile” bölümüne yapıştır; Apple Takvim “Takvim aboneliği” ile ekler. Saatli ve tamamlanmamış görevler görünür.|Read-only ICS address. Paste it into Google Calendar → “Add calendar → From URL”; Apple Calendar adds it with “Calendar subscription”. Scheduled, unfinished tasks show up.|Yalnız oxumaq üçün ICS ünvanı. Google Təqvim → “Təqvim əlavə et → URL ilə” bölməsinə yapışdır; Apple Təqvim “Təqvim abunəliyi” ilə əlavə edir. Saatlı və tamamlanmamış tapşırıqlar görünür.
Plan ortağı yalnızca bugünün görevlerini görür; günlük, not ve istatistikler paylaşılmaz. Bağlantıdaki “Başladın mı diye sor” düğmesi sana push bildirimi gönderir (3 saatte bir).|Your partner sees only today's tasks; journal, notes and stats are not shared. The “Ask if started” button on the link sends you a push notification (at most every 3 hours).|Plan partnyoru yalnız bu günün tapşırıqlarını görür; gündəlik, qeydlər və statistika paylaşılmır. Linkdəki “Başladın?” düyməsi sənə push bildirişi göndərir (3 saatda bir).
Sunucu her gün planlarının bir kopyasını saklar. Bir şey ters giderse buradan geri dönebilirsin.|The server keeps a copy of your plans every day. If something goes wrong you can restore it here.|Server hər gün planlarının bir kopyasını saxlayır. Bir şey səhv gedərsə buradan geri qaytara bilərsən.
— son 7 gün|— last 7 days|— son 7 gün
Henüz yedek yok.|No backups yet.|Hələ ehtiyat nüsxə yoxdur.
Geri yükleme başarısız.|Restore failed.|Bərpa alınmadı.
Özel fotoğraf kaldırıldı.|Custom photo removed.|Fərdi şəkil silindi.
Özel ses|Custom sound|Fərdi səs
Ses dosyası çok büyük (max 1.5 MB).|The sound file is too large (max 1.5 MB).|Səs faylı çox böyükdür (maks 1.5 MB).
Paylaşım kapatıldı.|Sharing turned off.|Paylaşım bağlandı.
Paylaşım kapatılamadı.|Could not turn sharing off.|Paylaşım bağlana bilmədi.
saat seçilmedi|no hours selected|saat seçilmədi
Oluşturuluyor…|Creating…|Yaradılır…
Görsel çok büyük (max 600 KB)|Image is too large (max 600 KB)|Şəkil çox böyükdür (maks 600 KB)
Hesap silinemedi. Tekrar dene.|Could not delete the account. Try again.|Hesab silinə bilmədi. Yenidən cəhd et.
Profil fotoğrafı güncellendi.|Profile photo updated.|Profil şəkli yeniləndi.
Yüklendi:|Loaded:|Yükləndi:
Yüklü:|Loaded:|Yüklüdür:
puan (son 30 gün)|points (last 30 days)|xal (son 30 gün)
görev tamamlandı|tasks completed|tapşırıq tamamlandı
gün ·|day ·|gün ·
cihaz kayıtlı|device registered|cihaz qeydiyyatdadır
Çıkış Yap|Log out|Çıxış et
# --- yeni tema ayarları ---
Kart rengi|Card color|Kart rəngi
Vurgu ışığı|Glow color|Vurğu işığı
Dört renk birbirinden bağımsızdır: zemini değiştirmek kart rengini ya da ışığı değiştirmez. Kartlar yarı saydam ve bulanık kalır.|The four colors are independent: changing the background does not change the card color or the glow. Cards stay translucent and blurred.|Dörd rəng bir-birindən asılı deyil: fonu dəyişmək kart rəngini və ya işığı dəyişmir. Kartlar yarımşəffaf və bulanıq qalır.
Renkleri AI tamamlasın|Let AI fill in the colors|Rəngləri AI tamamlasın
AI önerisi al|Get AI suggestions|AI təklifi al
Yeni öneriler|New suggestions|Yeni təkliflər
Seç ve önizle|Pick and preview|Seç və önizlə
Yakın tonlar|Neighbouring tones|Yaxın tonlar
Zıt vurgu|Contrasting glow|Zidd vurğu
Üçlü denge|Triad balance|Üçlü balans
# --- bugün ---
Bugünün planı|Today's plan|Bu günün planı
Günün akışı|The flow of the day|Günün axışı
— bugünkü plan|— today's plan|— bu günün planı
Bugün henüz görev yok. Boş sayfa da bir başlangıç.|No tasks today yet. An empty page is a start too.|Bu gün hələ tapşırıq yoxdur. Boş səhifə də başlanğıcdır.
Tek tıkla örnek plan|One-click sample plan|Bir kliklə nümunə plan
Yalnızca şu anki görevi göster|Show only the current task|Yalnız hazırkı tapşırığı göstər
Şu anki görev, tek “Başla” düğmesi ve seçtiğin saat görünür.|You see the current task, one “Start” button and the hour you picked.|Hazırkı tapşırıq, tək “Başla” düyməsi və seçdiyin saat görünür.
Bu cihazdaki planla sunucudaki plan farklı:|The plan on this device differs from the plan on the server:|Bu cihazdaki plan serverdəki plandan fərqlidir:
Sunucudan yükle|Load from server|Serverdən yüklə
Bu cihazı koru|Keep this device|Bu cihazı qoru
Açık / koyu tema|Light / dark theme|İşıqlı / qaranlıq tema
Temayı değiştir|Change theme|Temanı dəyiş
Günlük ilerleme|Daily progress|Günlük irəliləyiş
Görev yok|No tasks|Tapşırıq yoxdur
Aktif görev|Active task|Aktiv tapşırıq
Duraklatıldı|Paused|Dayandırıldı
Aynı anda yapıyorum|I am doing it in parallel|Eyni vaxtda edirəm
İkisini aynı anda yapabiliyorsan sorun değil, “Aynı anda” işaretle; yoksa saatini kaydır.|If you can do both at once it is fine, mark “In parallel”; otherwise move the hour.|İkisini eyni vaxtda edə bilirsənsə problem deyil, “Eyni vaxtda” işarələ; yoxsa saatını dəyiş.
” aynı saat aralığında.|” in the same time range.|” eyni saat aralığında.
Zamanı kaydır|Shift the time|Vaxtı sürüşdür
Görev ekle|Add a task|Tapşırıq əlavə et
Yeni Görev Ekle|Add a new task|Yeni tapşırıq əlavə et
Görev Adı|Task name|Tapşırıq adı
Açıklama|Description|Təsvir
Öncelik|Priority|Prioritet
Süre|Duration|Müddət
Tahmini Süre (dk)|Estimated time (min)|Təxmini müddət (dəq)
Tahmini süre (dk)|Estimated time (min)|Təxmini müddət (dəq)
Yüksek|High|Yüksək
Düşük|Low|Aşağı
İptal|Cancel|Ləğv et
Kaldır|Remove|Sil
Başlık|Title|Başlıq
Hızlı Ekle|Quick add|Sürətli əlavə
Anında görev ekle|Add a task instantly|Dərhal tapşırıq əlavə et
Anında ekle… görev yaz, Enter'a bas (kısayol: N)|Add instantly… type a task, press Enter (shortcut: N)|Dərhal əlavə et… tapşırıq yaz, Enter bas (qısayol: N)
Aynı anda yapılabilir|Can be done in parallel|Eyni vaxtda edilə bilər
Alt görev yap|Make it a subtask|Alt tapşırıq et
Ana görev seç…|Pick a parent task…|Ana tapşırıq seç…
Bağımlılık|Dependency|Asılılıq
Özel renk|Custom color|Fərdi rəng
Özel renk seç|Pick a custom color|Fərdi rəng seç
Bir kez — sadece bugün|Once — today only|Bir dəfə — yalnız bu gün
Bitene kadar her gün|Every day until done|Bitənə qədər hər gün
Her gün yeniden (ritüel)|Every day again (ritual)|Hər gün yenidən (ritual)
Yok — hemen başlanabilir|None — it can start right away|Yox — dərhal başlana bilər
Görevin kapsamı, notlar...|What the task covers, notes...|Tapşırığın əhatəsi, qeydlər...
Bu görevi başka bir görevle aynı saatte yapacaksan işaretle; saat çakışması uyarısı çıkmaz.|Mark this if you will do the task at the same hour as another one; the clash warning stays off.|Bu tapşırığı başqa tapşırıqla eyni saatda edəcəksənsə işarələ; saat toqquşması xəbərdarlığı çıxmaz.
Görev bugüne değil, seçtiğin güne eklenecek.|The task will be added to the day you pick, not today.|Tapşırıq bu günə deyil, seçdiyin günə əlavə olunacaq.
Tek saat yeterli: eksik olan taraf tahmini süreden hesaplanır. Hiç saat vermezsen görev saatsiz kalır ve Başlat'a basınca otomatik planlanır.|One hour is enough: the other side is computed from the estimate. With no hour, the task stays unscheduled and is planned when you press Start.|Bir saat kifayətdir: çatışmayan tərəf təxmini müddətdən hesablanır. Heç saat verməsən tapşırıq saatsız qalır və Başla basanda avtomatik planlanır.
Süre belirlemek zorunda değilsin. Süresiz görevler "Yapılacaklar" listesine eklenir, sonradan zaman planlayabilirsin.|You do not have to set a duration. Tasks without one go to the "To do" list and you can schedule them later.|Müddət vermək məcburi deyil. Müddətsiz tapşırıqlar "Ediləcəklər" siyahısına əlavə olunur, sonra vaxt planlaya bilərsən.
Bitiş saati boş: görev süresiz modda kaydedilir. Sayaç bitişte durmaz, sen bitirene kadar devam eder.|The end hour is empty: the task is saved in open-ended mode. The timer does not stop at an end time; it runs until you finish.|Bitmə saatı boşdur: tapşırıq müddətsiz rejimdə saxlanılır. Sayğac bitmədə dayanmır, sən bitirənə qədər davam edir.
Görev büyük görünüyorsa başlamayı kolaylaştırır: tek küçük adım.|If the task feels big, this makes starting easier: one small step.|Tapşırıq böyük görünürsə başlamağı asanlaşdırır: bir kiçik addım.
İlk 2 dakikada ne yapacaksın?|What will you do in the first 2 minutes?|İlk 2 dəqiqədə nə edəcəksən?
İlk 2 dakikada ne yapacaksın? Tek cümle yeter.|What will you do in the first 2 minutes? One sentence is enough.|İlk 2 dəqiqədə nə edəcəksən? Bir cümlə kifayətdir.
Örn: Dosyayı aç, başlığı yaz|e.g. Open the file, write the title|Məs: Faylı aç, başlığı yaz
Örn: ilk paragrafı yaz|e.g. write the first paragraph|Məs: ilk paraqrafı yaz
Örn: Kodlama Çalışması|e.g. Coding session|Məs: Kodlaşdırma işi
Örn: 45|e.g. 45|Məs: 45
Örn: Akşam 5'ten sonra 2 saat kod yazıp, 1 saat spor yapıp, gece anime izleyeceğim|e.g. After 5 pm I will code for 2 hours, exercise for 1 hour and watch anime at night|Məs: Axşam 5-dən sonra 2 saat kod yazıb, 1 saat idman edib, gecə anime izləyəcəyəm
Aynı anda başka bir görevle yapılabilir|Can be done at the same time as another task|Başqa tapşırıqla eyni vaxtda edilə bilər
Aynı anda başka bir görevle yapılıyor|Being done at the same time as another task|Başqa tapşırıqla eyni vaxtda edilir
Gerçek çalışma:|Actual work:|Real iş:
Süreyi güncelle|Update the duration|Müddəti yenilə
Pomodoro ile geçirilen:|Time spent with pomodoro:|Pomodoro ilə keçən:
Boşa giden zamanı veya durdurmayı unuttuğun kısmı çıkar; istatistik ve tahmin bu süreyi kullanır.|Take out wasted time or the part you forgot to stop; stats and estimates use this time.|Boşa gedən vaxtı və ya dayandırmağı unutduğun hissəni çıxart; statistika və təxmin bu müddəti istifadə edir.
Geçmişte bu tür işler tahmininden|In the past this kind of work took|Keçmişdə belə işlər təxminindən
sürdü (|took (|çəkdi (
Görevlerin, aktivite kayıtların ve odak oturumların hesabına bağlı olarak sunucuda saklanır. Bu buton görev verilerini kalıcı olarak siler.|Your tasks, activity records and focus sessions are stored on the server with your account. This button deletes the task data for good.|Tapşırıqların, aktivlik qeydlərin və fokus sessiyaların hesabına bağlı olaraq serverdə saxlanılır. Bu düymə tapşırıq məlumatlarını həmişəlik silir.
Hesap silme geri alınamaz: görevler, günlük, yedekler ve bildirim kayıtları sunucudan kaldırılır.|Deleting the account cannot be undone: tasks, journal, backups and notification records are removed from the server.|Hesabın silinməsi geri qaytarıla bilməz: tapşırıqlar, gündəlik, ehtiyat nüsxələr və bildiriş qeydləri serverdən silinir.
# --- zaman çizelgesi / görevler ---
— önce süre seç|— pick a duration first|— əvvəlcə müddət seç
— sıralamak için tutup sürükle, üzerine bırakınca yer değiştirir|— drag to reorder; drop on another item to swap|— sıralamaq üçün tut və sürü; başqasının üstünə buraxdıqda yerini dəyişir
— sürükleyip başka saate bırak|— drag and drop on another hour|— sürüşdür və başqa saata burax
— yapılmazsa ne olacak|— what happens if it is not done|— edilməsə nə olar
+ butonu ile ilk görevinizi ekleyin.|Add your first task with the + button.|İlk tapşırığınızı + düyməsi ilə əlavə edin.
∥ aynı anda|∥ in parallel|∥ eyni vaxtda
● canlı|● live|● canlı
● Canlı|● Live|● Canlı
● Duraklatıldı|● Paused|● Dayandırıldı
Adım ekle|Add a step|Addım əlavə et
Yeni adım...|New step...|Yeni addım...
Alt görev|Subtask|Alt tapşırıq
Alt görevlere böl|Split into subtasks|Alt tapşırıqlara böl
Alt görevi düzenle|Edit the subtask|Alt tapşırığı düzəlt
Alt görevden çıkar (Yapılacaklar'a taşır)|Remove from the parent (moves it to To do)|Alt tapşırıqdan çıxart (Ediləcəklərə keçir)
Alt görevleri aç|Show subtasks|Alt tapşırıqları aç
Alt görevleri kapat|Hide subtasks|Alt tapşırıqları bağla
Açıklamadan alt görev listesi çıkar|Turn the description into a subtask list|Təsvirdən alt tapşırıq siyahısı çıxart
Açıklamayı yaz, alt görevlere bölsün.|Write the description and let it split the work into subtasks.|Təsviri yaz, alt tapşırıqlara bölsün.
AI yok: açıklama satırlarından bölündü|No AI: split from the description lines|AI yoxdur: təsvir sətirlərindən bölündü
Görevleri seç ve hepsine aynı işlemi uygula|Select tasks and apply the same action to all|Tapşırıqları seç və hamısına eyni əməliyyatı tətbiq et
Görevleri seç; seçtiğin hepsine aynı işlemi uygula.|Select tasks; the action applies to every selected task.|Tapşırıqları seç; seçdiyin hamısına eyni əməliyyat tətbiq olunur.
Seçilecek görev yok.|No task to select.|Seçiləcək tapşırıq yoxdur.
Seç…|Select…|Seç…
Seçili görevleri taşı|Move the selected tasks|Seçilmiş tapşırıqları köçür
Seçimi temizle|Clear the selection|Seçimi təmizlə
Seçimi kapat|Close the selection|Seçimi bağla
Seçilenleri saatlerinden çıkarıp yapılacaklara taşır|Takes them off the schedule into the to-do list|Onları saatlərindən çıxarıb ediləcəklərə keçirir
Planı kaldır|Clear the schedule|Planı sil
Planı Kaldır|Clear the schedule|Planı sil
Planı kaldır: görevi saatlerinden ayır ve yapılacaklar listesine geri taşı|Clear the schedule: take the task off its hours and back to the to-do list|Planı sil: tapşırığı saatlərindən ayır və ediləcəklər siyahısına qaytar
Taşı|Move|Köçür
Boşluklara yerleştir|Fill the gaps|Boşluqlara yerləşdir
Önceliğe göre bugünün boş aralıklarına yerleştir|Fill today's free slots by priority|Prioritetə görə bu günün boş aralıqlarına yerləşdir
görev boşluklara yerleştirildi.|tasks were placed in the gaps.|tapşırıq boşluqlara yerləşdirildi.
Daha az göster|Show less|Daha az göstər
Daha fazlasını göster|Show more|Daha çox göstər
Tümünü göster|Show all|Hamısını göstər
Tümünü taşı|Move all|Hamısını köçür
Dünden devam edenler (|Carried over from yesterday (|Dündən davam edənlər (
Dünün tamamlanmamış tüm görevlerini bugünün planına taşı|Move every unfinished task from yesterday into today's plan|Dünün tamamlanmamış bütün tapşırıqlarını bu günün planına köçür
Bugünün planına taşı|Move to today's plan|Bu günün planına köçür
Bugüne taşı|Move to today|Bu günə köçür
Bugüne taşı, atla veya sil|Move to today, skip or delete|Bu günə köçür, keç və ya sil
Başka güne|Another day|Başqa günə
Başka güne taşı|Move to another day|Başqa günə köçür
Yarına taşı|Move to tomorrow|Sabaha köçür
Yarına devret|Carry to tomorrow|Sabaha keçir
Bugünlük bırak|Leave it for today|Bu günlük burax
Listeyi göster|Show the list|Siyahını göstər
Kaçırılan tekrarlar (|Missed repeats (|Buraxılmış təkrarlar (
Tekrarı sil|Delete the repeat|Təkrarı sil
Düzenle|Edit|Düzəlt
Düzenle / zaman ver|Edit / set a time|Düzəlt / vaxt ver
Küçült|Shrink it|Kiçilt
Görevi düzenleyip küçült|Edit the task and make it smaller|Tapşırığı düzəldib kiçilt
Görevi düzenle|Edit the task|Tapşırığı düzəlt
Görevi kaldır|Remove the task|Tapşırığı sil
Görevin sırasını değiştir|Change the task order|Tapşırığın sırasını dəyiş
Sırayı değiştir — sürükle veya 1 sn basılı tut|Change the order — drag or press and hold for 1 s|Sıranı dəyiş — sürüşdür və ya 1 san basılı tut
Kopyala (kopya yapılacaklara eklenir, kalemle düzenle)|Copy (the copy goes to the to-do list, edit it with the pencil)|Kopyala (kopya ediləcəklərə əlavə olunur, qələmlə düzəlt)
Kopyala (kopya yapılacaklara eklenir)|Copy (the copy goes to the to-do list)|Kopyala (kopya ediləcəklərə əlavə olunur)
Kopyala (yapılacak olarak eklenir)|Copy (added as a to-do)|Kopyala (ediləcək kimi əlavə olunur)
Kalem simgesiyle bu göreve planlı bir saat verebilirsin. Sıralamak için tutamaçtan çek ya da 1 saniye basılı tut; başka bir görevin üzerine bırakınca ikisi yer değiştirir.|Use the pencil icon to give this task a scheduled hour. To reorder, drag the handle or press and hold for one second; drop it on another task and the two swap.|Qələm işarəsi ilə bu tapşırığa planlı saat verə bilərsən. Sıralamaq üçün tutacaqdan çək və ya 1 saniyə basılı tut; başqa tapşırığın üstünə buraxdıqda ikisi yerini dəyişir.
Kalanı burada bekliyor; hepsini bugün bitirmek zorunda değilsin. Tümünü görmek için Ayarlar → Liste görünümü’nden bu gösterimi kapatabilirsin.|The rest wait here; you do not have to finish it all today. To see every task at once, turn this display off in Settings → List view.|Qalanı burada gözləyir; hamısını bu gün bitirmək məcburi deyil. Hamısını görmək üçün Parametrlər → Siyahı görünüşü’ndən bu göstərilişi bağlaya bilərsən.
Bu uyarıyı bir daha gösterme|Do not show this warning again|Bu xəbərdarlığı bir daha göstərmə
Yapılacaklar|To do|Ediləcəklər
Yapılacaklara al|Move to the to-do list|Ediləcəklərə keçir
Saatsiz bekleyen|Waiting without a time|Saatsız gözləyən
saatsiz görev · Yapılacaklar'da bekliyor|unscheduled task · waiting in To do|saatsız tapşırıq · Ediləcəklərdə gözləyir
Henüz görev eklenmedi · + ile bir tane ekle|No tasks yet · add one with +|Hələ tapşırıq yoxdur · + ilə birini əlavə et
Henüz görev eklenmedi.|No tasks added yet.|Hələ tapşırıq əlavə edilmədi.
Planlanan görevler|Scheduled tasks|Planlı tapşırıqlar
Planlanmış görev yok|No scheduled tasks|Planlı tapşırıq yoxdur
Seçili günün planı|The plan for the selected day|Seçilmiş günün planı
seçili|selected|seçili
görev seçili|tasks selected|tapşırıq seçili
görev daha|more tasks|tapşırıq daha
görev yok|no tasks|tapşırıq yoxdur
açık görev ·|open tasks ·|açıq tapşırıq ·
açık görev|open tasks|açıq tapşırıq
Günün görevleri|Tasks of the day|Günün tapşırıqları
Bugüne dön|Back to today|Bu günə qayıt
Bugünün tarihine dön|Back to today's date|Bu günün tarixinə qayıt
Önceki ay|Previous month|Əvvəlki ay
Sonraki gün|Next day|Növbəti gün
Önceki gün|Previous day|Əvvəlki gün
Önceki yıl|Previous year|Əvvəlki il
Sonraki yıl|Next year|Növbəti il
Gün|Day|Gün
Başlangıç|Start|Başlanğıc
Bitiş|End|Bitmə
Başlık / saat düzenle|Edit the title or hour|Başlığı və ya saatı düzəlt
Birden çok görevi birlikte taşı|Move several tasks together|Bir neçə tapşırığı birlikdə köçür
Bu güne ekle|Add to this day|Bu günə əlavə et
Bu gün için plan yok. Sağ alttaki + ile görev ekleyebilirsin.|No plan for this day. Add a task with the + at the bottom right.|Bu gün üçün plan yoxdur. Sağ altdaki + ilə tapşırıq əlavə edə bilərsən.
Vazgeç|Give up|Imtina et
Seç|Select|Seç
Tamamlandı işaretle|Mark as done|Tamamlandı işarələ
Bitişi 5 dk öne al|Finish 5 min earlier|Bitməni 5 dəq irəli çək
Bitişi 5 dk uzat|Extend the end by 5 min|Bitməni 5 dəq uzat
Pass geç|Skip|Keç
Pass geçildi|Skipped|Keçildi
# --- odak ---
Başlat|Start|Başlat
Çık|Exit|Çıx
Bugün odak|Today's focus|Bu gün fokus
Kendini kaptır.|Let yourself sink in.|Özünü burax.
Hazır planlar|Ready-made plans|Hazır planlar
Görev seçme|No task picked|Tapşırıq seçilməyib
Görev:|Task:|Tapşırıq:
Göreve bağla|Link to a task|Tapşırığa bağla
Görevi ayır|Unlink the task|Tapşırığı ayır
Özel süre|Custom duration|Fərdi müddət
SÜRE BİTTİ ·|TIME IS UP ·|MÜDDƏT BİTDİ ·
geçen süre|elapsed|keçən müddət
Başlangıç zamanını düzelt|Fix the start time|Başlanğıc vaxtını düzəlt
Başlangıç Zamanını Düzelt|Fix the Start Time|Başlanğıc Vaxtını Düzəlt
Başlangıcı da buna çek|Move the start to this too|Başlanğıcı da buna çək
Bu göreve gerçekte başladığınız zamanı girin.|Enter the time you really started this task.|Bu tapşırığa həqiqətən başladığın vaxtı gir.
Bu saati görevin planlanan başlangıcı yapar|Makes this hour the planned start of the task|Bu saatı tapşırığın planlı başlanğıcı edir
Bu görevi üstteki odak kartında göster|Show this task in the focus card above|Bu tapşırığı yuxarıdaki fokus kartında göstər
Düzenle (başlık, saat, süre) — görev çalışırken de açık|Edit (title, hour, duration) — open while the task runs too|Düzəlt (başlıq, saat, müddət) — tapşırıq işləyərkən də açıqdır
Flow: süre uzadı, kalan planı yeniden ayarla (kes / kaydır / dengele)|Flow: the time ran over; rebalance the rest of the plan (cut / shift / balance)|Flow: müddət uzandı, qalan planı yenidən qur (kəs / sürüşdür / balansla)
Yapılacaklara al|Move to the to-do list|Ediləcəklərə keçir
Sayaç gerçek zaman damgasıyla çalışır; sekme arka planda olsa da süre doğru hesaplanır.|The timer uses real timestamps; the time is correct even if the tab is in the background.|Sayğac real vaxt damğası ilə işləyir; tab arxa planda olsa da müddət düzgün hesablanır.
Bu görevi başlat|Start this task|Bu tapşırığı başlat
Şimdi ne yapmalıyım?|What should I do now?|İndi nə etməliyəm?
Hemen başla|Start now|Dərhal başla
dk pomodoro ile başla|min pomodoro|dəq pomodoro ilə başla
Süresiz başlat (bitiş saati yok, flow modu)|Start open-ended (no end hour, flow mode)|Müddətsiz başlat (bitmə saatı yoxdur, flow rejimi)
Bitiş saati işlemez; geçen süre sayılır|The end hour does not apply; elapsed time counts|Bitmə saatı işləmir; keçən müddət sayılır
Odak sonunda mola gelir; dakikalar bu göreve işlenir|A break follows the focus; the minutes go to this task|Fokusun sonunda fasilə gəlir; dəqiqələr bu tapşırığa yazılır
Diğerlerini duraklat|Pause the others|Digərlərini dayandır
görev aynı anda çalışıyor · seçmek için dokun|tasks run at the same time · tap to choose|tapşırıq eyni vaxtda işləyir · seçmək üçün toxun
görev aynı anda çalışıyor. Tek göreve odaklanmak için diğerlerini duraklat.|tasks run at the same time. Pause the others to focus on one.|tapşırıq eyni vaxtda işləyir. Tək tapşırığa fokuslanmaq üçün digərlərini dayandır.
Sırala (|Sort (|Sırala (
Öncelik · deadline · planlı saat · ertelenme puana göre sıralı.|Ordered by priority · deadline · planned hour · postponement score.|Prioritet · son tarix · planlı saat · təxirə balına görə sıralanır.
kez ertelendi. Bu kadar ertelenen iş genelde fazla büyüktür: küçültmeyi veya alt görevlere bölmeyi dene.|times postponed. Work postponed this much is usually too big: try shrinking it or splitting it into subtasks.|dəfə təxirə salındı. Bu qədər təxirə salınan iş adətən çox böyükdür: kiçiltməyi və ya alt tapşırıqlara bölməyi sına.
” henüz bitmedi. Yine de başlarsan iki iş birden açık kalır.|” is not finished yet. If you start anyway, two tasks stay open.|” hələ bitməyib. Yenə də başlasan, iki iş birlikdə açıq qalır.
Önce “|First “|Əvvəlcə “
Başka bir şey yapmak istiyorum|I want to do something else|Başqa bir şey etmək istəyirəm
Sadece ilk görevi göster|Show only the first task|Yalnız ilk tapşırığı göstər
Tüm görevleri sırayla listele|List every task in order|Bütün tapşırıqları sıra ilə sadala
İlk adım:|First step:|İlk addım:
Odak sayacı açık kalmış|The focus timer was left running|Fokus sayğacı açıq qalıb
Odak sayacı açık kalmış|The focus timer was left running|Fokus sayğacı açıq qalıb
Kapalıyken de çalıştım, süreyi ekle|I worked while it was off; add the time|Bağlıykən də işlədim, müddəti əlavə et
Gerçekten ara verdiysen bu süre odak sayılmadan kalsın|If you really took a break, leave this time out of focus|Həqiqətən fasilə verdinsə bu müddət fokus sayılmasın
Çalışmadım, sayılmasın|I did not work; do not count it|İşləmədim, sayılmasın
Uygulama kapalıyken|While the app was closed|Tətbiq bağlıykən
Uygulama kapalıyken de çalışmaya devam ettiysen bu süreyi odak süresine ekle|If you kept working while the app was closed, add this time to your focus time|Tətbiq bağlıykən də işləməyə davam etdisə, bu müddəti fokus müddətinə əlavə et
odak olarak yazılmadı ve görev|was not written as focus and the task|fokus kimi yazılmadı və tapşırıq
duraklatıldı.|was paused.|dayandırıldı.
geçti. Bu süre|passed. This time|keçdi. Bu müddət
# --- kontrol / mentor ---
Şimdi kontrol et|Check now|İndi yoxla
Yeni bir mentor mesajı üret|Generate a new mentor message|Yeni mentor mesajı yarat
Yeni bir mentor mesajı üret (eski bekleyen mesajın yerini alır)|Generate a new mentor message (replaces the pending one)|Yeni mentor mesajı yarat (gözləyən köhnənin yerini alır)
Mentor yanıtı|Mentor reply|Mentor cavabı
Mentor yanıtı en az 1, en fazla|Mentor reply at least 1, at most|Mentor cavabı ən azı 1, ən çoxu
cümle yazar.|sentences.|cümlə yazır.
Şimdi sor|Ask now|İndi sor
Yanındayım|I am here with you|Yanındayam
Kısa cevap yeter; flow bozulmasın.|A short answer is enough; keep the flow.|Qısa cavab kifayətdir; axın pozulmasın.
Şu anda ne yapıyorsun? Kısaca anlatabilirsin...|What are you doing now? Tell me briefly...|İndi nə edirsən? Qısaca danış...
Şu anda ne yapıyorsun? Kısa bir kelime ya da uzun bir not...|What are you doing now? One word or a long note...|İndi nə edirsən? Bir söz və ya uzun qeyd...
Yanıtla|Answer|Cavab ver
Tamamladım|I finished|Bitirdim
Göreve başla|Start the task|Tapşırığa başla
Başka işle meşgulüm|I am busy with something else|Başqa işlə məşğulam
Başka iş|Other work|Başqa iş
Başlamadı|Did not start|Başlamadı
Diğer|Other|Digər
İş|Work|İş
Kişisel|Personal|Şəxsi
Sağlık|Health|Sağlamlıq
Düşük|Low|Aşağı
Yüksek|High|Yüksək
şimdi|now|indi
süresiz|open-ended|müddətsiz
# --- günlük ---
Günlük|Journal|Gündəlik
Bugün nasıldı?|How was today?|Bu gün necə keçdi?
"Sonraki adımlar" alanına yazdığın satırlar, "Görev çıkar" ile bir tıkla yapılacaklar listene dönüşür. Mentor, günlüğündeki son notu okuyarak saatlik kontrol mesajlarını kişiselleştirir.|Lines you write under "Next steps" turn into your to-do list with one click on "Extract tasks". The mentor reads your latest note and personalises the hourly check messages.|"Növbəti addımlar" sahəsinə yazdığın sətirlər, "Tapşırıq çıxart" ilə bir kliklə ediləcəklər siyahına çevrilir. Mentor gündəlikdəki son qeydini oxuyaraq saatlıq yoxlama mesajlarını fərdiləşdirir.
(virgülle ayır)|(separate with commas)|(vergüllə ayır)
(boş)|(empty)|(boş)
Görev çıkar|Extract tasks|Tapşırıq çıxart
Bugün|Today|Bu gün
bugün|today|bu gün
Dün gece uyku (saat)|Sleep last night (hours)|Dünən gecə yuxu (saat)
Çok kötü|Very bad|Çox pis
Kötü|Bad|Pis
İyi|Good|Yaxşı
Henüz günlük kaydı yok.|No journal entry yet.|Hələ gündəlik qeydi yoxdur.
Bu gün için kayıt var. Form boş; düzenlemek için aç.|There is an entry for this day. The form is empty; open it to edit.|Bu gün üçün qeyd var. Forma boşdur; düzəltmək üçün aç.
Geçmiş günler|Past days|Keçmiş günlər
İpucu|Tip|İpucu
İstatistikte uyku ile tamamlama oranı karşılaştırılır. Boş bırakırsan hesaba katılmaz.|Stats compare sleep with your completion rate. Leave it empty and it is ignored.|Statistikada yuxu ilə tamamlama nisbəti müqayisə olunur. Boş buraxsan hesaba alınmır.
AI erişilemedi; öneriler günlüğündeki satırlardan yerel olarak çıkarıldı.|AI was unreachable; suggestions were taken locally from the journal lines.|AI-yə çatmaq olmadı; təkliflər gündəlik sətirlərindən yerli olaraq çıxarıldı.
Günlükten çıkan görevler|Tasks found in the journal|Gündəlikdən çıxan tapşırıqlar
Önerileri gözden geçir; istemediklerinin seçimini kaldır. Seçilenler yapılacaklar listesine eklenir.|Review the suggestions; deselect what you do not want. The selected ones go to your to-do list.|Təklifləri nəzərdən keçir; istəmədiklərini seçimdən çıxar. Seçilənlər ediləcəklər siyahısına əlavə olunur.
# --- arama ---
Görev ara|Search tasks|Tapşırıq axtar
Görev, açıklama veya adım ara…|Search a task, description or step…|Tapşırıq, təsvir və ya addım axtar…
Eşleşen görev yok.|No matching task.|Uyğun tapşırıq yoxdur.
Yazmaya başla.|Start typing.|Yazmağa başla.
her yerden açar,|opens from anywhere,|hər yerdən açır,
kapatır.|closes it.|bağlayır.
# --- şablonlar / rutin ---
Görev|Task|Tapşırıq
Hazır şablonlar|Ready-made templates|Hazır şablonlar
Şablonlar|Templates|Şablonlar
Şablonlarım|My templates|Şablonlarım
Yeni şablon|New template|Yeni şablon
Şablon adı (örn. Sabah rutini)|Template name (e.g. Morning routine)|Şablon adı (məs. Səhər rutini)
Kısa açıklama — opsiyonel|Short description — optional|Qısa təsvir — istəyə bağlı
AI ile Oluştur|Create with AI|AI ilə yarat
AI ile Rutin Oluştur|Create a routine with AI|AI ilə rutin yarat
Rutin Oluştur|Create routine|Rutin yarat
Şablon Kullan|Use a template|Şablondan istifadə et
Şablonlarım|My templates|Şablonlarım
İlk seti başlat|Start the first set|İlk seti başlat
Görevler saatsiz eklenir; saatlerini sonra planlayabilirsin.|Tasks are added without hours; you can schedule them later.|Tapşırıqlar saatsız əlavə olunur; saatlarını sonra planlaya bilərsən.
Kendi şablonlarını oluşturmak için giriş yapmalısın.|Sign in to create your own templates.|Öz şablonlarını yaratmaq üçün daxil olmalısan.
Henüz kendi şablonun yok. “Yeni şablon” ile sık yaptığın bir günü şablon olarak kaydet.|No templates of your own yet. Use “New template” to save a day you repeat often.|Hələ öz şablonun yoxdur. “Yeni şablon” ilə tez-tez etdiyin bir günü şablon kimi saxla.
Yükleniyor…|Loading…|Yüklənir…
Başla|Start|Başlat
Nefesi atla, başla|Skip the breath, start|Nəfəsi keç, başlat
Eklenen süre:|Added time:|Əlavə olunan müddət:
Kazanılan süre:|Time gained:|Qazanılan müddət:
Kalan süre:|Time left:|Qalan müddət:
Yeni zaman çizelgesi:|New timeline:|Yeni zaman cədvəli:
değişikliği uygulanacak|change will apply|dəyişikliyi tətbiq olunacaq
Ne kadar süre eklensin?|How much time should be added?|Nə qədər müddət əlavə olunsun?
Ek süre|Extra time|Əlavə müddət
Gerek yok, süre uzamasın|No need, keep the time|Lazım deyil, müddət uzanmasın
Kaydır|Shift|Sürüşdür
Süre uzadığında kalan planı gerçeğe uydurur.|When time runs over, it fits the rest of the plan to reality.|Müddət uzandıqda qalan planı reallığa uyğunlaşdırır.
planlanan süreyi aştı. Önce|passed the planned time. First|planlanan müddəti keçdi. Əvvəlcə
uzadığını seç, sonra bu süreyi nasıl karşılayacağını:|pick how long it ran over, then how to cover the time:|nə qədər uzandığını seç, sonra bu müddəti necə ödəyəcəyini:
bitiş|ends|bitmə
Duraklama süresi|Snooze time|Dayandırma müddəti
Duraklatıldı|Paused|Dayandırıldı
durduruldu. Kaybedilen süre ne olsun?|stopped. What should happen to the lost time?|dayandırıldı. İtirilən müddət nə olsun?
Gün bitişi (şu an)|Day end (now)|Gün bitməsi (indi)
Herşeyi ileri al|Shift everything forward|Hər şeyi irəli çək
boşluktan karşılandı|covered by free time|boşluqdan ödənildi
Boşluktan karşılandı|Covered by free time|Boşluqdan ödənildi
Saatli görev yok; görsel önizleme yalnızca planlı görevlerde görünür.|No scheduled task; the visual preview shows only for planned tasks.|Saatlı tapşırıq yoxdur; görsel önizləmə yalnız planlı tapşırıqlarda görünür.
Erken Bitiş|Early finish|Erkən bitmə
Boş ver|Never mind|Boş ver
Geri Dön|Go back|Geri qayıt
Mevcut gün bitişi:|Current day end:|Mövcud gün bitməsi:
Gün bitişi:|Day end:|Gün bitməsi:
dakika kaldı ama erken bitirebilirsin.|minutes left but you can finish early.|dəqiqə qaldı amma erkən bitirə bilərsən.
dakika dinlenme sürenize eklendi. Gün aynı saatte biter.|minutes were added to your rest. The day still ends at the same hour.|dəqiqə istirahət müddətinə əlavə olundu. Gün eyni saatda bitir.
dakika sonraki görevlere aktarılır. Gün|minutes go to the next tasks. The day|dəqiqə növbəti tapşırıqlara keçir. Gün
Sonraki Görevlere Çek|Push to the next tasks|Növbəti tapşırıqlara çək
Günü kapat|Close the day|Günü bağla
Saat çakışması|Time clash|Saat toqquşması
aynı saat aralığına denk geliyor. Bunları aynı anda mı yapacaksın?|falls in the same time range. Will you do them at the same time?|eyni saat aralığına düşür. Bunları eyni vaxtda edəcəksən?
Evet, aynı anda yapacağım|Yes, at the same time|Bəli, eyni vaxtda edəcəyəm
Şimdilik geç|Skip for now|Hələlik keç
Saatini değiştir|Change its hour|Saatını dəyiş
# --- giriş hataları / PWA ---
E-posta veya şifre hatalı.|Wrong email or password.|E-poçt və ya şifrə səhvdir.
Geçersiz e-posta adresi.|Invalid email address.|Yanlış e-poçt ünvanı.
Şifre gerekli.|Password is required.|Şifrə tələb olunur.
Google ile giriş başlatılamadı (|Google sign-in could not start (|Google ilə daxil olma başlamadı (
Giriş başarısız (|Sign-in failed (|Daxil olma alınmadı (
Adaptime'i ana ekrana ekle; uygulama gibi açılsın.|Add Adaptime to the home screen; it opens like an app.|Adaptime-i əsas ekrana əlavə et; tətbiq kimi açılsın.
iPhone'da bildirim için: Safari → Paylaş →|Notifications on iPhone: Safari → Share →|iPhone-da bildiriş üçün: Safari → Paylaş →
, sonra uygulamayı ana ekrandan aç.|, then open the app from the home screen.|, sonra tətbiqi əsas ekrandan aç.
Aç|Open|Aç
Bu olayda ses çıkarma|Stay silent for this event|Bu hadisədə səs çıxarma
Seriyi sıfırla|Reset the streak|Seriyanı sıfırla
Tarayıcı service worker desteklemiyor.|The browser does not support service workers.|Brauzer service worker dəstəkləmir.
Salt okunur plan — düzenlenemez|Read-only plan — cannot be edited|Yalnız oxunan plan — düzəldilə bilməz
Salt okunur plan|Read-only plan|Yalnız oxunan plan
Bağlantı kapatılmış veya yenilenmiş olabilir.|The link may be disabled or rotated.|Link bağlanmış və ya yenilənmiş ola bilər.
Bugün için plan henüz oluşturulmamış.|No plan for today yet.|Bu gün üçün plan hələ yaradılmayıb.
Dürtmeler 3 saatte bir gönderilebilir; plan arkadaşın push bildirimi alır.|Nudges can be sent once every 3 hours; your partner gets a push notification.|Dürtmələr 3 saatda bir göndərilə bilər; plan dostu push bildirişi alır.
Başladın mı diye sor|Ask if started|Başladın? diyə sor
Aynı anda yapıyorum|In parallel|Eyni vaxtda edirəm
Son 30 Gün|Last 30 days|Son 30 gün
Son 7 Gün|Last 7 days|Son 7 gün
Son Günler|Recent days|Son günlər
İkincil kartlar sayfanın sonunda: ana akışı bölmesin.|Secondary cards sit at the bottom: they do not break the main flow.|İkincil kartlar səhifənin sonundadır: əsas axışı bölməsin.
# --- bugün kartı / görünümler ---
Bugünün önceliği|Today's priority|Bu günün prioriteti
Yeni görev ekle|Add a new task|Yeni tapşırıq əlavə et
Şu an aktif görev yok|No active task right now|Hazırda aktiv tapşırıq yoxdur
Deadline tanımlı değil|No deadline set|Son tarix təyin edilməyib
Sonraki mentor kontrolü|Next mentor check|Növbəti mentor yoxlaması
Ayarlardan aç|Turn it on in Settings|Parametrlərdən aç
saat görünümü|hour view|saat görünüşü
dijital saat|digital clock|rəqəmsal saat
Kural tabanlı mesajlar|Rule-based messages|Qayda əsaslı mesajlar
· kontroller kapalı|· checks off|· yoxlamalar bağlı
Kapalı|Off|Bağlı
Açık|On|Açıq
Sade mod|Simple mode|Sadə rejim
Ekle|Add|Əlavə et
Kontrol|Check|Yoxla
Saat görünümü|Clock view|Saat görünüşü
Dijital görünümü|Digital view|Rəqəmsal görünüş
Timeline görünümü|Timeline view|Timeline görünüşü
Mentor ekranını aç|Open the mentor screen|Mentor ekranını aç
Devam ediyor|In progress|Davam edir
Bugün {0}/{1} görev tamamlandı, {2} dk odak kaydı var.|Today {0}/{1} tasks completed, {2} min of focus recorded.|Bu gün {0}/{1} tapşırıq tamamlandı, {2} dəq fokus qeydə alındı.
Bugün neler yaşadın? Gelişimini yaz.|What happened today? Write your progress.|Bu gün nələr yaşadın? İrəliləyişini yaz.
{0}: {1}/{2} tamamlandı · {3}dk odak|{0}: {1}/{2} completed · {3} min focus|{0}: {1}/{2} tamamlandı · {3} dəq fokus
tamamlandı · 0dk odak|completed · 0 min focus|tamamlandı · 0 dəq fokus
# --- odak / günlük açıklamaları ---
İstersen süreli bir pomodoro, istersen süresiz flow — görevi seç, başla, sen durmadan durmasın.|A timed pomodoro or an open flow — pick the task, start, and let it run until you stop.|İstəsən müddətli pomodoro, istəsən müddətsiz flow — tapşırığı seç, başlat, sən dayandırmadan dayanmasın.
Hazır|Ready|Hazır
Görev seçilmedi (istersen aşağıdan bağla)|No task selected (link one below if you want)|Tapşırıq seçilmədi (istəsən aşağıdan bağla)
Gününü, gelişimini ve sonraki adımını yaz. Mentor mesajları bu notları da dikkate alır.|Write your day, your progress and your next step. Mentor messages read these notes too.|Gününü, irəliləyişini və növbəti addımını yaz. Mentor mesajları bu qeydləri də nəzərə alır.
Bugün neler oldu?|What happened today?|Bu gün nələr oldu?
Neler öğrendim?|What did I learn?|Nələr öyrəndim?
Nerede takıldım?|Where did I get stuck?|Harada ilişdim?
Sonraki adımlar|Next steps|Növbəti addımlar
Yaşadıkların, dikkatini çekenler, önemli anlar...|What you lived through, what caught your eye, important moments...|Yaşadıqların, diqqətini çəkənlər, önəmli anlar...
Tamamladığın işler, attığın adımlar, çözdüğün problemler...|What you finished, the steps you took, the problems you solved...|Bitirdiyin işlər, atdığın addımlar, həll etdiyin problemlər...
Yeni bildiğin bir şey, fark ettiğin bir hata, çıkardığın ders...|Something new you know, a mistake you noticed, a lesson you took...|Yeni bildiyin bir şey, fərq etdiyin bir səhv, çıxardığın dərs...
Yarın yapacağın 1-3 somut adım (göreve dönüştürülebilir)|1-3 concrete steps for tomorrow (they can become tasks)|Sabah edəcəyin 1-3 konkret addım (tapşırığa çevrilə bilər)
kodlama, sağlık, öğrenme|coding, health, learning|kodlaşdırma, sağlamlıq, öyrənmə
Kaydetmek için en az bir alanı doldur|Fill in at least one field to save|Yadda saxlamaq üçün ən azı bir sahəni doldur
Önce günlüğü doldur|Fill in the journal first|Əvvəlcə gündəliyi doldur
Bu hafta plan boş. Tek bir küçük görevle başla.|This week is empty. Start with one small task.|Bu həftə plan boşdur. Bir kiçik tapşırıqla başla.
Haftaya tek bir görev hedefi koy ve onu bitir.|Set one task goal for next week and finish it.|Gələn həftəyə bir tapşırıq hədəfi qoy və onu bitir.
Tamamlama yüksek. Yeni görev eklemek yerine bir görevi büyüt ya da süresini uzat.|Completion is high. Instead of adding tasks, make one bigger or give it more time.|Tamamlama yüksəkdir. Yeni tapşırıq əlavə etmək yerinə birini böyüt və ya müddətini uzat.
# --- seviye ve rozet adları ---
Başlangıç|Start|Başlanğıc
Düzen|Steady|Nizam
Ritim|Rhythm|Ritm
Odak|Focus|Fokus
Ustalık|Mastery|Ustalıq
İlk Adım|First Step|İlk Addım
Erken Bitiş|Early Finish|Erkən Bitmə
Sabah Kuşu|Early Bird|Səhər Quşu
Böl ve Yönet|Divide and Rule|Böl və İdarə et
50 Görev|50 Tasks|50 Tapşırıq
# --- ayarlar: kalan metinler ---
Doğrudan|Direct|Birbaşa
Yumuşak üç notalı çan|Soft three-note bell|Yumşaq üç notalı zəng
Kısa, sakin tek nota|Short calm single note|Qısa, sakit tək not
Berrak çan sesi|Clear bell|Aydın zəng səsi
Yükselen başarı motifi|Rising success motif|Yüksələn uğur motivi
Dikkat çeken kısa uyarı|Short attention alert|Diqqət çəkən qısa xəbərdarlıq
Ahşap, sıcak tonlar|Warm wooden tones|Taxta, isti tonlar
Kendi yüklediğin dosya|Your own uploaded file|Öz yüklədiyin fayl
MP3/WAV/OGG, max 1.5 MB. Yalnızca bu cihazda saklanır.|MP3/WAV/OGG, max 1.5 MB. It stays on this device only.|MP3/WAV/OGG, maks 1.5 MB. Yalnız bu cihazda saxlanılır.
Tarayıcıdan izin ver|Allow in the browser|Brauzerdən icazə ver
Tarayıcı bildirimleri engellemiş. Site ayarlarından izin ver.|The browser blocked notifications. Allow them in the site settings.|Brauzer bildirişləri bloklayıb. Sayt parametrlərindən icazə ver.
Günün ilk görevi ve saat|The first task of the day and its hour|Günün ilk tapşırığı və saatı
21:30 gün sonu özeti|21:30 end-of-day summary|21:30 gün sonu xülasəsi
Tamamlanan / kalan görev|Completed / remaining tasks|Tamamlanan / qalan tapşırıqlar
Pazar 20:00 haftalık özet|Sunday 20:00 weekly summary|Bazar 20:00 həftəlik xülasə
Son 7 günün toplamı|Total of the last 7 days|Son 7 günün cəmi
Uzun listeler “Daha fazlasını göster” ile parça parça açılır (varsayılan).|Long lists open piece by piece with “Show more” (default).|Uzun siyahılar “Daha çox göstər” ilə hissə-hissə açılır (standart).
Abonelik linki oluştur|Create a subscription link|Abunə linki yarat
Tüm görev verilerini sil|Delete all task data|Bütün tapşırıq məlumatlarını sil
Hesabı ve tüm verileri sil|Delete the account and all data|Hesabı və bütün məlumatları sil
Sıcak ve teşvik edici|Warm and encouraging|İsti və həvəsləndirici
Test bildirimi gönder|Send a test notification|Test bildirişi göndər
Görev completed|Task completed|Tapşırıq tamamlandı
Odak bitti|Focus finished|Fokus bitdi
Erteleme / dinlenme|Snooze / rest|Təxirə / istirahət
Hata|Error|Xəta
Mentor kontrolü|Mentor check|Mentor yoxlaması
Gemini anahtarı yok veya kota nedeniyle kapalı; kural tabanlı mesajlar kullanılıyor|No Gemini key, or quota is used up; rule-based messages are used|Gemini açarı yoxdur və ya kvota bitib; qayda əsaslı mesajlar istifadə olunur
# --- sekme başlığı ---
Adaptime — günün akışkan planı|Adaptime — the fluid plan of your day|Adaptime — günün axıcı planı
Adaptime — günün akışkan planı|Adaptime — the fluid plan of your day|Adaptime — günün axıcı planı
Seviye {0} · {1}|Level {0} · {1}|Səviyyə {0} · {1}
{0} puan → {1}|{0} points → {1}|{0} xal → {1}
Model: {0} · kullanılabilir anahtar: {1}|Model: {0} · available keys: {1}|Model: {0} · mövcud açarlar: {1}
Varsayılan (|Default (|Standart (
Odak başladı|Focus started|Fokus başladı
En yüksek seviye|Highest level|Ən yüksək səviyyə
{0} · {1}/{2} anahtar kullanılabilir|{0} · {1}/{2} keys available|{0} · {1}/{2} açar mövcuddur
Sunucudan durum alınamadı|Could not read the status from the server|Serverdən vəziyyət alına bilmədi
kota nedeniyle geçici kapalı|temporarily off over quota|kvota səbəbindən müvəqqəti bağlı
 · kota nedeniyle geçici kapalı| · temporarily off over quota| · kvota səbəbindən müvəqqəti bağlı
# --- kalan kısa metinler ---
Sonraki deadline|Next deadline|Növbəti son tarix
{0} Seri|{0} streak|{0} seriya
Saat|Clock|Saat
Sade modu kapat|Turn simple mode off|Sadə rejimi bağla
Erken Bitir|Finish early|Erkən bitir
Bitir|Finish|Bitir
Dinlenmeye Ekle|Add to rest|İstirahətə əlavə et
Onayla ve Uygula|Confirm and apply|Təsdiqlə və tətbiq et
Bu sesi dinle|Preview this sound|Bu səsi dinlə
Arka plan bildirimleri|Background notifications|Arxa plan bildirişləri
Kontrol saatleri (yerel saat) ·|Check hours (local time) ·|Yoxlama saatları (yerli vaxt) ·
Saat dilimi|Time zone|Saat qurşağı
iPhone'da ana ekrana ekle|Add to the home screen on iPhone|iPhone-da əsas ekrana əlavə et
Ana Ekrana Ekle|Add to home screen|Əsas ekrana əlavə et
Manuel Ekle|Add manually|Manual əlavə et
Bu seferlik atla|Skip this time|Bu dəfə keç
Kapat|Close|Bağla
Sil|Delete|Sil
Tekrar yok|No repeat|Təkrar yoxdur
Kaydet (Ctrl/⌘ + Enter)|Save (Ctrl/⌘ + Enter)|Yadda saxla (Ctrl/⌘ + Enter)
Günlük planınızı doğal dille yazın|Write your daily plan in plain words|Günlük planınızı sadə dillə yazın
Seçilenleri ekle (|Add the selected (|Seçilənləri əlavə et (
Seçilenleri Ekle (|Add the selected (|Seçilənləri əlavə et (
Seçilen görev bitmeden bu görev “Şimdi ne yapmalıyım?” kartında uyarı gösterir; yine de başlayabilirsin.|Until the selected task ends, this task shows a warning in the “What should I do now?” card; you can still start it.|Seçilmiş tapşırıq bitmədən bu tapşırıq “İndi nə etməliyəm?” kartında xəbərdarlıq göstərir; yenə də başlaya bilərsən.
gündür devrediyor. Bugün bitecek kadar küçültmeyi ya da alt görevlere bölmeyi düşün.|days. Try shrinking it so it fits today, or split it into subtasks.|gündür keçir. Bu gün bitəcək qədər kiçiltməyi və ya alt tapşırıqlara bölməyi düşün.
Ne olsun?|What should happen?|Nə olsun?
1. Ne kadar süre eklensin?|1. How much time should be added?|1. Nə qədər müddət əlavə olunsun?
2. Kalan plan ne olsun?|2. What happens to the rest of the plan?|2. Qalan plan nə olsun?
ne kadar|how much|nə qədər
— bitirince yeni plan|— a new plan when it ends|— bitirdikdə yeni plan
Short line, stays Turkish by design|Short line, stays Turkish by design|Qısa sətir
alt görev|subtask|alt tapşırıq
# --- devam ---
`;
