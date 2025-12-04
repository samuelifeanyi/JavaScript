let h1Elem = document.getElementById("h1text");
let h2Elem = document.getElementById("h2text");


// grabbing and storing the HTML elements in a variable
h1Elem.innerHTML = "My Blog Title";
h1Elem.style.color = "blue";
h1Elem.style.textAlign = "center";

h2Elem.innerHTML = "The Kidnapping Pandemic!";
h2Elem.style.textAlign = "center";

// grab input elements

let inputFN = document.getElementById("firstName");
let inputLN = document.getElementById("lastName");
let spanElem = document.getElementById("showFN");

spanElem.style.color = "blue";
spanElem.style.fontWeight = 900;

function displayFullName() {
    let fullName = inputFN.value + " " + inputLN.value;
    spanElem.innerHTML = fullName;
}

// grab number elements

let number1 = document.getElementById("num1");
let number2 = document.getElementById("num2");
let spanNum = document.getElementById("numResult");

function displayResult() {
    let Result = Number(number1.value) + Number(number2.value);
    spanNum.innerHTML = Result
}

