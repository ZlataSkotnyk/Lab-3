//If-else Condition
function checkNumber() {
    let num = document.getElementById("numberInput").value;

    num = Number(num);

    let message = "";

    if (num > 0) {
        message = "The number is positive.";
    } else if (num < 0) {
        message = "The number is negative.";
    } else {
        message = "The number is zero.";
    }

    document.getElementById("result").textContent = message;
}

//Switch Statement
function checkDay() {
    let dayNum = Number(document.getElementById("dayInput").value);

    let dayName = "";

    switch (dayNum) {
        case 1:
            dayName = "It's Monday!";
            break;
        case 2:
            dayName = "It's Tuesday!";
            break;
        case 3:
            dayName = "It's Wednesday!";
            break;
        case 4:
            dayName = "It's Thursday!";
            break;
        case 5:
            dayName = "It's Friday!";
            break;
        case 6:
            dayName = "It's Saturday!";
            break;
        case 7:
            dayName = "It's Sunday!";
            break;
    }
    document.getElementById("result").textContent = dayName;
}

//Loops (For, While, Do...While)
//Loops (For)
let forLoop = "Using for loop: ";
for (let i = 1; i <= 5; i++) {
    forLoop += i + " ";
}
document.getElementById("forResult").textContent = forLoop;

//Loops (While)
let whileLoop = "Using while loop: ";
let i = 1;
while (i <= 5) {
    whileLoop += i + " ";
    i++;
}
document.getElementById("whileResult").textContent = whileLoop;

//Loops (Do...While)
let doWhileLoop = "Using do while loop: ";
let j = 1;
do {
    doWhileLoop += j + " ";
    j++;
} while (j <= 5);
document.getElementById("doWhileResult").textContent = doWhileLoop;

//Control Flow with break and continue
//Control Flow with break 
let textBreak = "Using break: ";
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        break;
    }
    textBreak += i + " ";
}
document.getElementById("breakResult").textContent = textBreak;

//Control Flow with continue
let textContinue = "Using continue: ";
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        continue;
    }
    textContinue += i + " ";
}
document.getElementById("continueResult").textContent = textContinue;

//Scope and Context
let globalVar = "I'm global!";

function scopeExample() {
    let localVar = "I'm local!";

    // Access both inside the function
    console.log("Inside function:");
    console.log(globalVar); //  Accessible
    console.log(localVar);  //  Accessible
}

scopeExample();

console.log("Outside function:");
console.log(globalVar); // Accessible (it's global)
console.log(localVar);  // Uncaught ReferenceError: localVar is not defined

