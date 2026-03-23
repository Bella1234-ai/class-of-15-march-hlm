// variable declarations
  let Name= 'Your Name';
  let Age=25;
  const birthYear=1999;

  //typeof operator
  console.log(typeof ame);     // string
  console.log(typeof age);      // number
  console.log(typeof true);     //boolean

  // let vs const
  let Score = 100;
  score - 150 //works|

const PI = 3.14159;
// PI = 3;  // Error! const cannot be reassigned
console.log("PI:", PI); // Output: 3.14159

// variable declarations about bella
let name ='Bellah';
let age = 35;
let isStudent = true;
let favoritecolors = ["blue", "green","white"];
let todayDate = new Date("17.03.2026");

// calculation
let ageInDays = age * 365; // approximate age in days
let ageInMonths = age * 12; // age in months
let ageInHours = ageInDays * 24; // age in hours
let yearTurning100 = 2026 + (100 - age); // year when Bella will turn 100

// Output the results
console.log("Name:", name);
console.log("Age in days:", ageInDays);
console.log("Age in months:", ageInMonths);
console.log("Age in hours:", ageInHours);
console.log("Year when turning 100:", yearTurning100);

// console log with descriptive messages

console.log("My name is:", name); // this is my string variable
console.log("my age is:", age);  // this is my number variable
console.log("Am i a student?", isStudent); // this is my boolean variable
console.log("myfavouritecolor are:", favoritecolors); // this is my array variable
console.log("Today's date is:", todayDate); // this is my date variable


//basic match
let a  = 5;
let b = 3;

console.log(a + b); // addition
console.log(a - b); // subtraction
console.log(a * b); // multiplication
console.log(a / b); // division
console.log(a % b); // modulus (remainder)
console.log(a ** b); // exponentiation 

// Increment/Decrement
let count = 0;
count++;  // Count is now 1
count--;  // Count is now 0


// string operations
let firstname = "John";
let lastname = "Doe";
// concatenation
let fullname = firstname + " " + lastname;
// template literals (prefferred)
let greetings = `Hello, ${fullname}.`;
let message = `Your name has ${firstName.length} characters.`;

// string methods
console.log(fullname.toUpperCase()); // "JOHN DOE"
console.log(fullname.toLowerCase()); // "john doe"
console.log(fullname.charAt(0)); // "J"
console.log(fullname.includes("John")); // true


// Comparison and logical operators
console.log(5 > 3); // true
console.log(5 < 3); // false
console.log(5 === 5); // true (strict equality)
console.log(5 == "5"); // true (loose equality)
console.log(5 !== 3); // true (not equal)


// Logical
console.log(true && true);   // AND
console.log(true || false);  // OR
console.log(!true);          // NOT


// Functions declaration
function greet(name) {
  return `Hello, ${name}!`;
};

// Function expression
const addnum = function(a, b) {
  return a + b;
};

// Arrow function
const multiplynum = (a, b) => a * b;

// Arrow function with body
const dividenum = (a, b) => {
  if (b === 0) {
    return "Cannot divide by zero";
  }
  return a / b;
};

//Build These Functions

// 1, calculateArea(width, height)
function calculateArea(width,height) {
  return width * height;
}

// 2,  convert celsius To Fahrenheit(celsius) 
function celsiusToFahrenheit(celsius) {
  return (celsius * 9/5) + 32;
}

// 3, Check if number is even
function isEven(number) {
  return number % 2 === 0;
}

//4, Get initial fromfull name
function getInitials(fullName) {
    let names = fullName.split(" ");
    let initials = "";
    for (let name of names) { 
        initials += name.charAt(0).toUpperCase();
    }
    return initials;
}

//reverse a string
function reverseString(str) {
    return str.split("").reverse().join("");
}

// Default Parameters
function greet(name = "Guest", greeting = "Hello") {
    return `${greeting}, ${name}!`;
}

console.log(greet()); // "Hello, Guest!"
console.log(greet("Alice")); // "Hello, Alice!"
console.log(greet("Bob", "Hi")); // "Hi, Bob!"

// build a function calculateTip(bill, tipPercentage=15)
function calculateTip(bill, tipPercentage = 15) {
    return (bill * tipPercentage) / 100;
}


