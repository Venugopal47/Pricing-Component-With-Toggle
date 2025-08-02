const inputBox=document.getElementById("inputBox");
const toggle=inputBox.closest(".toggle");
const monthlyCosts=document.querySelectorAll(".monthly");
const yearlyCosts=document.querySelectorAll(".annually");

toggle.addEventListener("click",changePriceTypes);

function changePriceTypes(){   
    const slider=toggle.querySelector(".slider");
    const sliderButton=toggle.querySelector(".slider-button");
    if(inputBox.checked){
        slider.classList.add("bg-blue-500");
        slider.classList.remove("bg-from");
        sliderButton.classList.add("-translate-x-6");
        yearlyCosts.forEach(element => {
            element.classList.remove("hidden");
        });
        monthlyCosts.forEach(element => {
            element.classList.add("hidden");
        });
    }
    else{
        slider.classList.add("bg-from");
        slider.classList.remove("bg-blue-500");
        sliderButton.classList.remove("-translate-x-6");
        monthlyCosts.forEach(element => {
            element.classList.remove("hidden");
        });
        yearlyCosts.forEach(element => {
            element.classList.add("hidden");
        });
    }
}