// ~ Create a variable that is an array of strings that are links to a meme
const memeArray = [
    "https://i.imgur.com/bSi4xLb.png",
    "https://i.imgur.com/6y0G7N0.png",
    "https://i.imgur.com/LXnRao1.png",
    "https://i.imgur.com/Qqoxh1N.png",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4HKjCUNjKPG7b39oKXxVzY-BJ1LQ8pGMK3s0fpCzAhlbjWPh4Zwql2YV9&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROPhfR-tRWaKL1Ov5iDWlHQXds-nCUUR0rWL4Juww06g&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk5ermm1DTUPxhLc0zpzVRkdBSv74D1rx4ipbloljtRFqcs2kfAYl98yi0&s=10",
    "https://pyxis.nymag.com/v1/imgs/495/ebc/d73218b22d162d00e538205370c8e9db8b-kahrahtay.rsquare.w400.jpg",
    "https://mediaproxy.tvtropes.org/width/1200/https://static.tvtropes.org/pmwiki/pub/images/spongebob_meme_64.png",
    "https://i.pinimg.com/236x/72/1a/ac/721aac32abd3ef8e9916cab8fb28c961.jpg?nii=t",
    "https://content.imageresizer.com/images/memes/nope-meme-2.jpg",
    "https://b3666184.assetcdn.net/2.0/3666184/wp-content/uploads/2025/08/funny-memes-3-9-8-6-2025.jpeg?lossy=2&strip=1&webp=1",
    "https://thumb.wikimedia.org/wikipedia/en/thumb/6/64/Math_Lady_meme.jpg/250px-Math_Lady_meme.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
    "https://i.imgflip.com/59x1hz.png?a498816",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStuOtKhd0Mb-MQa4jATMlAh3ZeRCAnAcyJ5otc6cwA6g&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTa4heyFvuyJ8wObD2sjBLcMlSma3M23Cnw_siyzP5dbg&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3uKjtHS2J2A9NZAGG2up5z9a8F-gMUbDOsyM_Ib0_Zw&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRi5AyFY8iZb3EXu5iT7s0Ib6dhxA1-TG4i_ejatnNa_A&s=10",
    "https://i.imgflip.com/4/3ejhgf.jpg"
];

// ~ Create a variable that is an array of captions for a meme
const captionsArray = [
    "I look as good as you think I do.",
    "HHhhhmmmmm just use your head.",
    "What do you mean by that?",
    "My flabber has been gasted.",
    "Clutching my pearls",
    "Oh happy ol me.",
    "I am completely done.",
    "The absolute gaul",
    "What was that?",
    "What do you mean by that?",
    "Just rrrruuuuddddeeeee.",
    "Coocoo for CoCo Puffs.",
    "I do not agree.",
    "Absolutely Not!!!",
    "How humiliating",
    "Ooooooohhhhhh nnnnoooooooo."
];

// ~ Create variables that are elements selected by their id
let randomMeme = document.getElementById("random-meme");
let randomCaption = document.getElementById("random-caption");
let generatorButton = document.getElementById("generator-button");

// ~ Create an event listener that when the user clicks the "generate meme" button it will run a function that generates a random meme and a random meme caption
generatorButton.addEventListener("click", function () {
    // & Create 2 random index numbers between 0 and the length of memeArray or captionsArray to get a random number
    // ~ Math.floor() -> round the number down to the nearest whole number
    // ~ Math.random() -> get a random decimal number from 0 to the length of an array
    // ~ Use .length instead of hardcoding the number of values in the array so that if more values are added later the code will still work
    let randomIndexMeme = Math.floor(Math.random() * memeArray.length);
    let randomIndexCaptions = Math.floor(Math.random() * captionsArray.length);

    // ~ Create a variable to store a different random meme from the randomIndexMeme variable
    let getRandomMeme = memeArray[randomIndexMeme];
    // ~ Create a variable to store a different random caption from the randomIndexCaptions variable
    let getRandomCaption = captionsArray[randomIndexCaptions];

    // ~ Change the meme -> take this random URL and use it as the picture
    randomMeme.src = getRandomMeme;
    // ~ Change the caption -> take this random caption and display them
    randomCaption.textContent = getRandomCaption;
});
