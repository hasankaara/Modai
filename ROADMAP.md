# ModAI — Şubat 2027 yol haritası

Bu taslak 4 Aralık 2026’daki ürün bilgilerine dayanıyor. ModAI Windows’u, Minecraft 1.12.2 ve sonrasını, Forge, Fabric ve NeoForge’u destekliyor. Şubat 2027 hedefi, bu desteği güvenilir kurulum akışı ve CurseForge içerik erişimiyle ilk kullanıcılara açmak.

## İlk sürüm kapsamı

- Windows uygulaması.
- Minecraft Java sürümlerinde 1.12.2 ve sonrası.
- Forge, Fabric ve NeoForge.
- Ücretsiz kullanım.
- Modpack oluşturma akışında Modrinth ve CurseForge kaynakları.
- CurseForge API anahtarının kullanımı için açıklanmış bir kurulum ve doğrulama adımı.

İlk hafta içinde “tüm sürümler” kapsamının resmî kararlı sürümleri mi, snapshot ve pre-release sürümlerini de mi içerdiğini yazılı olarak netleştir. Sürümler arasında mod ve yükleyici desteği değişebildiğinden, arayüz her sürüm/yükleyici birleşimi için geçerli seçenekleri gösterebilmeli.

## Takvim

### 4–11 Aralık — Mevcut desteği ve ilk sürümü sabitle

1. Şu anki Windows uygulamasını temiz bir makinede kurup aç. Çalışan özelliklerle henüz tamamlanmayanları ayır.
2. Minecraft sürüm listesi ile Forge/Fabric/NeoForge seçeneklerini tek kaynakta çıkar. 1.12.2’yi en eski sınır, en yeni kararlı sürümü güncel sınır olarak kaydet.
3. CurseForge API anahtarının uygulamaya nasıl sağlanacağını belirle. Anahtar yok, hatalı veya süresi dolmuş gibi durumların ekranda nasıl gösterileceğini kararlaştır.
4. İlk sürüm için kabul koşullarını dondur: mod ara, Minecraft sürümü ve yükleyiciye göre filtrele, paket oluştur, seçilen Windows oyun klasörüne kur ve sonucu doğrula.

**Teslimat:** Destek matrisi, ilk sürüm kapsamı ve hata durumlarını içeren kısa teknik not.

### 12–25 Aralık — Kaynakları ve API akışını tamamla

