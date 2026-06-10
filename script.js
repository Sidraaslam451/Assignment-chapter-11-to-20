// ── Helper: output text ko ek div mein print karo ──
function out(id, text) {
  var box = document.getElementById(id);
  if (box) box.textContent = text;
}

// ── Helper: output mein line append karo ──
function appendOut(id, text) {
  var box = document.getElementById(id);
  if (box) box.textContent += text + "\n";
}

// ══════════════════════════════════════
//         CHAPTER 9 TO 11
// ══════════════════════════════════════

// Q1 — City Name Check
function runQ1() {
  var val = document.getElementById("in-q1").value.trim();
  if (!val) {
    out("out-q1", "Please enter a city name.");
    return;
  }
  if (val.toLowerCase() === "karachi") {
    out("out-q1", "Welcome to the city of lights!");
  } else {
    out("out-q1", "You entered: " + val + " (not Karachi)");
  }
}

// Q2 — Gender Greeting
function runQ2() {
  var val = document.getElementById("in-q2").value.trim().toLowerCase();
  if (!val) {
    out("out-q2", "Please enter your gender.");
    return;
  }
  if (val === "male") {
    out("out-q2", "Good Morning Sir");
  } else if (val === "female") {
    out("out-q2", "Good Morning Ma'am");
  } else {
    out("out-q2", "Invalid input. Please enter male or female.");
  }
}

// Q3 — Traffic Signal
function runQ3() {
  var val = document.getElementById("in-q3").value.trim().toLowerCase();
  if (!val) {
    out("out-q3", "Please enter a signal color.");
    return;
  }
  if (val === "red") {
    out("out-q3", "Must Stop");
  } else if (val === "yellow") {
    out("out-q3", "Ready to move");
  } else if (val === "green") {
    out("out-q3", "Move now");
  } else {
    out("out-q3", "Invalid color. Enter red, yellow or green.");
  }
}

// Q4 — Fuel Warning
function runQ4() {
  var fuel = parseFloat(document.getElementById("in-q4").value);
  if (isNaN(fuel)) {
    out("out-q4", "Please enter a valid number.");
    return;
  }
  if (fuel < 0.25) {
    out("out-q4", "Warning! Please refill the fuel in your car.");
  } else {
    out("out-q4", "Fuel is sufficient: " + fuel + " litres remaining.");
  }
}

// Q5 — Pre/Post Increment (static, no input needed)
(function runQ5() {
  var result = "";
  var a = 4;
  if (++a === 5) result += "a = 4, ++a === 5 → TRUE (pre-increment)\n";

  var b = 82;
  if (b++ === 83) {
    result += "b = 82, b++ === 83 → TRUE\n";
  } else {
    result +=
      "b = 82, b++ === 83 → FALSE (post-increment, b is still 82 at check)\n";
  }

  var c = 12;
  c++;
  if (c === 13) result += "c = 12, c++ then c === 13 → TRUE\n";
  if (++c < 14) {
    result += "++c < 14 → FALSE\n";
  } else {
    result += "++c makes c = 14, c < 14 → FALSE\n";
  }
  if (c === 14) result += "c === 14 → TRUE\n";

  var materialCost = 20000;
  var laborCost = 2000;
  var totalCost = materialCost + laborCost;
  if (totalCost === laborCost + materialCost)
    result += "totalCost === laborCost + materialCost → TRUE\n";

  if (true) result += "if(true) → TRUE\n";
  if (!false) result += "if(false) → FALSE (block skipped)\n";
  if ("car" < "cat") result += '"car" < "cat" → TRUE (string comparison)';

  out("out-q5", result);
})();

// Q6 — Marks Sheet
function runQ6() {
  var obtained = parseFloat(document.getElementById("in-q6").value);
  if (isNaN(obtained) || obtained < 0 || obtained > 300) {
    out("out-q6", "Please enter marks between 0 and 300.");
    return;
  }
  var totalMarks = 300;
  var percentage = (obtained / totalMarks) * 100;
  var grade, remarks;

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
    remarks = "Sorry, better luck next time";
  }

  out(
    "out-q6",
    "Total Marks   : " +
      totalMarks +
      "\n" +
      "Obtained Marks: " +
      obtained +
      "\n" +
      "Percentage    : " +
      percentage.toFixed(2) +
      "%\n" +
      "Grade         : " +
      grade +
      "\n" +
      "Remarks       : " +
      remarks,
  );
}

