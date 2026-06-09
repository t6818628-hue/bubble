const posts = [
    { id: 1, title: "IVE 'I AM' — гимн самооценки", text: "Песня возглавила все корейские чарты.", group: "gg", type: "hit", global: false },
    { id: 2, title: "IVE — первый миллион продаж альбома", text: "Исторический рекорд для женской группы.", group: "gg", type: "achievement", global: true },
    { id: 3, title: "IVE награда 'Лучшая женская группа' MAMA 2023", text: "Четвертая победа подряд.", group: "gg", type: "award", global: false },
    { id: 4, title: "IVE анонсировали мировой тур", text: "Концерты в Азии, США и Европе.", group: "gg", type: "tour", global: true },
    { id: 5, title: "IVE 'Kitsch' — пре-релиз сингл", text: "Топ чартов до выхода альбома.", group: "gg", type: "hit", global: false },
    { id: 6, title: "IVE 'Baddie' — хит №1 в Корее", text: "Песня заняла первое место в Melon TOP100.", group: "gg", type: "hit", global: false },
    { id: 7, title: "IVE 'Either Way' — глубокий клип", text: "Видео набрало 50 млн просмотров.", group: "gg", type: "mv", global: false },
    { id: 8, title: "IVE 'Off The Record' — джазовый саунд", text: "Экспериментальный жанр для группы.", group: "gg", type: "album", global: true },
    { id: 9, title: "IVE выиграли 'Song of the Year' за 'I AM'", text: "Golden Disc Awards 2024.", group: "gg", type: "award", global: false },
    { id: 10, title: "Wonyoung (IVE) стала амбассадором Miu Miu", text: "Контракт с люксовым брендом.", group: "gg", type: "fashion", global: false },
    { id: 11, title: "aespa 'Drama' — мощное возвращение", text: "Клип набрал 50 млн за 3 дня.", group: "gg", type: "comeback", global: true },
    { id: 12, title: "aespa выступили на Coachella", text: "Второе выступление группы на фестивале.", group: "gg", type: "performance", global: true },
    { id: 13, title: "aespa 'Spicy' — 1 место в Circle Chart", text: "Четвертый хит группы.", group: "gg", type: "hit", global: false },
    { id: 14, title: "aespa получили 'Best Metaverse Performance'", text: "Награда за инновационные выступления.", group: "gg", type: "award", global: false },
    { id: 15, title: "Winter (aespa) выпустила OST для дорамы", text: "Песня вошла в топ-10 мелодий.", group: "gg", type: "solo", global: false },
    { id: 16, title: "aespa 'Welcome to MY World' — коллаборация", text: "С участием ню-метал группы.", group: "gg", type: "album", global: true },
    { id: 17, title: "aespa 'Better Things' — английский сингл", text: "Первый полностью английский релиз.", group: "gg", type: "hit", global: true },
    { id: 18, title: "Karina (aespa) признана самой красивой айдолом", text: "Голосование Kpop voters.", group: "gg", type: "fashion", global: false },
    { id: 19, title: "NewJeans 'Super Shy' — вирус в TikTok", text: "Миллионы пользователей повторяют танец.", group: "gg", type: "viral", global: true },
    { id: 20, title: "NewJeans альбом 'Get Up' — 1 млн продаж", text: "Рекорд для 4 поколения.", group: "gg", type: "achievement", global: true },
    { id: 21, title: "NewJeans на Billboard Music Awards", text: "Номинация 'Лучший K-pop артист'.", group: "gg", type: "award", global: false },
    { id: 22, title: "Hanni (NewJeans) амбассадор Gucci", text: "Лицо нового кампании бренда.", group: "gg", type: "fashion", global: false },
    { id: 23, title: "NewJeans 'ETA' — клип снятый на iPhone", text: "Инновационный формат съёмки.", group: "gg", type: "mv", global: false },
    { id: 24, title: "NewJeans 'Cool With You' — с Тони Люнгом", text: "Сюрприз камео гонконгской звезды.", group: "gg", type: "mv", global: false },
    { id: 25, title: "NewJeans 'Ditto' — зимний хит", text: "Песня держалась на первом месте 13 недель.", group: "gg", type: "hit", global: false },
    { id: 26, title: "LE SSERAFIM 'UNFORGIVEN' — с Nile Rodgers", text: "Коллаборация с легендарным продюсером.", group: "gg", type: "album", global: true },
    { id: 27, title: "LE SSERAFIM — 3 место в Billboard 200", text: "Исторический успех.", group: "gg", type: "chart", global: true },
    { id: 28, title: "Sakura и Chaewon интервью Forbes", text: "О влиянии группы на индустрию.", group: "gg", type: "media", global: false },
    { id: 29, title: "LE SSERAFIM 'Eve, Psyche' тренд", text: "Танцевальный челлендж в TikTok.", group: "gg", type: "hit", global: false },
    { id: 30, title: "NMIXX 'DICE' — экспериментальный звук", text: "Mixxpop, хайп в соцсетях.", group: "gg", type: "hit", global: false },
    { id: 31, title: "KISS OF LIFE дебютный EP", text: "Хардкор концепт, сильный вокал.", group: "gg", type: "debut", global: false },
    { id: 32, title: "BABYMONSTER 'Batter Up' — дебют", text: "YG новая женская группа.", group: "gg", type: "debut", global: false },
    { id: 33, title: "tripleS 'Rising' — гравитация", text: "Система объектов, много участниц.", group: "gg", type: "album", global: false },
    { id: 34, title: "ZEROBASEONE 'In Bloom' — дебют", text: "Победа на Boys Planet 2023.", group: "bg", type: "debut", global: false },
    { id: 35, title: "ZB1 'Crush' — хитовое возвращение", text: "Второй мини-альбом группы.", group: "bg", type: "comeback", global: true },
    { id: 36, title: "ZB1 выиграли 'Best New Male Artist'", text: "MAMA 2023 награда.", group: "bg", type: "award", global: false },
    { id: 37, title: "ZB1 анонсировали японский тур", text: "Осака, Токио, Нагоя.", group: "bg", type: "tour", global: true },
    { id: 38, title: "ZB1 'Melting Point' — зимний альбом", text: "Продажи 500k за первую неделю.", group: "bg", type: "album", global: true },
    { id: 39, title: "ZB1 участники запустили подкаст", text: "Истории из трейни дней.", group: "bg", type: "media", global: false },
    { id: 40, title: "ZB1 'Feel the Pop' — японский сингл", text: "Oricon чарт №1.", group: "bg", type: "hit", global: false },
    { id: 41, title: "RIIZE 'Get A Guitar' — вирусный дебют", text: "SM Entertainment представили новую группу.", group: "bg", type: "debut", global: false },
    { id: 42, title: "RIIZE 'Talk Saxy' — новый сингл", text: "Осенний хит 2023.", group: "bg", type: "hit", global: false },
    { id: 43, title: "RIIZE анонсировали первый фан-концерт", text: "Билеты раскупили за час.", group: "bg", type: "tour", global: true },
    { id: 44, title: "RIIZE получили 'Rookie of the Year'", text: "Circle Chart Awards.", group: "bg", type: "award", global: false },
    { id: 45, title: "RIIZE 'Love 119' — зимняя баллада", text: "Топ-10 всех корейских чартов.", group: "bg", type: "hit", global: false },
    { id: 46, title: "RIIZE 'Siren' — преддебютный сингл", text: "Концепт силачей.", group: "bg", type: "debut", global: false },
    { id: 47, title: "BOYNEXTDOOR 'But Sometimes' — хит", text: "Песня продюсера ZICO.", group: "bg", type: "hit", global: false },
    { id: 48, title: "BOYNEXTDOOR 'One and Only' альбом", text: "Платиновый статус.", group: "bg", type: "album", global: true },
    { id: 49, title: "BOYNEXTDOOR 'Earth, Wind & Fire' — камбэк", text: "Новый мини-альбом группы.", group: "bg", type: "comeback", global: true },
    { id: 50, title: "BOYNEXTDOOR 'Serenade' — вирус TikTok", text: "Танцевальный челлендж.", group: "bg", type: "viral", global: false },
    { id: 51, title: "BOYNEXTDOOR на KCON Japan", text: "Выступление на главной сцене.", group: "bg", type: "performance", global: true },
    { id: 52, title: "&TEAM 'Firework' — японо-корейский проект", text: "Растёт фанбаза в Японии.", group: "bg", type: "global", global: true },
    { id: 53, title: "&TEAM 'War Cry' — камбэк", text: "Первый полноценный альбом.", group: "bg", type: "album", global: true },
    { id: 54, title: "&TEAM 'Dropkick' — хитовый сингл", text: "Японский Oricon чарт №1.", group: "bg", type: "hit", global: false },
    { id: 55, title: "xikers 'Tricky House' — дебют", text: "Младшие братья ATEEZ.", group: "bg", type: "debut", global: false },
    { id: 56, title: "xikers 'Rockstar' — мощный камбэк", text: "Энергичный перфоманс.", group: "bg", type: "comeback", global: true },
    { id: 57, title: "EVNNE 'Trouble' — дебют", text: "Участники от Boys Planet.", group: "bg", type: "debut", global: false },
    { id: 58, title: "EVNNE 'Role Model' — сингл", text: "Танцевальный хит.", group: "bg", type: "hit", global: false },
    { id: 59, title: "TWS 'Oh Mymy' — дебют", text: "Новая группа от Pledis.", group: "bg", type: "debut", global: false },
    { id: 60, title: "BABYMONSTER анонсировали мировой тур", text: "Концерты по всему миру.", group: "gg", type: "tour", global: true }
];