console.log(calculateTip(100));      // 15 (default 15%)
console.log(calculateTip(200, 10));  // 20
console.log(calculateTip(50, 20));   // 10

function calculateTipWithTotal(bill, tipPercent = 15) {
  let tip = bill * (tipPercent / 100);
  let total = bill + tip;

  return { tip, total };
}

// Control Flow


//If/Else Statement

function getGrade(score) {
    if (score >= 90) {
        return "A";
    } else if (score >= 80) {
        return "B";
    } else if (score >= 70) {
        return "C";
    } else if (score >= 60) {
        return "D";
    } else {
        return "F";
    } 
}

// switch statement
function getDayName(dayNumber) {
    switch (dayNumber) {
        case 0:
            return "Sunday";
        case 1:
            return "Monday";
        case 2:
            return "Tuesday";
        case 3:
            return "Wednesday";
        case 4:
            return "Thursday";
        case 5:
            return "Friday";
        case 6:
            return "Saturday";
        default:
            return "Invalid day number";
    } 
}

// while loop
letcount = 0;
while (count < 5) {
    console.log(count);
    count++;
}

// For...of (arrays)
const colors = ["red", "green", "blue"];
for (const color of colors) {
    console.log(color);
}


// print numbers 1-100)
for (let i = 1; i <= 100; i++) {
    console.log(i);
}

// Print only even numbers 1-50
for (let i = 2; i <= 50; i += 2) {
    console.log(i);
}

// FizzBuzz (print "Fizz" for multiples of 3, "Buzz" for 5, "FizzBuzz" for both)
for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}   

//Print a triangle of stars
for (let i = 1; i <= 5; i++) {
    console.log("*".repeat(i));
}


// Mini-Project: Calculator

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return "Cannot divide by zero";
    }
    return a / b;
}

function calculator(num1, num2, operation, num2) {
    switch (operation) {
        case "add":
            return add(num1, num2);
        case "subtract":
            return subtract(num1, num2);
        case "multiply":
            return multiply(num1, num2);
        case "divide":
            return divide(num1, num2);
        default:
            return "Invalid operation";
    }

}

// test 
console.log(calculate(10, "+", 5)); // 15
console.log(calculate(10, "-", 5)); // 5
console.log(calculate(10, "*", 5)); // 50
console.log(calculate(10, "/", 5)); // 2
console.log(calculate(10, "/", 0)); //  Error message: "Cannot divide by zero"

// 1. Individual helper functions for operations
const Add = (a, b) => a + b;
const Subtract = (a, b) => a - b;
const Multiply = (a, b) => a * b;
const Modulus = (a, b) => a % b;
const Power = (a, b) => a ** b;

const Divide = (a, b) => {
    // 3. Handle division by zero
    if (b === 0) {
        return "Error: Cannot divide by zero!";
    }
    return a / b;
};

// 2. Main calculate function
function calculate(num1, operator, num2) {
    // 4. Support the required operators
    switch (operator) {
        case '+':
            return Add(num1, num2);
        case '-':
            return Subtract(num1, num2);
        case '*':
            return Multiply(num1, num2);
        case '/':
            return Divide(num1, num2);
        case '%':
            return Modulus(num1, num2);
        case '**':
            return Power(num1, num2);
        default:
            return "Error: Invalid operator!";
    }
}

// Interactive Console Loop (For Browser DevTools)
function startInteractiveCalculator() {
    console.log("--- Interactive Console Calculator Started ---");
    let keepCalculating = true;

    while (keepCalculating) {
        // Gather inputs using browser prompts
        let num1Input = prompt("Enter the first number:");
        let operator = prompt("Enter operator (+, -, *, /, %, **):");
        let num2Input = prompt("Enter the second number:");

        // Convert string inputs to floating-point numbers
        let n1 = parseFloat(num1Input);
        let n2 = parseFloat(num2Input);

        // Input validation
        if (isNaN(n1) || isNaN(n2)) {
            console.log("Invalid input! Please enter valid numbers.");
            alert("Invalid input! Please enter valid numbers.");
        } else {
            // Perform calculation and log result
            let result = calculate(n1, operator, n2);
            let outputMessage = `Result: ${n1} ${operator} ${n2} = ${result}`;
            
            console.log(outputMessage);
            alert(outputMessage); // Optional: Shows the result in a popup
        }

        // Check if the user wants to continue
        let again = prompt("Calculate again? (y/n)");
        if (again === null || again.toLowerCase() !== 'y') {
            keepCalculating = false;
            console.log("Calculator closed.");
        }
    }
}

