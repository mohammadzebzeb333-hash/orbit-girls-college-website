const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

menuBtn.addEventListener("click", () => {
nav.classList.toggle("active");
});

window.addEventListener("scroll", () => {

const header = document.getElementById("header");

if(window.scrollY > 50){
header.style.background = "#b30000";
}
else{
header.style.background = "#d50000";
}

});
/* Admission Form Message */

const admissionForm = document.querySelector(".admission form");

if(admissionForm){

admissionForm.addEventListener("submit", function(e){

e.preventDefault();

alert("Thank You! Your admission application has been submitted successfully.");

admissionForm.reset();

});

}

/* News Cards Animation */

const newsCards = document.querySelectorAll(".news-card");

newsCards.forEach(card => {

card.addEventListener("mouseenter", () => {
card.style.transform = "translateY(-10px)";
});

card.addEventListener("mouseleave", () => {
card.style.transform = "translateY(0)";
});

});

/* Feature Cards Animation */

const featureCards = document.querySelectorAll(".feature-card");

featureCards.forEach(card => {

card.addEventListener("mouseenter", () => {
card.style.transform = "translateY(-10px)";
});

card.addEventListener("mouseleave", () => {
card.style.transform = "translateY(0)";
});

});