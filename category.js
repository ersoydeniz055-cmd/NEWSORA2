// =================================
// NEWSORA - KATEGORİ SAYFASI
// =================================

const categoryData = {
    gundem: {
        title: "Gündem",
        description: "Türkiye'den güncel gelişmeler ve gündemin öne çıkan başlıkları.",
        apiCategory: "general",
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1400"
    },
    teknoloji: {
        title: "Teknoloji",
        description: "Yapay zeka, yazılım, bilgisayar ve geleceğin teknolojileri.",
        apiCategory: "technology",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400"
    },
    spor: {
        title: "Spor",
        description: "Futbol, basketbol ve tüm spor dünyasından gelişmeler.",
        apiCategory: "sports",
        image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=1400"
    },
    dunya: {
        title: "Dünya",
        description: "Uluslararası gelişmeler, ülkeler ve küresel gündem.",
        apiCategory: "world",
        image: "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?w=1400"
    },
    bilim: {
        title: "Bilim",
        description: "Uzay, keşifler, araştırmalar ve bilimsel gelişmeler.",
        apiCategory: "science",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1400"
    },
    ekonomi: {
        title: "Ekonomi",
        description: "Finans, piyasalar, iş dünyası ve ekonomik gelişmeler.",
        apiCategory: "business",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400"
    }
};

const params = new URLSearchParams(window.location.search);
const selectedCategory = params.get("category") || "all";
const isAll = selectedCategory === "all";
const currentCategory = categoryData[selectedCategory];

const pageTitle = document.getElementById("categoryTitle");
const pageDescription = document.getElementById("categoryDescription");
const categoryCover = document.getElementById("categoryCover");
const categoryNews = document.getElementById("categoryNews");
const categoryTotal = document.getElementById("categoryTotal");
const categorySearch = document.getElementById("categorySearch");
const categoryEmpty = document.getElementById("categoryEmpty");
const pagination = document.getElementById("pagination");
const modal = document.getElementById("articleModal");

let selectedNews = [];
let filteredNews = [];
const perPage = 8;
let currentPage = 1;

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
}

