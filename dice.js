

const btn = document.getElementById("roll");
const dice1 = document.getElementById("dice1");
const dice2 = document.getElementById("dice2");
const dice3 = document.getElementById("dice3");
const min = 1;
const max = 6;
let randomNum1;
let randomNum2;
let randomNum3;

btn.onclick = function(){
   randomNum1 = Math.floor(Math.random() * (max)) + min;
   randomNum2 = Math.floor(Math.random() * (max)) + min;
   randomNum3 = Math.floor(Math.random() * (max)) + min;
   dice1.textContent = randomNum1;
   dice2.textContent = randomNum2;
   dice3.textContent = randomNum3;
}
