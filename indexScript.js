/*Cities' Slider*/
const citySlider = document.querySelector("#citySlider");
const slider = document.querySelector("#citySlider figure");
const radios = document.querySelectorAll('input[name="r"]');
const bars = document.querySelectorAll(".switchBar");
const prevArrow = document.querySelector(".leftArrow");
const nextArrow = document.querySelector(".rightArrow");

let currentCity = 0;
let autoSlide;

function showSlide(city) {
    currentCity = city;
    slider.style.transform = `translateX(-${city * 10}%)`;
    radios[city].checked = true;
    bars.forEach(bar => bar.classList.remove("active"));
    bars[city].classList.add("active");
}
function nextSlide() {
    let next = (currentCity + 1) % radios.length;
    showSlide(next);
}
function prevSlide() {
    let prev = (currentCity - 1) % radios.length;
    showSlide(prev);
}
function startAutoSlide() {
    clearInterval(autoSlide);
    autoSlide = setInterval(nextSlide, 5000);
}
function stopAutoSlide() {
    clearInterval(autoSlide);
}
radios.forEach((radio, index) => {
    radio.addEventListener("change", function() {
        if (this.checked) {
            showSlide(index);
            startAutoSlide();
        }
    });
});
prevArrow.addEventListener("click", function() {
    prevSlide();
    startAutoSlide();
});
nextArrow.addEventListener("click", function() {
    nextSlide();
    startAutoSlide();
});
citySlider.addEventListener("mouseenter", stopAutoSlide);
citySlider.addEventListener("mouseleave", startAutoSlide);
showSlide(0);
startAutoSlide();

/*Promo Buttons*/
const defTitle = document.querySelector("#defPlanTitle")
const foodTitle = document.querySelector("#foodPlanTitle")
const defPlan = document.querySelector("#planR")
const foodPlan = document.querySelector("#planF")
const defList = document.querySelector("#regular")
const foodList = document.querySelector("#food")

defPlan.addEventListener("click", event =>{
    defList.style.display = "block"
    foodList.style.display = "none"
    defTitle.style.display = "block"
    foodTitle.style.display = "none"
})

foodPlan.addEventListener("click", event =>{
    defList.style.display = "none"
    foodList.style.display = "block"
    defTitle.style.display = "none"
    foodTitle.style.display = "block"
})