function formatDate(value) {
    if (!value) return "Tarih belirtilmedi";
    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? "Tarih belirtilmedi"
        : date.toLocaleString("tr-TR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
}

function categoryLabel(key) {
    return categoryData[key]?.title || "Tüm Haberler";
}

if (!isAll && !currentCategory) {
    window.location.replace("index.html");
} else {
    const info = isAll
        ? {
            title: "Tüm Haberler",
            description: "Genel gündemden öne çıkan haberler NEWSORA'da.",
            image: "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=1400",
            apiCategory: "general"
        }
        : currentCategory;

    document.title = info.title + " | NEWSORA";
    pageTitle.textContent = info.title;
    pageDescription.textContent = info.description;
    categoryCover.style.backgroundImage = `url("${info.image}")`;
}

function renderCategoryNews() {
    const totalPages = Math.ceil(filteredNews.length / perPage);
    if (currentPage > totalPages && totalPages > 0) currentPage = totalPages;

    const start = (currentPage - 1) * perPage;
    const visibleNews = filteredNews.slice(start, start + perPage);

    categoryTotal.textContent = `${filteredNews.length} haber bulundu`;
    categoryNews.innerHTML = "";
    categoryEmpty.classList.toggle("hidden", filteredNews.length !== 0);

    visibleNews.forEach((news, index) => {
        const card = document.createElement("article");
        card.className = "news-card";
        card.style.animationDelay = `${index * 0.05}s`;
        const image = /^https:\/\/.+/i.test(news.image || "") ? news.image : "";

        card.innerHTML = `
            <div class="news-image" data-open="${escapeHTML(news.id)}">
                <img src="${escapeHTML(image)}" alt="${escapeHTML(news.title)}" loading="lazy">
                <span class="news-category">${escapeHTML(news.categoryName)}</span>
            </div>
            <div class="news-info">
                <div class="news-meta">
                    <span>${escapeHTML(news.source)}</span>
                    <span>${escapeHTML(formatDate(news.date))}</span>
                </div>
                <h3 data-open="${escapeHTML(news.id)}">${escapeHTML(news.title)}</h3>
                <p>${escapeHTML(news.description)}</p>
                <div class="news-card-footer">
                    <button class="read-more" data-open="${escapeHTML(news.id)}">Haberi oku →</button>
                    <span class="eyebrow">NEWSORA</span>
                </div>
            </div>`;
        categoryNews.appendChild(card);
    });

    renderPagination(totalPages);
}

function renderPagination(totalPages) {
    pagination.innerHTML = "";
    if (totalPages <= 1) return;

    const prev = document.createElement("button");
    prev.textContent = "←";
    prev.disabled = currentPage === 1;
    prev.addEventListener("click", () => changePage(currentPage - 1));
    pagination.appendChild(prev);

    for (let i = 1; i <= totalPages; i++) {
        const button = document.createElement("button");
        button.textContent = i;
        button.classList.toggle("active", currentPage === i);
        button.addEventListener("click", () => changePage(i));
        pagination.appendChild(button);
    }

    const next = document.createElement("button");
    next.textContent = "→";
    next.disabled = currentPage === totalPages;
    next.addEventListener("click", () => changePage(currentPage + 1));
    pagination.appendChild(next);
}

function changePage(page) {
    currentPage = page;
    renderCategoryNews();
    document.querySelector(".category-main").scrollIntoView({ behavior: "smooth" });
}

categorySearch.addEventListener("input", () => {
    const search = categorySearch.value.toLocaleLowerCase("tr-TR").trim();
    filteredNews = selectedNews.filter(news =>
        news.title.toLocaleLowerCase("tr-TR").includes(search) ||
        news.description.toLocaleLowerCase("tr-TR").includes(search) ||
        news.source.toLocaleLowerCase("tr-TR").includes(search)
    );
    currentPage = 1;
    renderCategoryNews();
});

function openArticle(id) {
    const news = selectedNews.find(item => String(item.id) === String(id));
    if (!news) return;

    const modalImage = document.getElementById("modalImage");
    modalImage.src = /^https:\/\/.+/i.test(news.image || "") ? news.image : "";
    modalImage.alt = news.title;
    document.getElementById("modalCategory").textContent = news.categoryName;
    document.getElementById("modalTitle").textContent = news.title;
    document.getElementById("modalDescription").textContent = news.description;
    document.getElementById("modalDate").textContent = `${news.source} • ${formatDate(news.date)}`;

    let sourceLink = document.getElementById("modalSourceLink");
    if (!sourceLink) {
        sourceLink = document.createElement("a");
        sourceLink.id = "modalSourceLink";
        sourceLink.className = "read-more";
        sourceLink.textContent = "Orijinal haberi kaynağında oku →";
        document.querySelector("#articleModal .modal-body").appendChild(sourceLink);
    }
    if (news.url && /^https:\/\/.+/i.test(news.url)) {
        sourceLink.href = news.url;
        sourceLink.target = "_blank";
        sourceLink.rel = "noopener noreferrer";
        sourceLink.style.display = "inline-block";
    } else {
        sourceLink.removeAttribute("href");
        sourceLink.style.display = "none";
    }

    modal.classList.add("show");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    modal.classList.remove("show");
    document.body.style.overflow = "";
}

categoryNews.addEventListener("click", event => {
    const button = event.target.closest("[data-open]");
    if (button) openArticle(button.dataset.open);
});
document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
});

// TEMA
const themeToggle = document.getElementById("themeToggle");
if (localStorage.getItem("newsoraTheme") === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "☾";
} else {
    themeToggle.textContent = "☀";
}
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    const light = document.body.classList.contains("light-mode");
    localStorage.setItem("newsoraTheme", light ? "light" : "dark");
    themeToggle.textContent = light ? "☾" : "☀";
});

// MOBİL MENÜ
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuToggle.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
});

async function initCategory() {
    categoryNews.innerHTML = '<p class="loading-message">Haberler yükleniyor...</p>';
    try {
        const apiCategory = isAll ? "general" : currentCategory.apiCategory;
        const articles = await window.NewsoraAPI.fetchNews(apiCategory);
        const label = isAll ? "GÜNDEM" : currentCategory.title.toLocaleUpperCase("tr-TR");
        selectedNews = articles.map(article => ({
            ...article,
            categoryName: label
        }));
        filteredNews = [...selectedNews];
        renderCategoryNews();
        if (!selectedNews.length) categoryEmpty.classList.remove("hidden");
    } catch (error) {
        categoryNews.innerHTML = `<p class="loading-message">Haberler yüklenemedi: ${escapeHTML(error.message)}</p>`;
        categoryEmpty.classList.add("hidden");
        categoryTotal.textContent = "Haberler şu anda alınamıyor";
        console.error(error);
    }
}

if (isAll || currentCategory) initCategory();
