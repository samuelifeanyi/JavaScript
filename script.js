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

let x ="volvo" + 16 + 4;
console.log(x);

const person = {
    firstname: "John",
    lastname: "Doe",
    age: 40,
    eyecolor: "blue",
    residence: "Port Harcourt",
  };
  console.log(person);

  const cars = ["Saab", "Volvo", "BMW"];
  console.log(cars);

  let newR = 7 % 2;
  console.log(newR);

  console.log(newR++);

  console.log(++newR);

  let gh = "5";

  gh === 5;  // "s" === 5

  console.log(gh === 5);

  gh != 5; // "5" ! = 5

console.log(gh != 5);

let text1 = "BE";
let text2 = "BA";
let resultA = text1 < text2; // "A" < "B"

console.log(resultA);

SVGAnimatedLengthList


let gender = prompt("select your gender")

if (gender == "male"){
    alert("You are a male human, go to Hall 1");
}
else if (gender == "female") {
    alert("You are a female human, go to Hall 2");
}
else {alert("You are not a human, please go home!");
}


// A Scoring Application
let score = prompt("enter student score between 0 - 100");

// validating the user's input
if (!isNaN(parseFloat(score)) && isFinite(score)) {
    console.log(`score: ${score} is number`);
    
    if (score >= 90) {
    alert("Grade: A+");
}
else if (score >= 80) {
    alert("Grade: A");
}
else if (score >= 70) {
    alert("Grade: B");
}
else if (score >= 50) {
    alert("Grade: C");
}
else if (score >= 45) {
    alert("Grade: D");
}
else {
    alert("Grade: F");
}
}
else {
    const alphabeticalRegex = /^[a-zA-Z]+$/;
    if (alphabeticalRegex.test(score)) {
        alert("The score is an alphabetical string, please enter a number");
    }
    else {
        alert("The score is neither a number or an alphabet")
    }
}
