const arrows = document.querySelector('.stateArrows');
const states = document.querySelector('.stateList');

arrows.addEventListener('click', mobileMenu);

function mobileMenu() {
    arrows.classList.toggle('active');
    states.classList.toggle('active');

    const isOpen = arrows.classList.contains('active');
    arrows.setAttribute('aria-expanded', isOpen);
}
document.querySelectorAll('.navLinkes a').forEach(link => {
    link.addEventListener('click', () => {
        arrows.classList.remove('active');
        states.classList.remove('active');
        arrows.setAttribute('aria-expanded', 'false');
    });
});