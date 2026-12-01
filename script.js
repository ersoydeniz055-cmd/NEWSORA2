// =================================
// NEWSORA - ANA SAYFA JAVASCRIPT
// =================================

const newsGrid = document.getElementById("newsGrid");
const categoryList = document.getElementById("categoryList");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
const savedToggle = document.getElementById("savedToggle");
const savedCount = document.getElementById("savedCount");
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const modal = document.getElementById("articleModal");
const toast = document.getElementById("toast");

let newsData = [];
let showingSaved = false;
let savedNews = JSON.parse(localStorage.getItem("newsoraSaved") || "[]");

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
}

function safeImage(url) {
    return /^https:\/\/.+/i.test(url || "") ? url : "";
}

function formatDate(value) {
    if (!value) return "Tarih belirtilmedi";
    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? "Tarih belirtilmedi"
        : date.toLocaleString("tr-TR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
}

function updateDate() {
    document.getElementById("currentDate").textContent =
        new Date().toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
}
updateDate();

let toastTimer;
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

function categoryLabel(category) {
    const labels = {
        general: "GÜNDEM", nation: "GÜNDEM", technology: "TEKNOLOJİ",
        sports: "SPOR", world: "DÜNYA", science: "BİLİM", business: "EKONOMİ"
    };
    return labels[category] || "GÜNDEM";
}

function renderNews() {
    const searchText = searchInput.value.toLocaleLowerCase("tr-TR").trim();
    const filteredNews = newsData.filter(news => {
        const matchesSearch =
            news.title.toLocaleLowerCase("tr-TR").includes(searchText) ||
            news.description.toLocaleLowerCase("tr-TR").includes(searchText) ||
            news.categoryName.toLocaleLowerCase("tr-TR").includes(searchText);
        const matchesSaved = !showingSaved || savedNews.includes(news.id);
        return matchesSearch && matchesSaved;
    });

    newsGrid.innerHTML = "";
    emptyState.classList.toggle("hidden", filteredNews.length !== 0);

    filteredNews.forEach((news, index) => {
        const isSaved = savedNews.includes(news.id);
        const card = document.createElement("article");
        card.className = "news-card";
        card.style.animationDelay = `${index * 0.06}s`;

        card.innerHTML = `
            <div class="news-image" data-open="${escapeHTML(news.id)}">
                <img src="${escapeHTML(safeImage(news.image))}" alt="${escapeHTML(news.title)}" loading="lazy">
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
                    <button class="save-news ${isSaved ? "saved" : ""}" data-save="${escapeHTML(news.id)}"
                        aria-label="Haberi kaydet" aria-pressed="${isSaved}">${isSaved ? "♥" : "♡"}</button>
                </div>
            </div>`;
        newsGrid.appendChild(card);
    });

    updateSavedCount();
}

function renderPopular() {
    const popularList = document.getElementById("popularList");
    popularList.innerHTML = "";

    newsData.slice(0, 5).forEach((news, index) => {
        const item = document.createElement("div");
        item.className = "popular-item";
        item.innerHTML = `<span class="popular-number">0${index + 1}</span><h3>${escapeHTML(news.title)}</h3>`;
        item.addEventListener("click", () => openArticle(news.id));
        popularList.appendChild(item);
    });
}

function openArticle(id) {
    const news = newsData.find(item => String(item.id) === String(id));
    if (!news) return;

    const modalImage = document.getElementById("modalImage");
    modalImage.src = safeImage(news.image);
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

function toggleSaved(id) {
    if (savedNews.includes(id)) {
        savedNews = savedNews.filter(item => item !== id);
        showToast("Haber kaydedilenlerden çıkarıldı.");
    } else {
        savedNews.push(id);
        showToast("Haber kaydedildi!");
    }
    localStorage.setItem("newsoraSaved", JSON.stringify(savedNews));
    renderNews();
}

function updateSavedCount() {
    savedCount.textContent = savedNews.length;
}

searchInput.addEventListener("input", renderNews);

newsGrid.addEventListener("click", event => {
    const saveButton = event.target.closest("[data-save]");
    const openButton = event.target.closest("[data-open]");
    if (saveButton) {
        toggleSaved(saveButton.dataset.save);
        return;
    }
    if (openButton) openArticle(openButton.dataset.open);
});

document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
});

savedToggle.addEventListener("click", () => {
    showingSaved = !showingSaved;
    searchInput.value = "";
    savedToggle.classList.toggle("active", showingSaved);
    renderNews();
    showToast(showingSaved ? "Kaydettiğin haberler gösteriliyor." : "Tüm haberler gösteriliyor.");
    document.getElementById("latest").scrollIntoView({ behavior: "smooth" });
});

const savedTheme = localStorage.getItem("newsoraTheme");
if (savedTheme === "light") {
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

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuToggle.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
});
navLinks.addEventListener("click", event => {
    if (event.target.tagName === "A") {
        navLinks.classList.remove("open");
        menuToggle.textContent = "☰";
    }
});

document.getElementById("newsletterForm").addEventListener("submit", event => {
    event.preventDefault();
    const email = document.getElementById("emailInput");
    if (!email.checkValidity()) {
        email.reportValidity();
        return;
    }
    showToast("Demo sürümünde abonelik kaydedilmiyor.");
    email.value = "";
});

async function initNewsora() {
    newsGrid.innerHTML = '<p class="loading-message">Haberler yükleniyor...</p>';
    try {
        // Ana sayfada tek istek: genel haberler. Kategori sayfaları kendi haberlerini ayrıca çeker.
        const articles = await window.NewsoraAPI.fetchNews("general");
        newsData = articles.map(article => ({
            ...article,
            category: "general",
            categoryName: categoryLabel("general")
        }));
        renderNews();
        renderPopular();
        if (!newsData.length) showToast("Şu anda gösterilecek haber bulunamadı.");
    } catch (error) {
        newsGrid.innerHTML = `<p class="loading-message">Haberler yüklenemedi: ${escapeHTML(error.message)}</p>`;
        emptyState.classList.add("hidden");
        showToast("Haber servisine bağlanılamadı.");
        console.error(error);
    }
}

updateSavedCount();
initNewsora();