// Q7 — Secret Number Guess
function runQ7() {
  var secretNumber = 7;
  var guess = parseInt(document.getElementById("in-q7").value);
  if (isNaN(guess)) {
    out("out-q7", "Please enter a number.");
    return;
  }
  if (guess === secretNumber) {
    out("out-q7", "Bingo! Correct answer! The number was " + secretNumber);
  } else if (guess === secretNumber + 1) {
    out(
      "out-q7",
      "Close enough! You guessed " + guess + ", secret was " + secretNumber,
    );
  } else {
    out(
      "out-q7",
      "Sorry, wrong guess. You guessed " +
        guess +
        ", secret was " +
        secretNumber,
    );
  }
}

// Q8 — Divisible by 3
function runQ8() {
  var number = parseInt(document.getElementById("in-q8").value);
  if (isNaN(number)) {
    out("out-q8", "Please enter a number.");
    return;
  }
  if (number % 3 === 0) {
    out("out-q8", number + " is divisible by 3");
  } else {
    out("out-q8", number + " is NOT divisible by 3");
  }
}

// Q9 — Even or Odd
function runQ9() {
  var num = parseInt(document.getElementById("in-q9").value);
  if (isNaN(num)) {
    out("out-q9", "Please enter a number.");
    return;
  }
  if (num % 2 === 0) {
    out("out-q9", num + " is an Even number");
  } else {
    out("out-q9", num + " is an Odd number");
  }
}

// Q10 — Temperature
function runQ10() {
  var temp = parseFloat(document.getElementById("in-q10").value);
  if (isNaN(temp)) {
    out("out-q10", "Please enter a temperature value.");
    return;
  }
  var result;
  if (temp >= 40) result = temp + "°C — It is too hot outside!";
  else if (temp > 30) result = temp + "°C — The weather today is normal";
  else if (temp > 20) result = temp + "°C — Today's weather is cool";
  else if (temp > 10) result = temp + "°C — OMG! Today's weather is very cool";
  else result = temp + "°C — Invalid / Extreme cold";
  out("out-q10", result);
}

// Q11 — Calculator
function runQ11() {
  var num1 = parseFloat(document.getElementById("in-q11a").value);
  var op = document.getElementById("in-q11b").value.trim();
  var num2 = parseFloat(document.getElementById("in-q11c").value);

  if (isNaN(num1) || isNaN(num2)) {
    out("out-q11", "Please enter valid numbers.");
    return;
  }
  if (!op) {
    out("out-q11", "Please enter an operator.");
    return;
  }

  var result;
  if (op === "+") result = num1 + num2;
  else if (op === "-") result = num1 - num2;
  else if (op === "*") result = num1 * num2;
  else if (op === "/")
    result = num2 !== 0 ? num1 / num2 : "Cannot divide by zero";
  else if (op === "%") result = num1 % num2;
  else {
    out("out-q11", "Invalid operator. Use: + - * / %");
    return;
  }

  out(
    "out-q11",
    "First Number : " +
      num1 +
      "\n" +
      "Operator     : " +
      op +
      "\n" +
      "Second Number: " +
      num2 +
      "\n" +
      "Result       : " +
      result,
  );
}

// ══════════════════════════════════════
//         CHAPTER 12 TO 13
// ══════════════════════════════════════

// Q12 — Character Type
function runQ12() {
  var ch = document.getElementById("in-q12").value;
  if (!ch) {
    out("out-q12", "Please enter a character.");
    return;
  }
  if (ch >= "A" && ch <= "Z") {
    out("out-q12", '"' + ch + '" is an Uppercase letter');
  } else if (ch >= "a" && ch <= "z") {
    out("out-q12", '"' + ch + '" is a Lowercase letter');
  } else if (ch >= "0" && ch <= "9") {
    out("out-q12", '"' + ch + '" is a Digit');
  } else {
    out("out-q12", '"' + ch + '" is a Special character');
  }
}

// Q13 — Greater Number
function runQ13() {
  var n1 = parseFloat(document.getElementById("in-q13a").value);
  var n2 = parseFloat(document.getElementById("in-q13b").value);
  if (isNaN(n1) || isNaN(n2)) {
    out("out-q13", "Please enter both numbers.");
    return;
  }
  if (n1 > n2) out("out-q13", n1 + " is greater than " + n2);
  else if (n1 < n2) out("out-q13", n2 + " is greater than " + n1);
  else out("out-q13", "Both numbers are equal: " + n1);
}

// Q14 — Positive / Negative / Zero
function runQ14() {
  var num = parseFloat(document.getElementById("in-q14").value);
  if (isNaN(num)) {
    out("out-q14", "Please enter a number.");
    return;
  }
  if (num > 0) out("out-q14", num + " is a Positive number");
  else if (num < 0) out("out-q14", num + " is a Negative number");
  else out("out-q14", "The number is Zero");
}

