let num1 = Number(prompt("Enter first number:"));

let num2 = Number(prompt("Enter second number:")); 

document.getElementById("display").innerHTML = "Your numbers are " + num1 + " and " + num2;

document.getElementById("pow").innerHTML = "The first number raised to the power of the second is: " + Math.pow(num1, num2);

document.getElementById("round").innerHTML = "The first number rounded is: " + Math.round(num1/num2);

document.getElementById("ceil").innerHTML = "The first number rounded up is: " + Math.ceil(num1/num2);

document.getElementById("floor").innerHTML = "The first number rounded down is: " + Math.floor(num1/num2);

var str = "LeBron James";

function checkLetter() {
    var letter = prompt("Enter a letter to check if it's in the word 'LeBron James':");
    if (str.indexOf(letter) !== -1) {
        alert("The letter '" + letter + "' is the " + (str.indexOf(letter) + 1) + "th letter in the word 'LeBron James'.");
    } else {
        alert("The letter '" + letter + "' is not found in the word 'LeBron James'.");
    }
}

function upperCase() {
    var name = prompt("Enter your name:");
    document.getElementById("nameDisplay").innerHTML = "Your name in uppercase is: " + name.toUpperCase();
}