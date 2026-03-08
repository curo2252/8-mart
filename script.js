const floatingBtn = document.getElementById('floatingBtn');
const leafContainer = document.querySelector('.leaf-container');
const giftBox = document.getElementById('giftBox');

const isMobile = window.innerWidth <= 480;
const imgSize = isMobile ? "220px" : "205px";
const msgFontSize = isMobile ? "18px" : "24px";
const msgTop = isMobile ? "calc(47.5% - 130px)" : "calc(47.5% - 160px)";

// создаём первую картинку
const firstImg = document.createElement('img');
firstImg.src = "cat.png";
firstImg.classList.add('surprise');
firstImg.style.opacity = 0;
firstImg.style.pointerEvents = 'none';
document.body.appendChild(firstImg);

// создаём вторую картинку
const secondImg = document.createElement('img');
secondImg.src = "cat2.png";
secondImg.style.position = "fixed";
secondImg.style.left = "50%";
secondImg.style.top = "47.5%";
secondImg.style.transform = "translate(-50%, -50%)";
secondImg.style.width = imgSize;
secondImg.style.height = imgSize;
secondImg.style.objectFit = "contain";
secondImg.style.opacity = "0";
secondImg.style.pointerEvents = "none";
secondImg.style.cursor = "pointer";
secondImg.style.zIndex = "5";
secondImg.style.transition = "none";
document.body.appendChild(secondImg);

// создаём прямоугольник с поздравлением
const msgBox = document.createElement('div');
msgBox.innerText = "С 8 марта! 🌸";
msgBox.style.position = "fixed";
msgBox.style.left = "50%";
msgBox.style.top = msgTop;
msgBox.style.transform = "translateX(-50%)";
msgBox.style.background = "rgba(255, 105, 180, 0.9)";
msgBox.style.color = "white";
msgBox.style.fontSize = msgFontSize;
msgBox.style.fontWeight = "bold";
msgBox.style.padding = isMobile ? "12px 24px" : "16px 32px";
msgBox.style.borderRadius = "16px";
msgBox.style.boxShadow = "0 8px 24px rgba(255, 105, 180, 0.5)";
msgBox.style.opacity = "0";
msgBox.style.transition = "opacity 0.5s ease";
msgBox.style.zIndex = "6";
msgBox.style.pointerEvents = "none";
msgBox.style.whiteSpace = "nowrap";
document.body.appendChild(msgBox);

let isLocked = false;
let clickStage = 0;
let leafInterval = null;
let chaseTimeout = null;

// начальная позиция кнопки
const initialX = window.innerWidth / 2 - 40;
const initialY = window.innerHeight / 2 - 40 + (isMobile ? 140 : 190);
floatingBtn.style.left = initialX + 'px';
floatingBtn.style.top = initialY + 'px';

// кнопка убегает
function evadeMouse() {
    if (isLocked) return;
    const padding = 20;
    const maxX = window.innerWidth - floatingBtn.offsetWidth - padding;
    const maxY = window.innerHeight - floatingBtn.offsetHeight - padding;
    floatingBtn.style.left = Math.random() * maxX + padding + 'px';
    floatingBtn.style.top = Math.random() * maxY + padding + 'px';
}

floatingBtn.addEventListener('mouseenter', () => {
    if (!isLocked) evadeMouse();
});

// на мобильном убегание по касанию
document.addEventListener('touchstart', (e) => {
    if (isLocked) return;
    const touch = e.touches[0];
    const rect = floatingBtn.getBoundingClientRect();
    const dx = touch.clientX - (rect.left + rect.width / 2);
    const dy = touch.clientY - (rect.top + rect.height / 2);
    if (Math.hypot(dx, dy) < 120) evadeMouse();
}, { passive: true });

document.addEventListener('mousemove', (e) => {
    if (isLocked) return;
    const rect = floatingBtn.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    if (Math.hypot(dx, dy) < 100) evadeMouse();
});

// листопад
function createLeaf() {
    const leaf = document.createElement('div');
    leaf.classList.add('leaf');
    leaf.style.left = Math.random() * window.innerWidth + 'px';
    leafContainer.appendChild(leaf);
    leaf.addEventListener('animationend', () => leaf.remove());
}

function startRain() {
    if (leafInterval) return;
    leafInterval = setInterval(createLeaf, 250);
}

// таймер возврата кнопки
function startChaseTimer() {
    if (chaseTimeout) return;
    chaseTimeout = setTimeout(() => {
        floatingBtn.style.left = initialX + 'px';
        floatingBtn.style.top = initialY + 'px';
        isLocked = true;
    }, 15000);
}

// клик по кнопке
floatingBtn.addEventListener('click', () => {
    if (clickStage === 0) {
        isLocked = true;
        floatingBtn.style.left = initialX + 'px';
        floatingBtn.style.top = initialY + 'px';
        startRain();
        clickStage = 1;
    } else if (clickStage === 1) {
        giftBox.style.display = "block";
        clickStage = 2;
    }
});

// клик по коробке
giftBox.addEventListener('click', () => {
    if (clickStage === 2) {
        giftBox.classList.add('open');
        setTimeout(() => giftBox.classList.add('fade-out'), 1000);
        setTimeout(() => {
            giftBox.style.display = 'none';
            firstImg.style.opacity = 1;
            firstImg.style.pointerEvents = 'auto';
        }, 2000);
        clickStage = 3;
    }
});

// клик по первой картинке
firstImg.addEventListener('click', () => {
    firstImg.style.opacity = '0';
    firstImg.style.pointerEvents = 'none';

    void secondImg.offsetWidth;

    secondImg.style.opacity = '1';
    secondImg.style.pointerEvents = 'auto';

    msgBox.style.opacity = '1';
});

startChaseTimer();