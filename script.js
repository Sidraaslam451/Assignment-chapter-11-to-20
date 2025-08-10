// CHAPTER NO 9 TO 11

// question 1
var userInput = prompt("Enter Your city name:");
if (userInput.toLowerCase() === "karachi") {
  alert("Welcome to the city of lights");
}

// question 2
var gender = prompt("Enter your gender");
if (gender.toLowerCase() === "male") {
  alert("Good Morning Sir");
} else if (gender.toLowerCase() === "female") {
  alert("Good Morning Ma'am");
} else {
  alert("Invalid input");
}

// question 3
var color = prompt("Enter traffic signal color (red, yellow, green):");
if (color.toLowerCase() === "red") {
  alert("Must Stop");
} else if (color.toLowerCase() === "yellow") {
  alert("Ready to move");
} else if (color.toLowerCase() === "green") {
  alert("Move now");
}

// question 4
var fuel = prompt("Enter remaining fuel in litres:");
if (fuel < "0.25 litres") {
  alert("Please refill the fuel in your car");
}

// question 5
var a = 4;
if (++a === 5) {
  alert("given condition for variable a is true");
}
var b = 82;
if (b++ === 83) {
  alert("given condition for variable b is true");
}
var c = 12;
if (c++ === 13) {
  alert("condition 1 is true");
}
if (c === 13) {
  alert("condition 2 is true");
}
if (++c < 14) {
  alert("condition 3 is true");
}
if (c === 14) {
  alert("condition 4 is true");
}
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost) {
  alert("The cost equals");
}
if (true) {
  alert("True");
}
if (false) {
  alert("False");
}
if ("car" < "cat") {
  alert("car is smaller than cat");
}

// question 6
var totalMarks = 300;
var obtainedMarks = Number(prompt("Enter your obtained marks:"));
var percentage = (obtainedMarks / totalMarks) * 100;
var grade,
  remarks = "";

if (percentage >= 80) {
  grade = "A-one";
  remarks = "Excellent";
} else if (percentage >= 70) {
  grade = "A";
  remarks = "Good";
} else if (percentage >= 60) {
  grade = "B";
  remarks = "You need to improve";
} else {
  grade = "Fail";
  remarks = "Sorry";
}
document.write("<h1>Marks Sheet</h1>");
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Obtained Marks: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
document.write("Grade: " + grade + "<br>");
document.write("Remarks: " + remarks + "<br>");

// question 7
var secretNumber = 7;
var userGuess = Number(prompt("Guess the secret number (between 1 and 10):"));
if (userGuess === secretNumber) {
  alert("Bingo! Correct answer");
} else if (userGuess === secretNumber + 1) {
  alert("Close enough to the correct answer");
} else {
  alert("Sorry, Wrong guess");
}

// question 8
var number = Number(prompt("Enter a number to check if it is divsible by 3:"));
if (number % 3 === 0) {
  alert("The number is divisible by 3");
} else {
  alert("The number is not divisible by 3");
}

// question 9
var num = Number(prompt("Enter a number to check wheather it is even or odd:"));
if (num % 2 === 0) {
  alert("The number is even");
} else {
  alert("The number is odd");
}

// question 10
var temperature = Number(prompt("Enter a value of temperature:"));
if (temperature >= 40) {
  alert("It is to hot outside !");
} else if (temperature > 30) {
  alert("The wheather today is normal");
} else if (temperature > 20) {
  alert("Today's wheather is cool");
} else if (temperature > 10) {
  alert("OMG! Today's wheather is so cool");
} else {
  alert("Invalid");
}

// question 11

var firstNumber = Number(prompt("Enter first number:"));
var secondNumber = Number(prompt("Enter second number:"));
var operator = prompt("Enter operator (+, -, *, /, %):");
var result;
if (operator === "+") {
  result = firstNumber + secondNumber;
} else if (operator === "-") {
  result = firstNumber - secondNumber;
} else if (operator === "*") {
  result = firstNumber * secondNumber;
} else if (operator === "/") {
  result = firstNumber / secondNumber;
} else if (operator === "%") {
  result = firstNumber % secondNumber;
} else {
  alert("Invalid operator");
}
document.write("<h1>Calculator</h1>");
document.write("first number: " + firstNumber + "<br>");
document.write("second number: " + secondNumber + "<br>");
document.write("operator: " + operator + "<br>");
document.write("result: " + result + "<br>");

// CHAPTER NO 12 TO 13

// question 1
var character = prompt("Enter a character:");
if (character.length === 1) {
  if (character >= "A" && character <= "Z") {
    alert("You entered an uppercase letter");
  } else if (character >= "a" && character <= "z") {
    alert("You entered a lowercase letter");
  } else if (character >= "0" && character <= "9") {
    alert("You entered a digit");
  } else {
    alert("You enetered a special character");
  }
}

