// // Use switch to specify many alternative code blocks to be executed

// switch (expression) {
//     case x:
//         // code block
//     break;
//     case y:
//             // code block
//     break;
//     default:
//     // code block
//


// example
let day = "Monday";

switch (day) {
    case "Monday":
        console.log("Start of the work week!");
        break;
    case "Friday":
        console.log("Almost Weekend");
        break;
    default:
        console.log("It is a regular day")
}

day = prompt("enter a number between 1 - 7");
let nameOfDay;

switch (day) {
    case "1":
        nameOfDay = "Monday";
        break;
    case "2":
        nameOfDay = "Tuesday";
        break;
    case "3":
        nameOfDay = "Wednesday";
        break;
    case "4":
        nameOfDay = "Thursday";
        break;
    case "5":
        nameOfDay = "Friday";
        break;
    case "6":
        nameOfDay = "Saturday";
        break;
    case "7":
        nameOfDay = "Sunday";
        break;
    default:
        nameOfDay = "Invalid Day";
}

console.log(nameOfDay);

// Tenary Operator

let studentScore = prompt("enter student score from 0 - 100");
let result = studentScore > 50 ? "Pass" : "Fail";
console.log(result);

