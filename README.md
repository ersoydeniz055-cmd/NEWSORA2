# NEWSORA2
Modern ve dinamik haber sitesi 
https://ersoydeniz055-cmd.github.io/NEWSORA2/
📰 NEWSORA – Haber Platformu Projesi

🎤 1. Projenin Amacı

Merhaba hocam. Bugün sizlere geliştirdiğim NEWSORA isimli haber sitesi projemi tanıtacağım.

NEWSORA, kullanıcıların farklı kategorilerdeki haberlere tek bir platform üzerinden ulaşabilmesini sağlamak amacıyla geliştirdiğim bir haber sitesidir.

🌐 Sitenin içerisinde gündem, teknoloji, spor, dünya, bilim ve ekonomi gibi farklı haber kategorileri bulunmaktadır. Amacım kullanıcıların kolayca haber okuyabileceği, sade, modern ve kullanışlı bir platform oluşturmaktı.

💻 2. Kullandığım Teknolojiler

Projeyi geliştirirken HTML, CSS ve JavaScript teknolojilerinden yararlandım.

🧱 HTML5: Sitenin temel yapısını, menülerini, haber kartlarını ve içerik alanlarını oluşturdum.

🎨 CSS3: Sitenin tasarımını, renklerini, yazı tiplerini, yerleşimini ve mobil uyumluluğunu düzenledim.

⚙️ JavaScript: Sitenin etkileşimli özelliklerini ve dinamik haber sistemini geliştirdim.

Bunlara ek olarak GNews API, Cloudflare Workers ve GitHub Pages kullandım.

🗞️ 3. Haberleri Nasıl Alıyoruz?

Projenin önemli özelliklerinden biri haberlerin otomatik olarak bir haber servisinden alınmasıdır.

Bu işlem için GNews API kullandım. API, farklı yazılımların birbiriyle veri alışverişi yapmasını sağlayan bir arayüzdür.

GNews üzerinden haber başlıkları, açıklamalar, görseller, yayın tarihleri ve haber bağlantıları gibi verileri alıyorum.

Gelen veriler JSON formatındadır. JavaScript içerisindeki fetch() fonksiyonu ile bu verilere istek gönderiyor ve gelen bilgileri haber kartlarına dönüştürüyorum.

🔐 4. Cloudflare Workers Neden Kullanıldı?

API anahtarımın ziyaretçiler tarafından görülmesini istemediğim için Cloudflare Workers kullandım.

Cloudflare üzerinde bir Worker oluşturdum ve GNews API anahtarımı gizli ortam değişkeni olarak tanımladım.

Böylece ziyaretçinin tarayıcısı doğrudan API anahtarına erişmek yerine Cloudflare üzerinden haber verilerini alıyor.

⚡ 5. Önbellekleme Sistemi

Sistemde localStorage kullanarak önbellekleme yaptım.

Bu sayede alınan haberler 30 dakika boyunca tarayıcıda saklanıyor. Bu süre içerisinde tekrar API isteği gönderilmesi gerekmiyor.

Bu yöntem gereksiz API isteklerini azaltmaya ve günlük istek sınırını daha verimli kullanmaya yardımcı oluyor.

⏰ Kullandığım GNews ücretsiz planında haberlerde yaklaşık 12 saatlik gecikme bulunmaktadır. Bu nedenle sistem anlık haber akışı sağlamıyor.

✨ 6. Sitenin Özellikleri

NEWSORA içerisinde farklı kategorilerde haberler listelenebiliyor.

Sitede ayrıca:

🔎 Haber arama özelliği

⭐ Kaydedilen haberler

📖 Haber detaylarını görüntüleme

🌙 Koyu ve açık tema değiştirme

📱 Mobil menü ve mobil uyumluluk

gibi özellikler bulunuyor.

Kullanıcı bir habere tıkladığında haberin detaylarını görüntüleyebiliyor ve orijinal haber kaynağına ulaşabiliyor.

🚀 7. Siteyi Nasıl Yayınladım?

Projeyi internet ortamında yayınlamak için GitHub kullandım.

HTML, CSS ve JavaScript dosyalarımı GitHub deposuna yükledim. Daha sonra GitHub Pages özelliğini kullanarak siteyi herkese açık hâle getirdim.

API tarafında ise Cloudflare Workers hizmetinden yararlandım.

🛠️ 8. Karşılaştığım Sorunlar

Projeyi geliştirirken bazı sorunlarla karşılaştım.

Örneğin GitHub Pages üzerinde dosya yolu ve 404 hataları yaşadım. Ayrıca API bağlantısını kurmak ve API anahtarını güvenli şekilde saklamak için düzenlemeler yaptım.

Bu sorunları araştırarak ve kodlar üzerinde düzenlemeler yaparak çözdüm.

🏁 9. Sonuç

Sonuç olarak NEWSORA projesiyle HTML, CSS ve JavaScript bilgilerimi geliştirdim. API kullanımı, JSON veri işleme, Cloudflare Workers ve GitHub Pages gibi konularda da deneyim kazandım.

Bu projeyi geliştirirken yalnızca bir web sitesi tasarlamayı değil, aynı zamanda dış kaynaklardan veri alan ve bu verileri kullanıcıya sunan bir sistem oluşturmayı hedefledim.

Beni dinlediğiniz için teşekkür ederim. 🙏
