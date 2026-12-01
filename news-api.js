// NEWSORA - Ortak haber API bağlantısı
// API anahtarı burada bulunmaz; Cloudflare Worker anahtarı gizli tutar.
(function () {
    const API_BASE = "https://newsora-api.ersoydeniz055.workers.dev";
    const CACHE_MINUTES = 30;

    async function fetchNews(category = "general") {
        const cacheKey = "newsora_api_" + category;
        const cached = localStorage.getItem(cacheKey);

        if (cached) {
            try {
                const parsed = JSON.parse(cached);
                const fresh = Date.now() - parsed.savedAt < CACHE_MINUTES * 60 * 1000;
                if (fresh && Array.isArray(parsed.articles)) return parsed.articles;
            } catch (_) {
                localStorage.removeItem(cacheKey);
            }
        }

        const url = `${API_BASE}/news?category=${encodeURIComponent(category)}`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Haber servisi yanıt vermedi (${response.status}).`);
        }

        const data = await response.json();
        if (!Array.isArray(data.articles)) {
            throw new Error(data.errors?.[0] || data.message || "Haber verisi alınamadı.");
        }

        const articles = data.articles.map((item, index) => ({
            id: item.id || item.url || `${category}-${index}`,
            title: item.title || "Başlıksız haber",
            description: item.description || item.content || "Bu haber için açıklama bulunmuyor.",
            image: item.image || "",
            url: item.url || "",
            date: item.publishedAt || "",
            source: item.source?.name || "Haber kaynağı"
        }));

        localStorage.setItem(cacheKey, JSON.stringify({
            savedAt: Date.now(),
            articles
        }));

        return articles;
    }

    window.NewsoraAPI = { fetchNews };
})();
