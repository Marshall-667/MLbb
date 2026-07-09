// Sample news data
const newsData = [
    {
        id: 1,
        title: "Месси подтвердил участие в следующем сезоне MLS",
        description: "Лионель Месси официально подтвердил, что продолжит выступать за Интер Майами в следующем сезоне MLS, несмотря на слухи о возможном переходе в европейский клуб.",
        category: "football",
        image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800",
        date: "2024-07-09",
        views: 15420,
        isHero: true
    },
    {
        id: 2,
        title: "Тейлор Свифт выпустила новый альбом",
        description: "Певица Тейлор Свифт представила свой новый студийный альбом, который уже побил рекорды стриминга за первые 24 часа после релиза.",
        category: "music",
        image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800",
        date: "2024-07-09",
        views: 23150,
        isHero: false
    },
    {
        id: 3,
        title: "Новый фильм Кристофера Нолана собрал $300 млн",
        description: "Последний фильм режиссера Кристофера Нолана превысил отметку в $300 млн в мировом прокате за первую неделю показов.",
        category: "movies",
        image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800",
        date: "2024-07-08",
        views: 18900,
        isHero: false
    },
    {
        id: 4,
        title: "Сериал 'Дом Дракона' продлен на 4 сезон",
        description: "HBO официально объявил о продлении популярного сериала 'Дом Дракона' на четвертый сезон после успеха третьего сезона.",
        category: "series",
        image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800",
        date: "2024-07-08",
        views: 27300,
        isHero: false
    },
    {
        id: 5,
        title: "Халанд забил 50-й гол в сезоне",
        description: "Эрлинг Халанд достиг отметки в 50 голов за сезон, став первым игроком в истории Премьер-лиги с таким достижением.",
        category: "football",
        image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800",
        date: "2024-07-07",
        views: 16800,
        isHero: false
    },
    {
        id: 6,
        title: "Бейонсе анонсировала мировое турне",
        description: "Суперзвезда Бейонсе объявила о своем новом мировом турне, которое охватит более 50 городов по всему миру.",
        category: "music",
        image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800",
        date: "2024-07-07",
        views: 19500,
        isHero: false
    },
    {
        id: 7,
        title: "Том Круз вернется к роли Итана Ханта",
        description: "Актер Том Круз подтвердил, что снова исполнит роль агента Итана Ханта в следующем фильме серии 'Миссия невыполнима'.",
        category: "movies",
        image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800",
        date: "2024-07-06",
        views: 21300,
        isHero: false
    },
    {
        id: 8,
        title: "Финал 'Игры престолов' побил рекорды просмотров",
        description: "Финальная серия культового сериала 'Игра престолов' собрала рекордную аудиторию на стриминговых платформах.",
        category: "series",
        image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800",
        date: "2024-07-06",
        views: 31200,
        isHero: false
    },
    {
        id: 9,
        title: "Роналду продлил контракт с Аль-Насром",
        description: "Криштиану Роналду продлил свой контракт с саудовским клубом Аль-Наср еще на два года с увеличением зарплаты.",
        category: "football",
        image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800",
        date: "2024-07-05",
        views: 14200,
        isHero: false
    },
    {
        id: 10,
        title: "Дуа Липа получила премию Грэмми",
        description: "Британская певица Дуа Липа одержала победу в номинации 'Лучший поп-альбом' на церемонии Грэмми.",
        category: "music",
        image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800",
        date: "2024-07-05",
        views: 17800,
        isHero: false
    },
    {
        id: 11,
        title: "Новый фильм Marvel собрал $500 млн",
        description: "Последний фильм киновселенной Marvel превысил отметку в $500 млн в мировом прокате за первые выходные.",
        category: "movies",
        image: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=800",
        date: "2024-07-04",
        views: 28900,
        isHero: false
    },
    {
        id: 12,
        title: "Сериал 'Очень странные дела' завершится",
        description: "Создатели сериала 'Очень странные дела' объявили, что пятый сезон станет финальным для популярного шоу Netflix.",
        category: "series",
        image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=800",
        date: "2024-07-04",
        views: 25600,
        isHero: false
    }
];

// Category names in Russian
const categoryNames = {
    football: 'Футбол',
    music: 'Музыка',
    movies: 'Кино',
    series: 'Сериалы'
};

// Current state
let currentCategory = 'all';
let currentSort = 'newest';

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    updateDate();
    loadHeroNews();
    loadNews();
    loadTrendingNews();
    setupEventListeners();
});

