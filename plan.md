# ModAI admin paneli ve ortak yol haritası

## Uygulama yaklaşımı

Site mevcut Vite ve vanilla JavaScript yapısını korur. Ana sayfa Supabase-backed `/api/roadmap` yanıtından ilerleme kategorilerini alır; API kullanılmadığında yalnızca herkese açık başlangıç verisini gösterir. Masaüstünde kategoriler soldan sağa akar, telefonlarda yatay kaydırılır. Her kategori yüzde çemberiyle, “Şu an” ve “Sonra” metinleriyle görünür.

`/admin` tek parola alanı gösterir. Vercel Function parolayı yalnızca `ADMIN_PASSWORD` sunucu ortam değişkeniyle karşılaştırır; yeni parola sohbetten, tarayıcıdan, veritabanından veya Git’ten okunmaz. Doğru parola kısa ömürlü, imzalı, `HttpOnly` ve `Secure` oturum çerezi verir. Hatalı parola ana sayfaya yönlendirir. Yönetici değişiklikleri aynı origin API üzerinden doğrulanır, Supabase’te kalıcılaşır ve ziyaretçilere yansır. Giriş denemeleri ham IP saklamadan, HMAC’li anahtarla sınırlandırılır.

Vercel’in Node.js Function’ı Supabase’in server-only `SUPABASE_SECRET_KEY` anahtarını kullanır. Bu anahtar istemci bundle’ına girmez. Supabase tablolarında RLS açık kalır; `anon` ve `authenticated` rollerine tablo erişimi verilmez. İşlem için yalnızca bu yeni ModAI projesi kullanılır. Harici servis olarak Supabase ve Vercel’in ücretsiz planları hedeflenir; ücretli plan, servis veya deploy adımı bu değişikliğe dahil değildir.

## Dosya yapısı

- `src/main.js`: halka açık sayfa, yüzde çemberleri ve parola girişli admin arayüzü.
- `src/styles.css`: mevcut sade, sıcak zeminli ve yeşil vurgulu görsel dilin responsive devamı.
- `src/roadmap-default.js`: doğrulanmış ürün kapsamından türetilen, hassas bilgi içermeyen başlangıç içeriği.
- `api/handler.js`: Vercel API yönlendiricisi; yol haritası okuma/yazma, parola doğrulama ve oturum uçları.
- `supabase/migrations/`: tekil yol haritası kaydı, RLS, başlangıç içeriği ve atomik giriş denemesi sınırı.
- `public/manus-routes.json`: `/` ve `/admin` sayfa rotaları.
- `README.md`, `.env.example`: Supabase şeması ve Vercel Secret kurulum yönergeleri; gerçek sırlar burada tutulmaz.

## Görsel ve içerik kararları

ModBot.gg’nin sıcak nötr zemin ve yeşil vurgu paleti korunur. Kart yığını, gösterişli gradyan ve yapay süsler eklenmez. Yol haritası, yatay akışta küçük SVG progress çemberleri ve doğrudan durum metinleriyle gösterilir. Başlangıç yüzdeleri bilinen destek bilgilerine dayanır; diğer plan adımları ilk tahmin niteliğindedir ve yönetici panelinden değiştirilebilir.