// creating arrays
const fruits = ["apple", "banana", "cherry"];
const numbers = [1, 2, 3, 4, 5];
const mixedArray = ["hello", 42, true, null];

// accessing array elements
console.log(fruits[0]); // "apple"
console.log(numbers[2]); // 3
console.log(mixedArray[1]); // 42

// modifying arrays
fruits.push("grape"); // adds "grape" to the end
fruits.unshift("mango"); // adds "mango" to the beginning
fruits.pop(); // removes the last element ("grape")
fruits.shift(); // removes the first element ("mango")

//array methods
console.log(fruits.length); // number of elements in the array
console.log(fruits.indexOf("banana")); // index of "banana"
console.log(fruits.includes("cherry")); // true
console.log(fruits.join(", ")); // "apple, banana, cherry"
console.log(fruits.slice(1, 3)); // creates a new array with elements from index 1 to 2 


// forEach - do something for each element
numbers.forEach(num => console.log(num * 2)); // prints each number multiplied by 2

// map - transform each element 
const doubled = numbers.map(num => num * 2); // creates a new array with each number doubled

// filter - keep elements that pass a test
const evenNumbers = numbers.filter(num => num % 2 === 0); // creates a new array with only even numbers

// find - get first element that passes test
const firstEven = numbers.find(num => num % 2 === 0); // returns the first even number (2)

// reduce - combine all element
const sum = numbers.reduce((total, num) => total + num, 0); // sums all numbers in the array (15)

// includes - check if element exists
console.log(numbers.includes(3)); // true
console.log(numbers.includes(10)); // false


// Let's create a sample array to work with
console.log("Original Array:", numbers);
console.log("-----------------------------------------");

// 1. Double all numbers in an array
// The .map() method creates a new array by applying a function to every element.
const doubledNumbers = numbers.map(num => num * 2);
console.log("1. Doubled:", doubledNumbers); 

// 2. Filter out negative numbers
// The .filter() method creates a new array with only elements that pass the condition.
const positiveNumbers = numbers.filter(num => num >= 0);

console.log("2. No Negatives:", positiveNumbers); 
// Output: [4, 8, 15, 5]


// 3. Find the first number greater than 10
// The .find() method returns the value of the *first* element that passes the test.
const firstOverTen = numbers.find(num => num > 10);

console.log("3. First > 10:", firstOverTen); 
// Output: 15


// 4. Calculate the product of all numbers
// The .reduce() method runs a reducer function on each element to accumulate a single output value.
// The '1' at the end is the starting value for multiplication.
const product = numbers.reduce((accumulator, currentValue) => accumulator * currentValue, 1);

console.log("4. Product:", product); 
// Output: 14400 (which is 4 * -3 * 8 * 15 * -2 * 5)

// 5. Check if the array includes the number 5
// The .includes() method checks if an array contains a certain value.
const hasFive = numbers.includes(5);

// Object Basics

// creating an object
const person = {
    firstName: "bella",
    lastName: "simiyu",
    age: 35,
    isStudent: true,
    hobbies: ["reading", "traveling", "coding"],
    address: {
        street: "mfangano street",
        city: "Nairobi",
        country: "Kenya"
    }
};

// accessing object properties
console.log(person.firstName); // "bella"
console.log(person["lastName"]); // "simiyu"
console.log(person.address.city); // "Nairobi"

// modifying object properties
person.age = 36; // update age
person.email = "bellasimiyu44@yahoo.com"; // add email property
console.log(person);

// object methods

const Calculator = {
    Add: function(a, b) {
        return a + b;
    },
    // shorthand method syntax
    Subtract(a, b) {
        return a - b;
    },
    // arrow function
    Multiply: (a, b) => a * b,
    Divide(a, b) {
        if (b === 0) {
            return "Error: Division by zero is not allowed.";
        }
        return a / b;
    }
};

console.log(calculator.add(5, 3)); // 8
console.log(calculator.subtract(5, 3)); // 2
console.log(calculator.multiply(5, 3)); // 15
console.log(calculator.divide(5, 0)); // Error message

