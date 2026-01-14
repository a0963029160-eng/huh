const follower = document.getElementById('follower');
const handBtn = document.getElementById('handBtn');
const dialogBox = document.getElementById('dialog');
const baldButton = document.getElementById('baldBtn');

let mouseX = 0, mouseY = 0;
let currentScale = 1;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX - 30;
    mouseY = e.clientY - 30;
    updateFollower();
    if (handBtn) {
        const isRightSide = e.clientX > (window.innerWidth * 0.6);
        const isTopPage = window.scrollY < 600;
        if (isRightSide && isTopPage) {
            handBtn.style.opacity = '1';
            handBtn.style.pointerEvents = 'auto';
        } else {
            handBtn.style.opacity = '0';
            handBtn.style.pointerEvents = 'none';
        }
    }
});

function updateFollower() {
    if (follower) {
        follower.style.transform = `translate(${mouseX}px, ${mouseY}px) scale(${currentScale})`;
    }
}

document.addEventListener('mousedown', () => {
    currentScale = 0.8;
    updateFollower();
});

document.addEventListener('mouseup', () => {
    currentScale = 1;
    updateFollower();
});

if (handBtn && dialogBox) {
    handBtn.addEventListener('click', (e) => {
        e.stopPropagation(); 
        dialogBox.style.display = (dialogBox.style.display === 'block') ? 'none' : 'block';
    });
}

window.addEventListener('click', () => {
    if (dialogBox) dialogBox.style.display = 'none';
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        document.body.classList.add('scrolled');
    } else {
        document.body.classList.remove('scrolled');
    }
});

function openWork(imgSrc) {
    const viewer = document.getElementById('workViewer');
    const fullImg = document.getElementById('fullImg');
    if (viewer && fullImg) {
        fullImg.src = imgSrc;
        viewer.style.display = 'flex';
    }
}

function closeWork() {
    const viewer = document.getElementById('workViewer');
    if (viewer) viewer.style.display = 'none';
}

if (baldButton) {
    baldButton.addEventListener('click', function(e) {
        e.stopPropagation();

        const effect = document.createElement('img');
        effect.src = 'bald.png'; 
        effect.classList.add('click-effect-img');
        effect.style.width = '80px'; 
        effect.style.height = 'auto';
        effect.style.left = e.clientX + 'px';
        effect.style.top = e.clientY + 'px';
        
        document.body.appendChild(effect);
        
        setTimeout(() => {
            effect.remove();
        }, 1500);
    });
}