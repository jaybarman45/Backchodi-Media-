// =====================================
// BACKCHODI WEBSITE
// =====================================

// PASTE YOUR VIDEO LINKS HERE (in order: Video 1, Video 2, ...)
// Accepts YouTube links (watch, youtu.be, shorts, embed) or video IDs

const videoLinks = [
    "https://youtu.be/dj5hZHYGX0A?si=W5vibmPo3P9WsSU1", // 1 (Vid1)
    "https://youtu.be/YQ3M638MrCY?si=_N1UCKeJWWl7_s2M", // 2 (Vid2)
    "https://youtu.be/idJ7G4VOGJc?si=ZTDdBoQHL6qq40Tk", // 3 (Vid3)
    "https://youtu.be/D9PcX3f4-qs?si=MEtf-_A8r0kYcQwI", // 4 (Vid4)
    "https://youtu.be/dYReoF1LsBo?feature=shared",     // 5 (Vid5)
    "", // 6
    "", // 7
    "", // 8
    "", // 9
    "", // 10
    "", // 11
    "", // 12
    "", // 13
    "", // 14
    "", // 15
    "", // 16
    "", // 17
    "", // 18
    "", // 19
    ""  // 20
];


// VIDEO CATEGORIES

const categories = ["funny", "crazy", "random"];


// VIDEO DATABASE

const videos = videoLinks.map((link, index) => {

    const i = index + 1;

    return {

        id: i,

        title: `Backchodi #${i}`,

        description: "Another legendary moment 💀",

        link: link,

        thumbnail: `thumb${i}.jpg`,

        category: categories[index % categories.length]

    };

});


// =====================================
// ELEMENTS
// =====================================

const videoGrid = document.getElementById("videoGrid");

const searchInput = document.getElementById("searchInput");

const filterButtons = document.querySelectorAll(".filter");

const emptyMessage = document.getElementById("emptyMessage");

const videoCount = document.getElementById("videoCount");

const videoModal = document.getElementById("videoModal");

const modalIframe = document.getElementById("modalIframe");

const modalTitle = document.getElementById("modalTitle");

const closeModal = document.getElementById("closeModal");


// =====================================
// VIDEO COUNTER
// =====================================

videoCount.textContent = String(videos.length).padStart(2, "0");


// =====================================
// LINK TO EMBED HELPER
// =====================================

function getYouTubeId(input) {

    if (!input) return "";

    const trimmed = input.trim();

    const patterns = [
        /(?:youtube\.com\/watch\?.*v=)([a-zA-Z0-9_-]{11})/,
        /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
        /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
        /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
        /^([a-zA-Z0-9_-]{11})$/
    ];

    for (const pattern of patterns) {

        const match = trimmed.match(pattern);

        if (match && match[1]) {

            return match[1];

        }

    }

    return "";

}

function getEmbedUrl(rawLink) {

    const trimmed = (rawLink || "").trim();

    if (!trimmed) return "";

    const ytId = getYouTubeId(trimmed);

    if (ytId) {

        return `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`;

    }

    return trimmed;

}


// =====================================
// DISPLAY VIDEOS
// =====================================

function displayVideos(videoList) {

    videoGrid.innerHTML = "";

    emptyMessage.style.display =
        videoList.length === 0 ? "block" : "none";

    videoList.forEach((video, index) => {

        const card = document.createElement("div");

        card.className = "video-card";

        card.style.animationDelay = `${index * 0.07}s`;

        card.innerHTML = `

            <div class="video-thumb">

                <img
                    src="${video.thumbnail}"
                    alt="${video.title}"
                    loading="lazy"
                    onerror="this.style.display='none'"
                >

                <span class="video-number">
                    VID-${String(video.id).padStart(2, "0")}
                </span>

                <div class="play-icon">▶</div>

            </div>

            <div class="video-info">

                <h3>${video.title}</h3>

                <p>${video.description}</p>

                <span class="video-tag">
                    ${video.category.toUpperCase()}
                </span>

            </div>

        `;

        card.addEventListener("click", () => {

            openVideo(video);

        });

        videoGrid.appendChild(card);

    });

}


// =====================================
// OPEN VIDEO PLAYER
// =====================================

function openVideo(video) {

    const embedSrc = getEmbedUrl(video.link);

    modalIframe.src = embedSrc;

    modalTitle.textContent = video.title;

    videoModal.classList.add("show");

    document.body.style.overflow = "hidden";

}


// =====================================
// CLOSE VIDEO PLAYER
// =====================================

function closeVideo() {

    modalIframe.src = "";

    videoModal.classList.remove("show");

    document.body.style.overflow = "";

}


closeModal.addEventListener("click", closeVideo);


// CLOSE BY CLICKING OUTSIDE

videoModal.addEventListener("click", (event) => {

    if (event.target === videoModal) {

        closeVideo();

    }

});


// CLOSE WITH ESCAPE KEY

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        closeVideo();

    }

});


// =====================================
// SEARCH FUNCTION
// =====================================

searchInput.addEventListener("input", () => {

    filterVideos();

});


// =====================================
// CATEGORY FILTER
// =====================================

let activeCategory = "all";

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        activeCategory = button.dataset.filter;

        filterVideos();

    });

});


// =====================================
// FILTER VIDEOS
// =====================================

function filterVideos() {

    const searchText = searchInput.value.toLowerCase().trim();

    const filteredVideos = videos.filter(video => {

        const matchesSearch =

            video.title.toLowerCase().includes(searchText) ||

            video.description.toLowerCase().includes(searchText);


        const matchesCategory =

            activeCategory === "all" ||

            video.category === activeCategory;


        return matchesSearch && matchesCategory;

    });

    displayVideos(filteredVideos);

}


// =====================================
// CURSOR GLOW EFFECT
// =====================================

const cursorGlow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (event) => {

    cursorGlow.style.left = `${event.clientX}px`;

    cursorGlow.style.top = `${event.clientY}px`;

});


// =====================================
// INITIALIZE WEBSITE
// =====================================

displayVideos(videos);