// object iteration
const score = {
    math: 95,
    english: 88,
    science: 92
};

// Get keys
console.log(Object.keys(score)); // ["math", "english", "science"]

// Get values
console.log(Object.values(score)); // [95, 88, 92]

// Get entries
console.log(Object.entries(score)); // [["math", 95], ["english", 88], ["science", 92]]

// Loop through 
for (const [subject, score] of Object.entries(score)) {
    console.log(`${subject}: ${score}`);
}

//working with real data
const students = [
    { name: "Alice", age: 22, grade: 85, major: "CS" },
    { name: "Bob", age: 20, grade: 72, major: "Math" },
    { name: "Charlie", age: 23, grade: 90, major: "CS" },
    { name: "Diana", age: 21, grade: 88, major: "Physics" },
    { name: "Eve", age: 22, grade: 95, major: "CS" }
];

// Your task - use array method:
// 1. Get all CS students
const names = students.map(/* your code here */);
console.log("Names:", names); // Output: ["Alice", "Bob", "Charlie", "Diana", "Eve"]  


// 2. Get students with grade > 80
const highAchievers = students.filter(/* your code here */);
console.log("High Achievers:", highAchievers); // Output: [{ name: "Alice", ...}, { name: "Charlie", ...}, { name: "Diana", ...}, { name: "Eve", ...}]

// 3. Find the student named "Charlie"
const charlie = students.find(/* your code here */);
console.log("Charlie:", charlie); // Output: { name: "Charlie", age: 23, grade: 90, major: "CS" }


// 4. Calculate average grade
const avgGrade = students.reduce(/* your code here */);
console.log("Average Grade:", avgGrade); // Output: 86

// 5. Get CS majors only
const csMajors = students.filter(/* your code here */).map(/* your code here */);
console.log("CS Majors:", csMajors); // Output: ["Alice", "Charlie", "Eve"]

// 6. Sort by grade (highest to lowest)
const sortedByGrade = students.sort(/* your code here */);
console.log("Sorted by Grade:", sortedByGrade); // Output: [{ name: "Eve", ...}, { name: "Alice", ...}, { name: "Charlie", ...}, { name: "Diana", ...}, { name: "Bob", ...}]

// 7. check if any student has grade > 90
const hasTopGrade = students.some(/* your code here */);
console.log("Has Top Grade:", hasTopGrade); // Output: true

// 8. check if all students are passing (grade >= 60)
const allPassing = students.every(/* your code here */);
console.log("All Passing:", allPassing); // Output: true


// Build a student grade management system.
const gradeTracker = {
    students: [],
    // add anew student
    addStudent(name, grade) {
       // grades is an object: { math: 85, english: 90 }
    },
    // Get a student by name
    getStudent(name) {
        // Return the student object or null
    },

    // Calculate a student's average
    getStudentAverage(name) {
        // Return the average of all their grades
    },

    // Get class average for a subject
    getSubjectAverage(name) {
        // Return the average grade for that subject across all students
    },
    // Get top performer 
    getTopPerformer() {
        // Return the student with the highest average grade
    },
    // Get students needing help (average < 70)
    getStudentsNeedingHelp() {
        // Return an array of students 

    },
    //Get letter grade
    getLetterGrade(score) {
        // A:90+, B:80-89, C:70-79, D:60-69, F:<60
    },
    // Generate a report card for a student
    generateReportCard(name) {
        // Return formated string with all grades and average

    },
};

// test your implementation
gradeTracker.addStudent("Alice", { math: 95, english: 88, science: 92 });
gradeTracker.addStudent("Bob", { math: 72, english: 85, science: 78 });
gradeTracker.addStudent("Charlie", { math: 60, english: 65, science: 58 });

console.log(gradeTracker.getStudentAverage("Alice")); // Output: 91.67
console.log(gradeTracker.getSubjectAverage("math")); // Output: 75.67
console.log(gradeTracker.getTopPerformer()); // Output: "Alice"
console.log(gradeTracker.getStrugglingStudents()); // Output: ["Charlie"]
console.log(gradeTracker.getLetterGrade(85)); // Output: "B"
console.log(gradeTracker.generateReportCard("Alice"));              
// Output: "Alice - Math: 95, English: 88, Science: 92, Average: 91.67, Letter Grade: B"
