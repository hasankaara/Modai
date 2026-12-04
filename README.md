# ModAI

Windows’ta Minecraft 1.12.2 ve sonrası için Forge, Fabric ve NeoForge desteklemeyi hedefleyen ücretsiz modpack aracının tanıtım sitesi. İlk yayın hedefi Şubat 2027.

## Geliştirme

```sh
pnpm install
pnpm dev
```

Üretim derlemesi:

```sh
pnpm build
```

Vite, statik siteyi `dist/` içine üretir. `api/handler.js` Vercel Node.js Function’ıdır; Vercel’de `/api/*` yolları bu işleyiciye yönlenir. `/admin` sayfası da Vercel SPA rewrite ile açılır. Manus Preview statik Vite sunucusu API function çalıştırmadığı için parola girişi ve Supabase kaydı yalnızca Function ortamı yapılandırıldıktan sonra çalışır.

## Supabase

ModAI için `kalarium` organizasyonunda, Avrupa (`eu-central-1`) bölgesinde ayrı `modai` projesi oluşturuldu. Supabase MCP maliyet teklifi proje için **$0/ay** gösterdi. Başka ücretli servis veya plan bu projeye eklenmedi.

`supabase/migrations/20261204123000_modai_admin_roadmap.sql` yol haritası kaydını, varsayılan içeriği ve giriş denemesi sınırını tanımlar. Migration Supabase MCP ile uygulanır. Yol haritası tablosunda RLS açıktır; `anon` ve `authenticated` rollerinin tablo yetkisi yoktur. Vercel Function yalnızca sunucu tarafında `SUPABASE_SECRET_KEY` kullanır. Supabase secret key RLS kurallarını aşabildiği için tarayıcıya veya kaynak depoya eklenmemelidir.

## Vercel ortam değişkenleri

Vercel projesinde **Settings → Environment Variables** bölümünden aşağıdaki değerleri `Production` ortamına ekle. Gizli olanları **Sensitive** olarak kaydet. İstersen Preview ortamına da aynı güvenli ayarları ekleyebilirsin.

- `SUPABASE_URL`: Supabase proje URL’si. Bu proje için `https://iqzoxvmxqkrmsxgidzul.supabase.co`.
- `SUPABASE_SECRET_KEY`: Supabase Dashboard’daki API Keys sayfasından alınan `sb_secret_…` server-only anahtarı.
- `ADMIN_PASSWORD`: Sohbette paylaşılan paroladan farklı, başka hiçbir yerde kullanılmayan, en az 24 karakterlik yeni bir parola. Vercel’de Sensitive değişken olarak tut; bu değer veritabanına veya tarayıcıya yazılmaz.

Gerçek değerleri `.env`, `.env.local`, GitHub veya `VITE_*` değişkenlerine koyma. `.env.example` yalnızca adları ve yer tutucuları gösterir. Depo `.env` dosyalarını Git dışında tutar.

Ortam değişkenlerini ekledikten sonra Vercel’de yeni bir deployment başlat. Ardından `https://<alan-adın>/admin` sayfasında yalnızca yeni parolanı gir. Hatalı giriş ana sayfaya döner. Başarılı giriş 8 saatlik `HttpOnly`, `Secure` oturum açar.

## Ücretsiz kullanım

Supabase MCP bu projenin oluşturulması için $0/ay teklifi verdi. Ücretsiz planların kota ve kullanım sınırları vardır; sınırları aşacak yükseltme veya ücretli özellik ekleme. Vercel deploy’unu proje sahibi yapar; bu depodaki değişiklikler kendi başına bir Vercel deploy’u başlatmaz.

## Yol haritası

Detaylı lansman planı [`ROADMAP.md`](ROADMAP.md) içinde bulunur. Ana sayfadaki kategoriler, yüzdeler, “Şu an” ve “Sonra” metinleri admin panelinden değiştirilebilir.
