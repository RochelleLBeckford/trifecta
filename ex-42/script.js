// & Get a specific element by an id
let selectStone = document.getElementById("stone");
// ~ Returns a random number between 1 & 9
// ~ Math.floor() -> will round the number down to the nearest whole number
    // ~ Math.random() -> will choose a random decimal number from 0 to 8, then add 1 to give 1 to 9
let randomNumber = Math.floor(Math.random() * 9) + 1;

// & Create conditional statement that changes the background color according to the value of the random number
if (randomNumber == 1) {
    selectStone.style.backgroundColor = "red";
} else if (randomNumber == 2) {
    selectStone.style.backgroundColor = "orange";
} else if (randomNumber == 3) {
    selectStone.style.backgroundColor = "yellow";
} else if (randomNumber == 4) {
    selectStone.style.backgroundColor = "green";
} else if (randomNumber == 5) {
    selectStone.style.backgroundColor = "blue";
} else if (randomNumber == 6) {
    selectStone.style.backgroundColor = "#4169e1";
} else if (randomNumber == 7) {
    selectStone.style.backgroundColor = "#00008b";
} else if (randomNumber == 8) {
    selectStone.style.backgroundColor = "purple";
} else if (randomNumber == 9) {
    selectStone.style.backgroundColor = "black";
}
