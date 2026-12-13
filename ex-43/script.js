// ~ Create a variable that is an array of quotes
const quoteList = [
    "Some doors only open from the inside. Breath is a way of accessing that door.",
    "What has to be taught first, is the breath.",
    "Remember the blue sky. It may at times be obscured by clouds, but it is always there.",
    "In the midst of movement and chaos, keep stillness inside of you.",
    "We can't control the sea, but we can learn how to surf the waves.",
    "Feelings come and go like clouds in a windy sky. Conscious breathing is my anchor.",
    "To understand the immeasurable, the mind must be extraordinarily quiet, still."
];

// ~ Create a variable that is an array of colors
const colors = [
    "#e81416",
    "#ffa500",
    "#faeb36",
    "#79c314",
    "#487de7",
    "#4b369d",
    "#70369d"
];

// ~ Create variables that are elements selected by their id
let wrapperSection = document.getElementById("wrapper");
let quoteText = document.getElementById("quote-text");
let quoteButton = document.getElementById("quote-button");

// ~ Create an event listener to run a function on an element so that when the user clicks the button a quote will generate
quoteButton.addEventListener("click", function () {
    // ~ Create radomIndex to get a random number
    // ~ Math.floor() -> round the number down to the nearest whole number
    // ~ Math.random() -> will choose a random decimal number from 0 to 8
    let randomIndex = Math.floor(Math.random() * 7);
    // ~ Use .length instead of hardcoding the # of quotes so that if more quotes are added later the code will still work
    // let randomIndex = Math.floor(Math.random() * quoteList.length);

    // ~ Use randomIndex to get a quote from the quoteList array and save to a randomQuote variable
    let randomQuote = quoteList[randomIndex];

    // ~ Change the text of the quoteText to the value of the randomQuote variable
    // quoteText.innerText = randomQuote;
    // ~ Use textContent over innerText as it is safer, faster when inserting text from a variable or API, grabs the raw text
    quoteText.textContent = randomQuote;

    // ~ Change the background color of the wrapper section using randomIndex again
    wrapperSection.style.backgroundColor = colors[randomIndex];
});

