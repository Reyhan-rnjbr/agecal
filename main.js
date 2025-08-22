const dateElement= document.getElementById('date');
const btnElement = document.getElementById("btn");
const resultElement = document.getElementById('result');

function calc(){
    resultElement.innerHTML = new Date().getFullYear() - dateElement.ariaValueMax();
}

resultElement.addEventListener("click", calc)