# iyf-s10-week-04-Bella1234-ai
Interactive Calculator (basic math operations) Student Grade Tracker (arrays, objects, data manipulation) All exercises from Lessons 7 &amp; 8
---

# Week {04}: {JavaScript Fundamentals}

## Author
- **Name:** Isabellah Simiyu
- **GitHub:** [@Bella1234](https://github.com/bella1234.ai)
- **Date:** 03/23, 2026

## Project Description
- nteractive Calculator (basic math operations)
- Student Grade Tracker (arrays, objects, data manipulation)
- All exercises from Lessons 7 & 8.

## Technologies Used
### 1. Frontend (Client-Side Technologies)
_These run in the browser and control what users see._
- HTML → structure of the webpage
- Cascading Style Sheets → styling and layout
- React → builds interactive user interfaces
- Angular → full frontend framework
- Vue.js → lightweight UI framework
---
### 2. Backend (Server-Side JavaScript)
_JavaScript can also run on servers.

- Node.js → runs JS outside the browser
- Express.js → builds APIs and servers
---
### 3. Databases (Used with JavaScript Apps)
- MongoDB → NoSQL database (very common with JS)
- MySQL → relational database
---
### 4. Package Managers (Dependency Tools)
- npm → installs libraries
- Yarn → alternative to npm
---
### 5. Version Control
- Git → tracks code changes
- GitHub → stores and shares code
---
### 6. Build Tools & Bundlers
- Webpack → bundles JS files
- Vite → fast modern build tool
---
### 7. APIs & Data Handling
- REST API → communication between apps
- JSON → data format used in JS
---
### 8. Testing Tools
- Jest → test JavaScript code
- Mocha → another testing tool
---
### 10. Full Stack Combinations
_A popular stack:_
- MERN Stack
- MongoDB
- Express
- React
- Node.js
---

## Features
### 1. Variables & Data Types
Used to store and manage data.

let name = "Claris";   // string
let age = 22;          // number
let isStudent = true;  // boolean

**- 👉 JS supports:**
- String
- Number
- Boolean
- Array
- Object
- Null / Undefined
---
### 2. Functions
Reusable blocks of code.
function greet() {
   console.log("Hello!");
}
greet();

Modern (arrow function):

const greet = () => console.log("Hello");
---
### 3. DOM Manipulation
---
Used to control web pages dynamically.

document.getElementById("title").textContent = "Welcome";

👉 This lets you:

- Change text
- Add elements
- Update styles
---
### 4. Events Handling
Respond to user actions.

button.addEventListener("click", () => {
  alert("Button clicked!");
});

👉 Common events:

- click
- submit
- hover
- keypress
---
### 5. Conditional Statements

Make decisions in code.

if (age > 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}

### 6. Loops

Repeat actions.

for (let i = 0; i < 5; i++) {
  console.log(i);
}
7. Arrays & Objects

Store collections of data.

let colors = ["red", "blue"];

let person = {
  name: "Claris",
  age: 22
};
---
### 8. Array Methods (Very Important)

Used for real-world data processing.

let numbers = [1,2,3];

numbers.map(n => n * 2);
numbers.filter(n => n > 1);
---
### 9. Asynchronous Programming

Handles tasks like fetching data.

fetch("https://api.example.com/data")
  .then(res => res.json())
  .then(data => console.log(data));

Modern version:

async function getData() {
  let res = await fetch("url");
  let data = await res.json();
}
#### 10. ES6 Features (Modern JavaScript)
let & const
Arrow functions
Template literals
let name = "Claris";
console.log(`Hello ${name}`);
### 11. Error Handling
try {
  riskyCode();
} catch (error) {
  console.log(error);
}
---
### 12. Modules

Split code into files.

export function add(a, b) {
  return a + b;
}

---
## How to Run
1. Clone this repository
2. Open `index.html` in your browser
   OR
   Run `npm install` then `npm start`
---
## Lessons Learned
_What did you learn while building this project?_

### 1. Understanding the Basics is Critical

_Before advanced topics, you must be solid in:_

- Variables (let, const)
- Data types
- Functions
- Conditions and loops


### 2. JavaScript is Case-Sensitive
- let name = "Claris";
- let Name = "John";

_These are different variables._

### 3. let, const, and var Matter
- let → can change
- const → cannot be reassigned
- var → outdated (avoid)

👉 _Using the wrong one can cause bugs._

### 4. Debugging is a Daily Skill

- You will often rely on:
- console.log("Check value:", data);

👉 _Debugging helps you understand what your code is doing._

### 5. Errors Are Normal

_Common errors:_

- Syntax errors
- Undefined variables
- Wrong logic

👉 _Learning to read error messages is very important_.

### 6. DOM Manipulation is Powerful

_JavaScript can control web pages:_

- Change text
- Show/hide elements
- Update styles

👉 _This is what makes websites interactive_.

### 7. Events Drive Interaction

User actions trigger JavaScript:

- Click
- Submit
- Hover

👉 _Most web apps depend on events._

### 8. Arrays and Objects Are Everywhere

_Real-world data is stored like this:_

let user = {
  name: "Claris",
  age: 22
};

👉 _Mastering them is essential._

### 9. Modern JavaScript (ES6+) is Important

_You will frequently use_:

- Arrow functions
- Template strings
- Destructuring

👉 _Modern syntax makes code cleaner and shorter_.

### 10. Asynchronous Code is Key

_JavaScript doesn’t run everything in order_.

fetch("api")
  .then(res => res.json())

👉 _Understanding async/await is a major milestone._

### 11. Practice Builds Confidence
- Build small projects
- Make mistakes
- Fix them

👉 _That’s how real learning happens._
### 12. Clean Code Matters
- Use meaningful variable names
- Keep code simple
- Organize your files

👉 _Makes your code easier to read and maintain_.

## Challenges Faced
_What problems did you encounter and how did you solve them?_

### 1. Understanding Asynchronous Behavior

_JavaScript doesn’t always run line by line._
setTimeout(() => {
  console.log("Hello");
}, 2000);

console.log("World");

👉 Output:

World
Hello
---
**Challenge:
Understanding async/await, promises, and timing of execution.**

### 2. Debugging Errors
- Syntax errors
- Logic errors
- Undefined variables

👉 _Errors can be confusing at first._

Example:

console.log(userName); // not defined

### 3. Scope and Variable Issues

_Knowing where variables can be accessed is tricky._
function test() {
  let x = 10;
}
console.log(x); // Error

👉 x is not accessible outside the function.

### 4. DOM Manipulation Complexity

Selecting and updating elements can get messy.

document.getElementById("title").innerHTML = "New Text";

**Challenge:
Managing many elements and updates in larger projects**.

### 5. Event Handling Problems

Handling multiple events can lead to:

- Duplicate actions
- Unexpected behavior
  
### 6. Working with APIs

Fetching data from servers:

fetch("api-url")
  .then(res => res.json())

Challenges:

- Slow responses
- Errors from server
- Data format issues
### 7. Browser Compatibility

Different browsers may behave differently.

👉 _Code might work in Google Chrome but fail in others._

### 8. Understanding this Keyword

_this behaves differently depending on context._

👉 This confuses many developers.

### 9. Managing Large Codebases

As projects grow:

Code becomes harder to organize
Bugs increase

👉 Requires better structure and planning.

### 10. Learning Curve of Modern JavaScript

New features like:

Arrow functions
Destructuring
Modules

👉 Can feel overwhelming at first.

### 11. Handling User Input Safely
Invalid input
Empty fields
Security risks

👉 Needs validation and checks.

### 12. Performance Issues
Too many DOM updates
Heavy scripts

👉 Can slow down the website.
---

## Screenshots (optional)
![Screenshot description](path/to/screenshot.png)

## Live Demo (if deployed)
[View Live Demo](https://github.com/Bella1234-ai/iyf-s10-week-04-Bella1234-ai.git)