// question 2
var num1 = Number(prompt("Enter first integer:"));
var num2 = Number(prompt("Enter second integer:"));
if (num1 > num2) {
  alert(num1 + " is greater than " + num2);
} else if (num1 < num2) {
  alert(num2 + " is greater than " + num1);
} else {
  alert("Both numbers are equal");
}

// question 3

var number = Number(prompt("Enter a number:"));
if (number > 0) {
  alert("The number is positive");
} else if (number < 0) {
  alert("The number is negative");
} else {
  alert("The number is zero");
}

// question 4
var char = prompt("Enter a character:");
if (char.length === 1) {
  if (
    char.toLowerCase() === "a" ||
    char.toLowerCase() === "e" ||
    char.toLowerCase() === "i" ||
    char.toLowerCase() === "o" ||
    char.toLowerCase() === "u"
  ) {
    alert("The character is a vowel");
  } else {
    alert("The character is a consonant");
  }
}

// question 5
var password = "Sidra123";
var userInput = prompt("Enter your password");

if (!userInput) {
  alert("Please enter your password");
} else if (userInput === password) {
  alert("Correct password");
} else {
  alert("Incorrect password");
}

// question 6
var greeting;
var hour = 13;
if (hour < 18) {
  greeting = "Good day";
} else {
  greeting = "Good evening";
}

// question 7

var time = +prompt(
  "Enter current time in 24 hours clock format (e.g., 1900 for 7:00 PM)"
);

if (time >= 0 && time < 1200) {
  alert("Good Morning");
} else if (time >= 1200 && time < 1700) {
  alert("Good Afternoon");
} else if (time >= 1700 && time < 2100) {
  alert("Good Evening");
} else if (time >= 2100 && time <= 2359) {
  alert("Good Night");
} else {
  alert("Invalid");
}

//CHAPTER NO 14 TO 16
// question 1   (Literal notations)
var studentsName = [];

studentsName.push("Sidra aslam");
studentsName.push("Iqra Bilal");

// question 2    (Object notations)
var studentsName = new Array();

studentsName.push("Sidra aslam");
studentsName.push("Iqra bilal");

// question 3
var stringsArray = [
  "vegetables",
  "fruits",
  "proteins",
  "fibers",
  "vitamins",
  "carbohydrates",
  "fats",
  "minerals \n",
];
console.log(stringsArray);

// // question 4
var numbersArray = [123, 456, 789, 987, 654, 321];
console.log(numbersArray);

// question 5
var booleanArray = [true, false, false, true, false, true];
console.log(booleanArray);

// question 6
var mixedArray = [
  "strings_array",
  "numbers_array",
  "boolean_array",
  123455,
  12345,
  54587,
  23345,
  true,
  false,
  false,
  true,
  false,
];
console.log(mixedArray);

// question 7
var edu = ["SSC", "HSC", "BSC", "BS", "BCOM", "MS", "M.Phil", "PhD"];
document.write("<h1>QUALIFICATIONS</h1>");
for (var i = 0; i < edu.length; i++) {
  document.write(i + 1 + ") " + edu[i] + "<br>");
}

// question 9
var colors = ["Red", "Yellow", "Blue", "Green", "Orange"];

function displayArray(arr) {
  document.write(arr.join(", ") + "<br>");
}
document.write("<h1>Original colors</h1>");
displayArray(colors);

var colorsStart = prompt("Enter a color to add at the beginning");
colors.unshift(colorsStart);
document.write("<h2>Updated array</h2>");
displayArray(colors);

var colorsEnd = prompt("Enter a color to add at the end");
colors.push(colorsEnd);
document.write("<h2>Updated array</h2>");
displayArray(colors);

colors.unshift("pink", "golden");
document.write("<h2>Add two colors at the beginning</h2>");
displayArray(colors);

colors.shift();
document.write("<h2>Delete first color</h2>");
displayArray(colors);

colors.pop();
document.write("<h2>Delete last color</h2>");
displayArray(colors);

var indexAdd = +prompt("At which index do you want to add colors");
var colorName = prompt("Enter the color name to add");

colors.splice(indexAdd, 0, colorName);
document.write("<h2>After addition of colors at specific index</h2>");
displayArray(colors);

var indexDel = +prompt("At which index do you want to delete colors");
var deleteCount = +prompt("Enter the delete count");

colors.splice(indexDel, deleteCount);
document.write("<h2>After deleting colors at specific index</h2>");
displayArray(colors);

// question 10
var scores = ["320", "230", "480", "120"];
document.write("<h1>Scores list</h1>");
document.write(scores.join(", ") + "<br>");

scores.sort(function (a, b) {
  return a - b;
});

document.write("<h2>Sorted list in ascending order</h2>");
document.write(scores.join(", "));

