# TODO

- [x] **ModAI sitesi:** Türkçe, responsif ve sade ürün sayfası; ModBot.gg’den alınan sıcak zemin ve yeşil vurgu paleti.
- [x] **Mevcut destek bilgisi:** Windows, Minecraft 1.12.2 ve sonrası, Forge/Fabric/NeoForge.
- [x] **Lansman hedefi:** Şubat 2027.
- [x] **Detaylı yol haritası:** Aralık–Şubat döneminin haftalık teslimatları, test çalışmaları ve yayın ölçütleri `ROADMAP.md` içinde.
- [x] **CurseForge uyarısı:** API anahtarının resmi geliştirici süreci ve kaynak kodunda gizli tutulması için kısa bilgilendirme.
- [x] **Vercel ve GitHub:** Statik Vite build’i Vercel’e hazır; kaynaklar özel GitHub reposunun `main` dalında.
- [ ] **Herkese açık ilerleme görünümü:** Kategorileri masaüstünde soldan sağa sırala; her kategoriye 0–100 arası yüzde çemberi, “Şu an” ve “Sonra” metni koy. Mevcut destek: Windows, Minecraft 1.12.2+ ve Forge/Fabric/NeoForge; lansman hedefi Şubat 2027. Görünüm mobilde yatay kaydırılabilsin; CurseForge uyarısını koru.
- [ ] **Parola korumalı admin:** `/admin` yalnızca parola alanı göstersin, kullanıcı adı/e-posta istemesin. Doğru parola kısa süreli güvenli oturum açsın. Hatalı parola kullanıcıyı doğrudan `/` ana sayfasına yönlendirsin.
- [ ] **Admin düzenleme ve kalıcı depolama:** Yönetici kategori ekleyebilsin, silebilsin, sıralayabilsin ve kategori adı, yüzde, şu anki durum, gelecek adımı ile hedef lansman metnini düzenleyebilsin. Kaydedilen değişiklikler Supabase’e yazılsın ve bütün ziyaretçilere yansısın.
- [ ] **Sırlar ve erişim:** Admin parolası yalnızca yeni, güçlü Vercel `ADMIN_PASSWORD` Secret değerinde bulunsun. Supabase `SUPABASE_SECRET_KEY` yalnızca serverless Function’da kullanılsın; hiçbir gerçek sır kaynak koduna, istemci bundle’ına, Supabase tablosuna veya GitHub’a yazılmasın. Tablolarda RLS açık, `anon`/`authenticated` erişimi kapalı olsun. Hatalı girişler sınırlansın.
- [ ] **Ücretsiz sınır:** Supabase ve Vercel’in ücretsiz planları dışına çıkan servis, deploy veya ücretli işlem başlatılmasın. Kullanıcı Vercel deploy’unu kendisi yapacak.
- [ ] **Derleme ve teslim:** Mobil/masaüstü düzenini ve üretim build’ini kontrol et; roadmap değişiklikleriyle birlikte özel GitHub `main` dalına kaydet.
