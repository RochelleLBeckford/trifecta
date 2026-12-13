<!-- & This creates a banner for the ReadMe -->
<div align="center">
    <img src="img/empress-in-royal-gold-kissed-by-the-sun-gazing-upon-her-kingdom.png" alt="Empress in Royal Gold Kissed by the Sun Gazing Upon Her Kingdom" width="90%" height="375">
</div>

<h1 align="center">🌸 The Trifecta: HTML, CSS, & JavaScript 🌸</h1>

<h2>Practice: Building living, breathing webpages by teaming structure, style, and behavior together</h2>

<h3>Understanding JS -> Teaching webpages to look good, react to clicks, and change on the spot by connecting three languages like a relay team</h3>

<hr>

<h2 align="center">💫 Overview</h2>

-   [ ] HTML gave my pages structure (the skeleton). CSS gave them style (the outfit). JavaScript gives them a brain (the personality). Alone, each on is powerful. Together, they are the Trifecta -> the three languages that make the modern web work. HTML lays out the elements, CSS paints them pretty, and JavaScript reaches in through the <b>DOM</b> to change them live. A traffic light that changes color when I click. A mood ring that picks a random color. A meme generator that swaps pictures with the press of a button. None of that happens without all three working together. This is where code stops being a static page and starts becoming an experience.

<hr>

<h2 align="center">👩🏾‍🎨 Key Design Features</h2>

-   [ ] <b>The Three Languages</b>
    -   [ ] <b>HTML</b> -> the structure: elements, tags, `id`s, and `class`es that give the page its skeleton
    -   [ ] <b>CSS</b> -> the style: colors, borders, layout, spacing that give the page its look
    -   [ ] <b>JavaScript</b> -> the behavior: the logic that lets the page react, update, and come alive
-   [ ] <b>The `<script>` Element</b>
    -   [ ] How JavaScript gets connected to an HTML file, either with a `src` attribute pointing to an external `.js` file or written right inside `<script>` tags
-   [ ] <b>The DOM (Document Object Model)</b>
    -   [ ] The browser's family tree of the page. Every HTML element becomes a node, and JavaScript can reach any of them through the special `document` object
-   [ ] <b>Selecting Elements</b>
    -   [ ] `document.getElementById("id")` -> grabs one element by its `id`
    -   [ ] `document.getElementByClassName("class")` -> grabs all elements sharing a `class`, returned as an HTML Collection
    -   [ ] `document.querySelector("selector")` -> grabs the first match of any CSS-style selector
-   [ ] <b>Updating Content</b>
    -   [ ] `.innerText` -> read or replace the visible text inside an element
    -   [ ] `.innerHTML` -> read or replace everything (including tags) inside an element
    -   [ ] `.src` -> swap the image source on an `<img>` element
-   [ ] <b>Changing Styles with `.style`</b>
    -   [ ] Reach into the CSS of an element straight from JavaScript, like `stone.style.backgroundColor = "red"`
    -   [ ] Multi-word CSS properties use camelCase in JS: `background-color` becomes `backgroundColor`
-   [ ] <b>Events</b>
    -   [ ] Actions the page listens for, like a click, hover, keystroke, or form submit
    -   [ ] `.addEventListener("click", function ( ) { ...})` -> run a function only when the user does something
    - [ ] Or the older HTML attribute way: <body onclick="changeLight()">
-   [ ] <b>Randomness with Math</b>
    -   [ ] `Math.random( )` -> a random decimal between 0 and 1
    -   [ ] `Math.floor( )` -> rounds down to a whole number, perfect for picking a random index from an array

<hr>

<h2 align="center">✍🏾 Simple practice: Real-World Thinking to understand how the three languages team up</h2>

-   [ ] HTML alone is a paper doll -> it stands there but cannot move. CSS dresses it up. JavaScript is what lets it dance.
-   [ ] A `id` is like a name tag HTML wears so JavaScript can find it in a crowded room of elements
-   [ ] Updating a page with JavaScript is like changing the color of a single bulb on a string of lights -> the rest stay the same
-   [ ] Events are the page's ear: it listens until you click, hover, or press a key, then it reacts
-   [ ] Adding a new feature to a webpage usually means three small edits: HTML, for the element, CSS for how it looks, JavaScript for what it does

<hr>

<h2 align="center">👩🏾‍💻 JavaScript Outline</h2>

-   [ ] <b>Connecting JavaScript to HTML</b>:
    -   [ ] Drop a `<script>` tag in the `<head>` or at the bottom of the `<body>` and point it at a `.js` file with `src`
    -   [ ] `defer` tells the browser to wait until the HTML is ready before running the script
    ```html
        <head>
            <link rel="stylesheet" href="style.css">
            <script src="script.js" defer></script>
        </head>
    ```

-   [ ] <b>The `document` Object & the DOM</b>:
    -   [ ] The browser builds a family tree of the page. `document` is the doorway to that whole tree
    -   [ ] Logging `document` shows everything on the page in the console
    ```javascript
        console.log(document);
    ```

-   [ ] <b>Selecting Elements by `id`</b>:
    -   [ ] `getElementById` finds the one element whose `id` matches the string you pass in
    ```javascript
        let selectStone = document.getElementById("stone");
    ```

-   [ ] <b>Selecting Elements with `.querySelector()`</b>:
    -   [ ] Pass in any CSS selector string (tag, class, or id) and get the first match back
    -   [ ] Chain it off `getElementById` to narrow the search, like grabbing the first `<p>` inside a specific `<div>`
    ```javascript
        // ~ First <p> inside the element with id "posted"
        let firstParagraph = document.getElementById("posted").querySelector("p");
    ```

