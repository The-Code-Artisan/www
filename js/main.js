const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const stack = document.querySelector(".work__stack");
const projects = stack.querySelectorAll(".project");
const status = document.querySelector('#work-status');
let current = 0;

function show(index) {
    projects[current].classList.remove("is-active");
    projects[current].inert = true;

    current = (index + projects.length) % projects.length;

    projects[current].classList.add("is-active");
    projects[current].inert = false;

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