let likedIds = [];
let breakActive = false;

function saveState() {
    localStorage.setItem("kpopLiked", JSON.stringify(likedIds));
}

function loadState() {
    const liked = localStorage.getItem("kpopLiked");
    if (liked) likedIds = JSON.parse(liked);
}

function shuffleArray(arr) {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function getFilteredPosts() {
    if (breakActive) {
        return shuffleArray([...posts]);
    }
    const likedGroups = [...new Set(posts.filter(p => likedIds.includes(p.id)).map(p => p.group))];
    let filtered = posts.filter(post => {
        if (post.global) return true;
        if (likedGroups.length === 0) return true;
        if (likedGroups.includes(post.group)) return true;
        return false;
    });
    return shuffleArray(filtered).slice(0, 40);
}

function updateStats() {
    document.getElementById("totalCount").innerText = posts.length;
    document.getElementById("likedCount").innerText = likedIds.length;
    const likedGroups = [...new Set(posts.filter(p => likedIds.includes(p.id)).map(p => p.group))];
    let label = "нейтральный (лайкайте посты)";
    if (likedGroups.length === 1 && likedGroups[0] === "gg") label = "женские группы";
    if (likedGroups.length === 1 && likedGroups[0] === "bg") label = "мужские группы";
    if (likedGroups.includes("gg") && likedGroups.includes("bg")) label = "смешанный (обе категории)";
    document.getElementById("prefLabel").innerText = label;
}

function renderFeed() {
    let feed = getFilteredPosts();
    const container = document.getElementById("feed");
    container.innerHTML = "";
    feed.forEach(post => {
        const isLiked = likedIds.includes(post.id);
        const div = document.createElement("div");
        div.className = "post" + (isLiked ? " liked" : "");
        div.innerHTML = `
            <div class="post-title">${escapeHtml(post.title)}</div>
            <div class="post-text">${escapeHtml(post.text)}</div>
            <div class="post-footer">
                <button class="like-btn ${isLiked ? 'liked' : ''}" data-id="${post.id}">❤️ ${isLiked ? "Лайк" : "Нравится"}</button>
                <span>${post.group === "gg" ? "👩" : "👨"} ${post.type} ${post.global ? "🌍" : ""}</span>
            </div>
        `;
        container.appendChild(div);
    });
    attachLikeEvents();
    updateStats();
}

function escapeHtml(str) {
    if (!str) return "";
    return str.replace(/[&<>]/g, function(m) {
        if (m === "&") return "&amp;";
        if (m === "<") return "&lt;";
        return "&gt;";
    });
}

function attachLikeEvents() {
    document.querySelectorAll(".like-btn").forEach(btn => {
        btn.removeEventListener("click", likeHandler);
        btn.addEventListener("click", likeHandler);
    });
}

function likeHandler(e) {
    const id = parseInt(e.currentTarget.getAttribute("data-id"));
    if (likedIds.includes(id)) {
        likedIds = likedIds.filter(i => i !== id);
    } else {
        likedIds.push(id);
    }
    saveState();
    renderFeed();
}

document.getElementById("breakBtn").onclick = () => {
    breakActive = true;
    renderFeed();
    setTimeout(() => {
        breakActive = false;
        renderFeed();
    }, 5000);
};

document.getElementById("resetBtn").onclick = () => {
    likedIds = [];
    saveState();
    renderFeed();
};

document.getElementById("compareBtn").onclick = () => {
    const styleA = document.getElementById("compareA").value;
    const styleB = document.getElementById("compareB").value;
    
    let feedA = [];
    let feedB = [];
    
    if (styleA === "gg") feedA = posts.filter(p => p.group === "gg" && !p.global).slice(0, 5);
    if (styleA === "bg") feedA = posts.filter(p => p.group === "bg" && !p.global).slice(0, 5);
    if (styleA === "both") feedA = posts.filter(p => !p.global).slice(0, 5);
    
    if (styleB === "gg") feedB = posts.filter(p => p.group === "gg" && !p.global).slice(0, 5);
    if (styleB === "bg") feedB = posts.filter(p => p.group === "bg" && !p.global).slice(0, 5);
    if (styleB === "both") feedB = posts.filter(p => !p.global).slice(0, 5);
    
    const titlesA = feedA.map(p => p.title).join("; ");
    const titlesB = feedB.map(p => p.title).join("; ");
    
    document.getElementById("compareResult").innerHTML = `
        <strong>👤 Пользователь А (${styleA === "gg" ? "лайкал женские" : styleA === "bg" ? "лайкал мужские" : "лайкал и те, и другие"}):</strong> ${titlesA}<br>
        <strong>👤 Пользователь Б (${styleB === "gg" ? "лайкал женские" : styleB === "bg" ? "лайкал мужские" : "лайкал и те, и другие"}):</strong> ${titlesB}<br>
        <span style="color:#1f5880;"> Разные предпочтения = разная лента!</span>
    `;
};

loadState();
renderFeed();