// question 11
var cities = [
  "karachi",
  "lahore",
  "islamabad",
  "quetta",
  "peshawar",
  "hyderabad",
];
document.write("<h2>Cities array</h2>");
document.write(cities.join(", " + "<br>"));

var selCities = cities.slice(1, 2);
document.write("<h2>Selected cities array</h2>");
document.write(selCities.join(", "));

// question 12
var arr = ["This", "is", "my", "cat"];
document.write("<h1>Array</h1>");
document.write(arr.join(", "));
document.write("<h1>String</h1>");
document.write(arr.join(" "));

// question 13
var newArray = [];

newArray.push("keyboard");
newArray.push("mouse");
newArray.push("printer");
newArray.push("monitor");

document.write("<h3>Devices</h3>");
document.write(newArray.join(", "));

document.write("<h3>FIFO ORDER</h3>" + "<br>");
document.write("out:" + "<br>" + newArray.shift() + "<br>");
document.write("out:" + "<br>" + newArray.shift() + "<br>");
document.write("out:" + "<br>" + newArray.shift() + "<br>");
document.write("out:" + "<br>" + newArray.shift() + "<br>");

// question 14
newArray.push("keyboard");
newArray.push("mouse");
newArray.push("printer");
newArray.push("monitor");

document.write("<h3>Devices</h3>");
document.write(newArray.join(", "));

document.write("<h3>FIFO ORDER</h3>" + "<br>");
document.write("out:" + "<br>" + newArray.pop() + "<br>");
document.write("out:" + "<br>" + newArray.pop() + "<br>");
document.write("out:" + "<br>" + newArray.pop() + "<br>");
document.write("out:" + "<br>" + newArray.pop() + "<br>");

// question 15
var PhoneManufacturers = [
  "Apple",
  "Samsung",
  "Motorola",
  "Nokia",
  "Sony",
  "Haier",
];
document.write("<h2>Select a Phone Manufacturers:</h2>");
document.write("<select>");

for (var i = 0; i < PhoneManufacturers.length; i++) {
  document.write("<option>" + PhoneManufacturers[i] + "</option>");
}
document.write("</select>");

// CHAPTER 17 TO 20
// question 1
var multiArray = [[], [], [], []];
console.log(multiArray);

// question 2
var matrix = [
  [0, 1, 2, 3],
  [1, 0, 1, 2],
  [2, 1, 0, 1],
];
document.write("<h1>Matrix</h1>");
for (var i = 0; i < matrix.length; i++) {
  document.write(matrix[i].join(" ") + "<br>");
}

// question 3
document.write("<h1>Numeric Counting 1 to 10: <br>");
for (var i = 1; i <= 10; i++) {
  document.write(i + "<br>");
}

// question 4
var tableNumber = +prompt("Enter the number of multiplication");
var tablelength = +prompt("Enter the length of the table");

document.write("<h1>Multiplication table of" + " " + tableNumber + "</h1>");
for (var i = 1; i <= tablelength; i++) {
  document.write(tableNumber + "x" + i + "=" + tableNumber * i + "<br>");
}

// question 5
var fruits = ["Apple", "Banana", "Mango", "Orange", "Strawberry"];
document.write("<h1>FRUITS LIST</h1>");

for (var i = 0; i < fruits.length; i++) {
  document.write("Element at index" + i + "is" + fruits[i] + "<br>");
}

// question 6

document.write("<h3>Counting 1 to 15</h3>");

for (var i = 1; i <= 15; i++) {
  if (i < 15) {
    document.write(i + ", ");
  } else {
    document.write(i); // No comma after the last number
  }
}

// question 7
var A = ["cake", "apple pie", "cookie", "chips", "patties"];

var userInput = prompt("Welcome to ABC Bakery. What do you want to order Sir/Mam?").toLowerCase();

if (A.includes(userInput)) {
    var index = A.indexOf(userInput);
    alert(userInput + " is available at index " + index + " in our bakery.");
} else {
    alert("We are sorry. " + userInput + " is not available in our bakery.");
}

// question 8

var A = [24, 53, 78, 91, 12];
var largest = A[0];
for (var i = 1; i < A.length; i++) {
    if (A[i] > largest) {
        largest = A[i]; 
    }
}
document.write("The largest number is: " + largest);

// question 9

var A = [24, 53, 78, 91, 12];
var smallest = A[0];
for (var i = 1; i < A.length; i++) {
    if (A[i] < smallest) {
        smallest = A[i]; 
    }
}
document.write("The smallest number is: " + smallest);

// question 10

document.write("<h3>Multiples of 5 (1 to 100)</h3>");

for (var i = 1; i <= 100; i++) {
    if (i % 5 === 0) { 
        document.write(i + " ");
    }
}