1. Modrinth araması ile CurseForge aramasını uygulamada birleştir; hangi kaynaktan geldiğini her sonuçta göster.
2. CurseForge API anahtarı için giriş, doğrulama ve hata mesajı akışını tamamla. Anahtarı loglara, kaynak koda veya Git deposuna yazma.
3. Modrinth isteklerine projeyi tanımlayan `User-Agent` ekle; kota ve `429` yanıtlarında bekleme/yeniden deneme uygula. Modrinth belgeleri çoğu GET isteğinin kimlik doğrulama gerektirmediğini, güncel hız sınırının dakikada 300 istek olduğunu ve tanımlayıcı User-Agent kullanılması gerektiğini belirtiyor ([API belgeleri](https://docs.modrinth.com/api/)).
4. API kapalı, anahtar geçersiz veya sonuç bulunamadığında uygulama anlaşılır hata göstermeli; boş ya da eski arama sonuçlarını başarı gibi sunmamalı.

**Teslimat:** İki kaynaktan arama yapabilen, anahtar hatalarını açıkça gösteren Windows geliştirme sürümü.

### 26 Aralık–8 Ocak — Modpack oluşturma ve kurulum akışını bitir

1. Kullanıcı seçimini Minecraft sürümü ve yükleyiciyle doğrula.
2. Zorunlu bağımlılıkları ekle; eksik, uyumsuz veya aynı dosyaya denk gelen sonuçları kullanıcıya göster.
3. Kurulumdan önce hedef klasörü ve eklenecek modları özetle. Var olan kurulumu sessizce değiştirme; kullanıcıdan onay al.
4. İndirme/kurulum sırasında ilerleme, iptal ve yeniden deneme davranışlarını ekle.
5. Kurulum sonunda dosya sayısı ve başarısız indirmeleri raporla.

**Teslimat:** Baştan sona çalışan bir örnek modpack oluşturma ve Windows’a kurma akışı.

### 9–22 Ocak — Sürüm ve yükleyici testleri

1. Uygulamanın sunduğu her kararlı Minecraft sürümünün metadata’sını kontrol et; bu sürümde hangi yükleyicilerin gerçekten bulunduğunu doğrula.
2. Her yükleyici için 1.12.2 sınırını, önemli sürüm geçişlerini ve en yeni kararlı sürümü test et. Test kaydında oyun sürümü, yükleyici sürümü, kaynak ve sonuç bulunsun.
3. Gerçek projeler üzerinde mod arama, bağımlılık çözme, indirme ve kurulum senaryoları çalıştır.
4. Bozuk ağ, kota, eksik dosya, yazma izni ve dolu oyun klasörü durumlarını dene.
5. Desteklenmeyen kombinasyonları sessizce kurmaya çalışma; neden desteklenmediğini bildir.

**Teslimat:** Sürüm/yükleyici test matrisi ve giderilmesi gereken hata listesi.

### 23 Ocak–5 Şubat — Kapalı beta

1. Windows kullanan küçük bir grupla gerçek kullanım denemeleri yap.
2. Yeni kullanıcı kurulumu, mevcut oyun klasörüne kurulum ve aynı paketin tekrar kurulmasını dene.
3. Hataları şu sırayla ele al: veri kaybı/yanlış dosya, yanlış uyumluluk, kurulum hatası, arayüz kusuru.
4. Betadan sonra yeni özellik kapsamını dondur. Yalnızca yayın için gerekli düzeltmeleri bırak.

**Teslimat:** Beta sürümü, önceliklendirilmiş hata listesi ve yayın kapsamı.

### 6–15 Şubat — Yayın adayı

1. Windows kurulum paketini temiz bir bilgisayarda baştan kur.
2. Destek matrisi içinden seçilen eski/yeni sürüm ve Forge/Fabric/NeoForge senaryolarında yeniden test yap.
3. CurseForge anahtarını kurma ve doğrulama yönergesini hazırla. Hata ayıklama kayıtlarında anahtarı maskele.
4. Sürüm notları, bilinen kısıtlar, kaldırma/temiz kurulum yönergesi ve destek iletişim yolunu tamamla.
5. Kritik hata kalırsa yayın adayını durdur; düzeltip aynı testleri tekrar et.

**Teslimat:** Yayına hazır RC sürümü ve kullanıcı yönergeleri.

### 16–28 Şubat — İlk yayın

1. Kurulum dosyasını yayımla ve desteklenen sürüm/yükleyici listesini yanında göster.
2. İlk günlerde gelen kurulum ve API hatalarını takip edip kritik düzeltmeleri çıkar.
3. Modpack oluşturma sorunlarını tekrar üretmek için loglarda anahtar, erişim token’ı ve kişisel dosya yolları tutma.
4. Yayın sonrası ilk küçük güncelleme için bilinen hatalar ve öncelik listesi oluştur.

**Teslimat:** Windows için ücretsiz ilk ModAI sürümü ve takip edilen hata listesi.

## CurseForge API için kısa uyarı

CurseForge belgeleri, üçüncü taraf modlama araçlarının API anahtarı için başvurmasını ve onay alan projeye anahtar verilmesini anlatıyor. Anahtar akışını bu resmi süreçle doğrula; anahtarı herkese açık istemci koduna veya GitHub deposuna koyma. İsteklerde `x-api-key` başlığı kullanılıyor ([CurseForge API belgeleri](https://docs.curseforge.com/rest-api/), [anahtar başvurusu](https://support.curseforge.com/support/solutions/articles/9000208346-about-the-curseforge-api-and-how-to-apply-for-a-key)).

## Yayın ölçütleri

- Windows kurulum paketi temiz kurulumda açılır.
- Arayüz her desteklenen Minecraft sürümü ve yükleyici için geçerli seçeneği gösterir.
- Kaynak, sürüm veya anahtar hatası yanlış başarı mesajı vermez.
- Modpack kurulumu kullanıcının seçtiği klasörde tamamlanır; mevcut dosyalar sessizce silinmez ya da değiştirilmez.
- CurseForge API anahtarı kaynak kodunda, loglarda veya depoda bulunmaz.
- Bilinen kısıtlar ve desteklenen ortamlar yayın sayfasında yazılıdır.
