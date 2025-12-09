// loops is used to execute a block of codes a number of times.


//for loop
// for (let index = 0; index < array.length; index++) {
//     const element = array[index];  
// }

// start / initial / begin expression - is executed one time before the execution of the code block.

// condition expression - defines the condition required to execute the code block again.

// increment / decrement expression - is executed every time the code block has been executed

for (let a = 0; a < 3; a++) {
    console.log(a);
}

let a;
for (a = 0; a < 3; a++) {
    console.log(a);
}

let fruits = ["apple", "mango", "cashew", "cherry", "pawpaw"];

for (let i = 0; i < fruits.length; i++) {
    console.log("Fruits:", fruits[i]);
}

for (let x = 100; x > 0; x--) {
    console.log(x);
}

// while loop
// while (condition) {
    
// }

let n = 0;
while (n < 5) {
    console.log(n);
    n++;
}



// do while loop
// do {
    
// } while (condition);

let i = 0;
do {
    console.log(i);
    i++;
}
while (i < 10);

// for-in
// for (const key in object) {
//     if (!Object.hasOwn(object, key)) continue;
    
//     const element = object[key];
    
    
// }

// for-of
// for (const element of object) {
    
// }