// Q15 — Vowel or Consonant
function runQ15() {
  var ch = document.getElementById("in-q15").value.toLowerCase();
  if (!ch) {
    out("out-q15", "Please enter a character.");
    return;
  }
  if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
    out("out-q15", '"' + ch + '" is a Vowel');
  } else {
    out("out-q15", '"' + ch + '" is a Consonant');
  }
}

// Q16 — Password Checker
function runQ16() {
  var password = "Sidra123";
  var input = document.getElementById("in-q16").value;
  if (!input) {
    out("out-q16", "Please enter your password.");
  } else if (input === password) {
    out("out-q16", "Correct password! Access granted.");
  } else {
    out("out-q16", "Incorrect password. Try again.");
  }
}

// Q17 — Time-based Greeting
function runQ17() {
  var time = parseInt(document.getElementById("in-q17").value);
  if (isNaN(time)) {
    out("out-q17", "Please enter a valid time.");
    return;
  }
  if (time >= 0 && time < 1200) {
    out("out-q17", "Good Morning! Time: " + time);
  } else if (time >= 1200 && time < 1700) {
    out("out-q17", "Good Afternoon! Time: " + time);
  } else if (time >= 1700 && time < 2100) {
    out("out-q17", "Good Evening! Time: " + time);
  } else if (time >= 2100 && time <= 2359) {
    out("out-q17", "Good Night! Time: " + time);
  } else {
    out("out-q17", "Invalid time. Enter between 0 and 2359.");
  }
}

// ══════════════════════════════════════
//         CHAPTER 14 TO 16
// ══════════════════════════════════════

// Q18 — Strings Array
(function runQ18() {
  var arr = [
    "vegetables",
    "fruits",
    "proteins",
    "fibers",
    "vitamins",
    "carbohydrates",
    "fats",
    "minerals",
  ];
  out("out-q18", arr.join(", "));
})();

// Q19 — Numbers Array
(function runQ19() {
  var arr = [123, 456, 789, 987, 654, 321];
  out("out-q19", arr.join(", "));
})();

// Q20 — Boolean Array
(function runQ20() {
  var arr = [true, false, false, true, false, true];
  out("out-q20", arr.join(", "));
})();

// Q21 — Qualifications List
(function runQ21() {
  var edu = ["SSC", "HSC", "BSC", "BS", "BCOM", "MS", "M.Phil", "PhD"];
  var result = "";
  for (var i = 0; i < edu.length; i++) {
    result += i + 1 + ")  " + edu[i] + "\n";
  }
  out("out-q21", result.trim());
})();

// Q22 — Colors Array Operations
(function runQ22() {
  var colors = ["Red", "Yellow", "Blue", "Green", "Orange"];
  var result = "Original:          " + colors.join(", ") + "\n";

  colors.unshift("Purple");
  result += "After unshift():   " + colors.join(", ") + "\n";

  colors.push("White");
  result += "After push():      " + colors.join(", ") + "\n";

  colors.unshift("Pink", "Golden");
  result += "After unshift x2:  " + colors.join(", ") + "\n";

  colors.shift();
  result += "After shift():     " + colors.join(", ") + "\n";

  colors.pop();
  result += "After pop():       " + colors.join(", ") + "\n";

  colors.splice(2, 0, "Cyan");
  result += "splice(2,0,Cyan):  " + colors.join(", ") + "\n";

  colors.splice(1, 2);
  result += "splice(1,2):       " + colors.join(", ");

  out("out-q22", result);
})();

// Q23 — Sort Scores
(function runQ23() {
  var scores = ["320", "230", "480", "120"];
  var result = "Original: " + scores.join(", ") + "\n";
  scores.sort(function (a, b) {
    return a - b;
  });
  result += "Sorted  : " + scores.join(", ");
  out("out-q23", result);
})();

// Q24 — Cities Slice
(function runQ24() {
  var cities = [
    "karachi",
    "lahore",
    "islamabad",
    "quetta",
    "peshawar",
    "hyderabad",
  ];
  var result = "All cities   : " + cities.join(", ") + "\n";
  var sel = cities.slice(1, 2);
  result += "slice(1, 2)  : " + sel.join(", ");
  out("out-q24", result);
})();

// Q25 — Array to String
(function runQ25() {
  var arr = ["This", "is", "my", "cat"];
  var result = "Array        : " + arr.join(", ") + "\n";
  result += 'join(", ")  : ' + arr.join(", ") + "\n";
  result += 'join(" ")   : ' + arr.join(" ");
  out("out-q25", result);
})();

