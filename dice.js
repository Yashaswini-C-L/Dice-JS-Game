const diceArray = [
  {
    path: "./images/dice1.png",
    value: 1,
  },
  {
    path: "./images/dice2.png",
    value: 2,
  },
  {
    path: "./images/dice3.png",
    value: 3,
  },
  {
    path: "./images/dice4.png",
    value: 4,
  },
  {
    path: "./images/dice5.png",
    value: 5,
  },
  {
    path: "./images/dice6.png",
    value: 6,
  },
];

function randomDice(diceArray) {
  const randomindex = Math.floor(Math.random() * diceArray.length);
  return diceArray[randomindex];
}

const randomImage1 = randomDice(diceArray);
const randomImage2 = randomDice(diceArray);
document.querySelector(".img1").src = randomImage1.path;
document.querySelector(".img2").src = randomImage2.path;
if (randomImage1.value > randomImage2.value) {
  document.querySelector("h1").innerHTML = "Player 1 Wins!";
} else if (randomImage2.value > randomImage1.value) {
  document.querySelector("h1").innerHTML = "Player 2 Wins!";
} else {
  document.querySelector("h1").innerHTML = "It's a Draw!";
}
