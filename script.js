
let counter = 0;
let countText = document.getElementById("count");

function increase() {
  counter = counter + 1;
  countText.innerText = counter;
}

function decrease() {
  counter = counter - 1;
  countText.innerText = counter;
}

function reset() {
  counter = 0;
  countText.innerText = counter;
}