// Q26 — FIFO & LIFO
(function runQ26() {
  var devices = ["keyboard", "mouse", "printer", "monitor"];
  var result = "Original: " + devices.join(", ") + "\n\n";

  result += "── FIFO (shift — removes from front) ──\n";
  var fifo = devices.slice();
  result += "Out: " + fifo.shift() + "\n";
  result += "Out: " + fifo.shift() + "\n";
  result += "Out: " + fifo.shift() + "\n";
  result += "Out: " + fifo.shift() + "\n\n";

  result += "── LIFO (pop — removes from back) ──\n";
  var lifo = ["keyboard", "mouse", "printer", "monitor"];
  result += "Out: " + lifo.pop() + "\n";
  result += "Out: " + lifo.pop() + "\n";
  result += "Out: " + lifo.pop() + "\n";
  result += "Out: " + lifo.pop();

  out("out-q26", result);
})();

// Q27 — Phone Manufacturers Dropdown
(function runQ27() {
  var makes = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
  var box = document.getElementById("out-q27");
  if (!box) return;

  var label = document.createElement("p");
  label.textContent = "Select a Phone Manufacturer:";
  label.style.marginBottom = "10px";
  label.style.fontSize = "0.88rem";
  label.style.color = "var(--muted)";

  var select = document.createElement("select");
  select.style.background = "var(--surface2)";
  select.style.border = "1px solid var(--border)";
  select.style.borderRadius = "8px";
  select.style.padding = "8px 14px";
  select.style.color = "var(--text)";
  select.style.fontFamily = "var(--font-code)";
  select.style.fontSize = "0.88rem";
  select.style.cursor = "pointer";
  select.style.width = "100%";

  for (var i = 0; i < makes.length; i++) {
    var opt = document.createElement("option");
    opt.textContent = makes[i];
    select.appendChild(opt);
  }

  box.appendChild(label);
  box.appendChild(select);
})();

// ══════════════════════════════════════
//         CHAPTER 17 TO 20
// ══════════════════════════════════════

// Q28 — Matrix
(function runQ28() {
  var matrix = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1],
  ];
  var result = "";
  for (var i = 0; i < matrix.length; i++) {
    result += matrix[i].join("  ") + "\n";
  }
  out("out-q28", result.trim());
})();

// Q29 — Count 1 to 10
(function runQ29() {
  var result = "";
  for (var i = 1; i <= 10; i++) {
    result += i + (i < 10 ? ", " : "");
  }
  out("out-q29", result);
})();

// Q30 — Multiplication Table
function runQ30() {
  var num = parseInt(document.getElementById("in-q30a").value);
  var length = parseInt(document.getElementById("in-q30b").value);
  if (isNaN(num) || isNaN(length)) {
    out("out-q30", "Please enter both values.");
    return;
  }
  var result = "";
  for (var i = 1; i <= length; i++) {
    result += num + " x " + i + " = " + num * i + "\n";
  }
  out("out-q30", result.trim());
}

// Q31 — Fruits List
(function runQ31() {
  var fruits = ["Apple", "Banana", "Mango", "Orange", "Strawberry"];
  var result = "";
  for (var i = 0; i < fruits.length; i++) {
    result += "Index " + i + "  →  " + fruits[i] + "\n";
  }
  out("out-q31", result.trim());
})();

// Q32 — Count 1 to 15 comma separated
(function runQ32() {
  var result = "";
  for (var i = 1; i <= 15; i++) {
    result += i < 15 ? i + ", " : i;
  }
  out("out-q32", result);
})();

// Q33 — Bakery Order
function runQ33() {
  var menu = ["cake", "apple pie", "cookie", "chips", "patties"];
  var item = document.getElementById("in-q33").value.trim().toLowerCase();
  if (!item) {
    out("out-q33", "Please enter an item name.");
    return;
  }
  if (menu.includes(item)) {
    var index = menu.indexOf(item);
    out(
      "out-q33",
      '"' + item + '" is available at index ' + index + " in our bakery!",
    );
  } else {
    out(
      "out-q33",
      'Sorry, "' +
        item +
        '" is not available.\nAvailable items: ' +
        menu.join(", "),
    );
  }
}

// Q34 — Largest Number
(function runQ34() {
  var A = [24, 53, 78, 91, 12];
  var largest = A[0];
  for (var i = 1; i < A.length; i++) {
    if (A[i] > largest) largest = A[i];
  }
  out("out-q34", "Array  : [" + A.join(", ") + "]\nLargest: " + largest);
})();

// Q35 — Smallest Number
(function runQ35() {
  var A = [24, 53, 78, 91, 12];
  var smallest = A[0];
  for (var i = 1; i < A.length; i++) {
    if (A[i] < smallest) smallest = A[i];
  }
  out("out-q35", "Array   : [" + A.join(", ") + "]\nSmallest: " + smallest);
})();

// Q36 — Multiples of 5
(function runQ36() {
  var result = "";
  for (var i = 1; i <= 100; i++) {
    if (i % 5 === 0) result += i + "  ";
  }
  out("out-q36", result.trim());
})();