// Update current date display
function updateDate() {
    const dateElement = document.getElementById('currentDate');
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date().toLocaleDateString('ru-RU', options);
    dateElement.textContent = today;
}

// Load hero news
function loadHeroNews() {
    const heroNews = newsData.find(news => news.isHero);
    const heroContainer = document.getElementById('heroNews');
    
    if (heroNews) {
        heroContainer.innerHTML = `
            <div class="hero-news-content">
                <img src="${heroNews.image}" alt="${heroNews.title}" class="hero-news-image">
                <span class="hero-news-tag">${categoryNames[heroNews.category]}</span>
                <h2 class="hero-news-title">${heroNews.title}</h2>
                <p class="hero-news-description">${heroNews.description}</p>
                <div class="hero-news-meta">
                    <span>📅 ${formatDate(heroNews.date)}</span>
                    <span>👁 ${formatViews(heroNews.views)} просмотров</span>
                </div>
            </div>
        `;
    }
}

// Load news grid
function loadNews() {
    const newsGrid = document.getElementById('newsGrid');
    let filteredNews = currentCategory === 'all' 
        ? newsData.filter(news => !news.isHero)
        : newsData.filter(news => news.category === currentCategory && !news.isHero);
    
    // Sort news
    if (currentSort === 'newest') {
        filteredNews.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (currentSort === 'popular') {
        filteredNews.sort((a, b) => b.views - a.views);
    }
    
    if (filteredNews.length === 0) {
        newsGrid.innerHTML = '<div class="no-news">Нет новостей в этой категории</div>';
        return;
    }
    
    newsGrid.innerHTML = filteredNews.map(news => `
        <article class="news-card" data-id="${news.id}" onclick="window.location.href='news.html?id=${news.id}'">
            <img src="${news.image}" alt="${news.title}" class="news-card-image">
            <div class="news-card-content">
                <span class="news-card-tag">${categoryNames[news.category]}</span>
                <h3 class="news-card-title">${news.title}</h3>
                <p class="news-card-description">${news.description}</p>
                <div class="news-card-meta">
                    <span>📅 ${formatDate(news.date)}</span>
                    <span class="news-card-views">👁 ${formatViews(news.views)}</span>
                </div>
            </div>
        </article>
    `).join('');
}

// Load trending news
function loadTrendingNews() {
    const trendingList = document.getElementById('trendingList');
    const trendingNews = [...newsData]
        .sort((a, b) => b.views - a.views)
        .slice(0, 5);
    
    trendingList.innerHTML = trendingNews.map((news, index) => `
        <div class="trending-item" data-id="${news.id}" onclick="window.location.href='news.html?id=${news.id}'">
            <div class="trending-number">${index + 1}</div>
            <div class="trending-content">
                <span class="trending-tag">${categoryNames[news.category]}</span>
                <h4 class="trending-title">${news.title}</h4>
                <div class="trending-meta">
                    <span>📅 ${formatDate(news.date)}</span>
                    <span>👁 ${formatViews(news.views)}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Setup event listeners
function setupEventListeners() {
    // Sort buttons
    document.querySelectorAll('.sort-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentSort = this.dataset.sort;
            loadNews();
        });
    });
    
    // News card click - navigate to news detail page
    const newsGrid = document.getElementById('newsGrid');
    if (newsGrid) {
        newsGrid.addEventListener('click', function(e) {
            const card = e.target.closest('.news-card');
            if (card) {
                const newsId = card.dataset.id;
                if (newsId) {
                    window.location.href = `news.html?id=${newsId}`;
                }
            }
        });
    }
    
    // Trending item click - navigate to news detail page
    const trendingList = document.getElementById('trendingList');
    if (trendingList) {
        trendingList.addEventListener('click', function(e) {
            const item = e.target.closest('.trending-item');
            if (item) {
                const newsId = item.dataset.id;
                if (newsId) {
                    window.location.href = `news.html?id=${newsId}`;
                }
            }
        });
    }
    
    // Hero news click - navigate to news detail page
    const heroNews = document.getElementById('heroNews');
    if (heroNews) {
        heroNews.addEventListener('click', function() {
            const heroNewsData = newsData.find(news => news.isHero);
            if (heroNewsData) {
                window.location.href = `news.html?id=${heroNewsData.id}`;
            }
        });
        heroNews.style.cursor = 'pointer';
    }
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { day: 'numeric', month: 'short' };
    return date.toLocaleDateString('ru-RU', options);
}

// Format views
function formatViews(views) {
    if (views >= 1000) {
        return (views / 1000).toFixed(1) + 'K';
    }
    return views.toString();
}
