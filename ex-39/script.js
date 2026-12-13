// & This functionality will control the color of the traffic light. Each time somewhere on the page is clicked the color of the traffic light will change from red -> yellow -> green -> back to red. A simple counter is used to keep track of it.
// ~ Declare a variable to keep track of which light it is currently & start with 0 because red will be the first one when the page loads
// ~ 0 -> red is on, 1 -> yellow is on, 2 -> green is on
let lightIndex = 0;

//~ Anytime the user clicks anywhere on the page this function will run and change the traffic light color
function changeLight() {
    //~ Declare the variables that will store each traffic light color HTML element
    const redLight = document.getElementById("red");
    const yellowLight = document.getElementById("yellow");
    const greenLight = document.getElementById("green");

    //~ This will check whether the lightIndex is 0, 1, or 2 and change the traffic light color to that respective index as well as changing the other traffic light colors to be clear
    //~ Literally if lightIndex is 0 it will be red and turn yellow and green off(clear)
    if (lightIndex === 0) {
        redLight.style.backgroundColor = "#ff0000";
        yellowLight.style.backgroundColor = "";
        greenLight.style.backgroundColor = "";
    } else if (lightIndex === 1) {
        redLight.style.backgroundColor = "";
        yellowLight.style.backgroundColor = "#ffff00";
        greenLight.style.backgroundColor = "";
    } else {
        redLight.style.backgroundColor = "";
        yellowLight.style.backgroundColor = "";
        greenLight.style.backgroundColor = "#00ff00";
    }

    // ~ This will update to the next value in the cycle: 0 -> 1 -> 2 -> 0 ...
    // ~ Moving a pointer to the next light, but when reach the end (green) the next step wraps back to the beginning (red)
    lightIndex = (lightIndex + 1) % 3;
}