-   [ ] <b>Changing Content with `.innerText` & `.src`</b>:
    -   [ ] Swap the text on the page or the source of an image with a simple assignment
    ```javascript
        let drakePicTwo = document.getElementById("drake-pic-2");
        let heading = document.getElementById("heading-2");

        drakePicTwo.src = "https:..i.imgur.con/RGbh6zY.png";
        heading.innerText = "Learn By Doing";
    ```

-   [ ] <b>Changing CSS with `.style`</b>:
    -   [ ] Reach into any CSS property via camelCase (i.e. `backgroundColor`, `fontSize`)
    -   [ ] Pair it with a condition to make the page react visually
    ```javascript
        let selectStone = document.getElementById("stone");
        let randomNumber = Math.floor(Math.random() * 9) + 1;

        if (randomNumber == 1) {
            selectStone.style.backgroundColor = "red";
        } else if (randomNumber == 2) {
            selectStone.style.backgroundColor = ""orange;
        } else if (randomNumber == 3) {
            selectStone.style.backgroundColor = "yellow";
        }
        // ~ ... continues for each color
    ```

-   [ ] <b>Listening for Events with `.addEventListener( )`</b>:
    -   [ ] Attach a function to an element that only runs when the user does something specific (like clicking)
    ```javascript
        let quoteText = document.getElementById("quote-text");
        let quoteButton = document.getElementById("quote-button");

        quoteButton.addEventListener("click", function ( ) {
            let randomIndex = Math.floor(Math.random() * 7);
            let randomQuote = quoteList[randomIndex];

            quoteText.textContent = randomQuote;
        });
    ```

-   [ ] <b>Pulling Random Data from an Array</b>:
    -   [ ] Use `Math.random( )` + `Math.floor( )` together to grab a random index
    -   [ ] Use `.length` instead of hardcoding a number, so adding more items later just works
    ```javascript
        let randomIndexMeme = Math.floor(Math.random( ) * memeArray.length);
        let getRandomMeme = memeArray[randomIndexMeme];

        randomMeme.src = getRandomMeme;
        randomCaption.textContent = getRandomCaption;
    ```

-   [ ] <b>The Classic Traffic Light (full Trifecta in action)</b>:
    -   [ ] HTML lays out three empty circles, CSS makes them look like a real traffic light, JavaScript cycles the colors on every click
    ```javascript
        let lightIndex = 0;

        function changeLight() {
            const redLight = document.getElementById("red");
            const yellowLight = document.getElementById("yellow");
            const greenLight = document.getElementById("green");

            if (lightIndex == 0) {
                redLight.style.backgroundColor = #ff0000;
                yellowLight.style.backgroundColor = "";
                greenLight.style.backgroundColor = "";
            } else if (lightIndex == 1) {
                redLight.style.backgroundColor = "";
                yellowLight.style.backgroundColor = "";
                greenLight.style.backgroundColor = "00ff00";
            }

            // ~ 0 -> 1 -> 2 -> 0 -> 1 -> ...
            lightIndex = (lightIndex + 1) % 3;
        }
    ```

<hr>

<h2 align="center">✨ Encompassed Technologies</h2>

-   [ ] <b>HTML (HyperText Markup Language)</b>:
    -   [ ] The structural language that gives the page its bones: headers, sections, buttons, images, links, and the `id`s / `class`es that JavaScript uses to find them.
-   [ ] <b>CSS (Cascading Style Sheets)</b>:
    -   [ ] The styling language that paints the page: colors, borders, spacing, fonts, flexbox layouts, and the transitions that make changes feel smooth.
-   [ ] <b>JavaScript</b>:
    -   [ ] The programming language that gives the page its behavior: logic, conditionals, randomness, events, and the DOM manipulation that turns a static page into something interactive.
-   [ ] <b>The DOM (Document Object Model)</b>:
    -   [ ] The browser's live map of the page, the bridge between HTML and JavaScript. Every element on the screen is a noble in this tree, ready to be selected, updated, or styled.
-   [ ] <b>Browser Developer Tool</b>:
    -   [ ] The little laboratory inside Chrome, Safari, or Firefox where I can inspect elements, watch the console, and test small snippets without touching the actual page.
-   [ ] <b>Vs Code</b>:
    -   [ ] My coding sanctuary -> a lightweight but powerful editor with an integrated terminal, syntax highlighting, and extensions that make writing HTML, CSS, and JavaScript feel effortless.
-   [ ] <b>Terminal / Command Line</b>:
    -   [ ] The dedicated space to run files, log output, and experiment with small JavaScript programs outside the browser.

<hr>

-   [ ] Links to visit the webpages for each section:
    -   [ ] <a href="https://rlb-green-light-go.netlify.app/" target="_blank" style="color: #ffffff">🌸 Green Light Go 🌸</a>
    <br>
    -   [ ] <a href="https://rlb-the-dom.netlify.app/" target="_blank" style="color: #ffffff">🌸 The DOM 🌸</a>
    -   [ ] <a href="https://rlb-hotline-bling.netlify.app/" target="_blank" style="color: #ffffff">🌸 Hotline Bling 🌸</a>
    -   [ ] <a href="https://rlb-mood-ring.netlify.app/" target="_blank" style="color: #ffffff">🌸 Mood Ring 🌸</a>
    -   [ ] <a href="https://rlb-chill-pill.netlify.app/" target="_blank" style="color: #ffffff">🌸 Chill Pill 🌸</a>
    -   [ ] <a href="https://rlb-cap-that.netlify.app/" target="_blank" style="color: #ffffff">🌸 Cap That 🌸</a>
