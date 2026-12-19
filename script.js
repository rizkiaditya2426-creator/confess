const pages = document.querySelectorAll(".page");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const ambient = document.getElementById("ambient");
const celebrationLayer = document.getElementById("celebrationLayer");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const musicLabel = document.getElementById("musicLabel");
const noBtn = document.getElementById("noBtn");

let currentPage = 0;
let typingTimer = null;

function showPage(index) {
    if (index < 0 || index >= pages.length) return;

    pages.forEach((page, i) => {
        page.classList.toggle("active", i === index);
    });

    currentPage = index;

    progressFill.style.width = `${((index + 1) / pages.length) * 100}%`;
    progressText.textContent = `${index + 1} / ${pages.length}`;

    if (index === 1) typeIntro();

    if (index === 2) {
        document.getElementById("envelopeWrap").classList.add("opened");
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function typeIntro() {
    const target = document.getElementById("introText");
    const message = "Sebenernya aku sudah lama ingin mengatakan ini. Ada perasaan yang selama ini aku simpan, dan sekarang aku ingin kamu mengetahuinya.";

    clearInterval(typingTimer);
    target.textContent = "";

    let i = 0;

    typingTimer = setInterval(() => {
        target.textContent += message[i];
        i++;

        if (i >= message.length) clearInterval(typingTimer);
    }, 38);
}

document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", () => {
        popHearts();
        showPage(Number(button.dataset.next));
    });
});

document.querySelectorAll("[data-back]").forEach(button => {
    button.addEventListener("click", () => {
        showPage(Number(button.dataset.back));
    });
});

function popHearts() {
    const symbols = ["♡", "♥", "✦", "🌸", "💗"];

    for (let i = 0; i < 12; i++) {
        const element = document.createElement("span");

        element.className = "floaty";
        element.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        element.style.left = `${Math.random() * 100}%`;
        element.style.fontSize = `${14 + Math.random() * 17}px`;
        element.style.animationDuration = `${3 + Math.random() * 3}s`;

        ambient.appendChild(element);

        setTimeout(() => element.remove(), 6500);
    }
}

setInterval(() => {
    if (document.hidden) return;

    const element = document.createElement("span");
    const symbols = ["♡", "✧", "🌸", "♥", "💗"];

    element.className = "floaty";
    element.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    element.style.left = `${Math.random() * 100}%`;
    element.style.fontSize = `${12 + Math.random() * 14}px`;
    element.style.animationDuration = `${7 + Math.random() * 5}s`;

    ambient.appendChild(element);

    setTimeout(() => element.remove(), 12500);
}, 1100);

function celebrate() {
    const pieces = ["💗", "💖", "💕", "🌸", "✨", "🎉", "❤️", "🌷"];

    for (let i = 0; i < 65; i++) {
        const piece = document.createElement("span");

        piece.className = "confetti";
        piece.textContent = pieces[Math.floor(Math.random() * pieces.length)];
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.animationDelay = `${Math.random() * 1.2}s`;
        piece.style.fontSize = `${15 + Math.random() * 19}px`;

        celebrationLayer.appendChild(piece);

        setTimeout(() => piece.remove(), 4500);
    }
}

document.getElementById("yesBtn").addEventListener("click", () => {
    document.getElementById("endingEmoji").textContent = "🥳💗";
    document.getElementById("endingEyebrow").textContent = "SEBUAH AWAL YANG INDAH!";
    document.getElementById("endingTitle").textContent = "YEAYYYY!!! 🥳❤️";
    document.getElementById("endingCopy").textContent = "Terima kasih sudah menerima perasaanku. Semoga kita bisa menciptakan banyak cerita indah, saling memahami, dan menjaga satu sama lain. Aku senang akhirnya bisa menjadi seseorang yang lebih dekat denganmu. ❤️";

    showPage(4);
    celebrate();
});

function moveNoButton() {
    const button = noBtn;
    const rect = button.getBoundingClientRect();

    const maxX = window.innerWidth - rect.width - 20;
    const maxY = window.innerHeight - rect.height - 20;

    const randomX = Math.max(10, Math.random() * maxX);
    const randomY = Math.max(10, Math.random() * maxY);

    button.style.position = "fixed";
    button.style.left = `${randomX}px`;
    button.style.top = `${randomY}px`;
    button.style.zIndex = "9999";
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("touchstart", event => {
    event.preventDefault();
    moveNoButton();
});

noBtn.addEventListener("click", event => {
    event.preventDefault();
    moveNoButton();
});

document.getElementById("replayBtn").addEventListener("click", () => {
    clearInterval(typingTimer);

    noBtn.style.position = "";
    noBtn.style.left = "";
    noBtn.style.top = "";
    noBtn.style.zIndex = "";

    showPage(0);
});

musicBtn.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
            musicLabel.textContent = "Jeda musik";
            musicBtn.setAttribute("aria-label", "Jeda musik");
        } catch (error) {
            musicLabel.textContent = "Musik tidak tersedia";
            console.error("Musik gagal diputar:", error);
        }
    } else {
        music.pause();
        musicLabel.textContent = "Putar musik";
        musicBtn.setAttribute("aria-label", "Putar musik");
    }
});

music.addEventListener("ended", () => {
    musicLabel.textContent = "Putar musik";
});

showPage(0);