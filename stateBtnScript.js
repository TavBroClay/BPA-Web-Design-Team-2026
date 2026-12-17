const arrows = document.querySelector('.stateArrows');
const states = document.querySelector('.stateList');
const falseArrow = document.querySelector('.false');
const trueArrow = document.querySelector('.true');

arrows.addEventListener('click', mobileMenu);

function mobileMenu() {
    arrows.classList.toggle('active');
    states.classList.toggle('active');

    const isOpen = arrows.classList.contains('active');
    arrows.setAttribute('aria-expanded', isOpen);

    if (isOpen) {
        falseArrow.style.display = 'none';
        trueArrow.style.display = 'inline-block';
        trueArrow.style.rotate = '90deg';
    }
    else {
        falseArrow.style.display = 'inline-block';
        trueArrow.style.display = 'none';
        trueArrow.style.rotate = '0deg';
    }
}
document.querySelectorAll('.navLinkes a').forEach(link => {
    link.addEventListener('click', () => {
        arrows.classList.remove('active');
        states.classList.remove('active');
        arrows.setAttribute('aria-expanded', 'false');
    });
});

