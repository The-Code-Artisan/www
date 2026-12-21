const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const stack = document.querySelector(".work__stack");
const projects = stack.querySelectorAll(".project");
const status = document.querySelector('#work-status');
let current = 0;

// The slider only runs from 48em up; on phones every project is shown
const slider = window.matchMedia("(min-width: 48em)");

function syncInert() {
    projects.forEach((project, i) => {
        project.inert = slider.matches && i !== current;
    });
}

syncInert();
slider.addEventListener("change", syncInert);

function show(index) {
    projects[current].classList.remove("is-active");

    current = (index + projects.length) % projects.length;

    projects[current].classList.add("is-active");
    syncInert();

    const title = projects[current].querySelector('h3').textContent;
    status.textContent = `Project ${current + 1} of ${projects.length}: ${title}`;
}

stack.addEventListener('click', (event) => {
    const button = event.target.closest('.project__arrow');
    if (!button) return;

    const direction = button.dataset.direction;

    const update = () => {
        show(direction === 'next' ? current + 1 : current - 1);
        projects[current].querySelector(`[data-direction="${direction}"]`).focus();
    }

    if (!document.startViewTransition || reduceMotion.matches) {
        update();
    } else {
        document.startViewTransition(update);
    }

});

// Intro stars
const SVG_NS = "http://www.w3.org/2000/svg";
const starGroup = document.querySelector(".intro__stars");

function makeRandom(seed) {
    let value = seed;
    return () => {
        value = (value * 9301 + 49297) % 233280;
        return value / 233280;
    };
}

function drawStars(group, seed, count, centerX, centerY, minDistance, maxDistance) {
    const random = makeRandom(seed);

    for (let i = 0; i < count; i++) {
        const angle = random() * Math.PI * 2;
        const distance = minDistance + random() * (maxDistance - minDistance);
        const size = random() < 0.2 ? 7 : 4;

        const star = document.createElementNS(SVG_NS, 'rect');
        star.setAttribute('x', Math.round(centerX + Math.cos(angle) * distance).toString());
        star.setAttribute('y', Math.round(centerY + Math.sin(angle) * distance).toString());
        star.setAttribute('width', size);
        star.setAttribute('height', size);
        group.append(star);
    }
}

drawStars(document.querySelector('.intro__scene--desktop .intro__stars'), 21, 200,
    -420, 460, 460, 2250);
drawStars(document.querySelector('.intro__stars--phone'), 23, 450,
    1150, 1550, 420, 3300);

// Intro motion
const scenes = document.querySelectorAll(".intro__scene");

function applyMotionPreference() {
    if (reduceMotion.matches) {
        scenes.forEach((scene) => {
            scene.setCurrentTime(7);
            scene.pauseAnimations();
        })

    } else {
        scenes.forEach(scene => scene.unpauseAnimations());
    }
}

applyMotionPreference();
reduceMotion.addEventListener('change', applyMotionPreference)
