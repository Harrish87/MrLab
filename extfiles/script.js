const counter1 = document.querySelector('.counter1');
let counterNumber1 = 0;

const updateCounter1 = setInterval(function () {
    counterNumber1++;
    counter1.textContent = counterNumber1;
    if (counterNumber1 >= 2000) {
        clearInterval(updateCounter1);
    }
},1);

const counter2 = document.querySelector('.counter2');
let counterNumber2 = 0;

const updateCounter2 = setInterval(function () {
    counterNumber2++;
    counter2.textContent = counterNumber2;
    if (counterNumber2 >= 2500) {
        clearInterval(updateCounter2);
    }
}, 1);

const counter3 = document.querySelector('.counter3');
let counterNumber3 = 0;

const updateCounter3 = setInterval(function () {
    counterNumber3++;
    counter3.textContent = counterNumber3;
    if (counterNumber3 >= 2332) {
        clearInterval(updateCounter3);
    }
}, 1);
