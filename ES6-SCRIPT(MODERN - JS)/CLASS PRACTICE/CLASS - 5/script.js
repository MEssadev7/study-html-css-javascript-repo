// nullish coalescing operator (??) is used to provide
//  a default value when the left-hand side is null or undefined.
//  It is different from the logical OR operator (||) which provides a default value
// for any falsy value (like 0, '', false, null, undefined).

// Example of nullish coalescing operator
let userInput = null; // null or undefined ka sath he nullish ka output same hogas
// let defaultValue = "Default Value"; // ya direct liko sakhte ha
let result = userInput ?? "defaultValue";
console.log(result); // Output: "defaultValue"

// recursive function

// base case
// Condition that stops recursion

// or

// recursive case
// function calling itself with a smaller or simpler problem

// countdown function using recursion
function countdown(n) {
  // base case
  if (n === 0) {
    console.log("Countdown finished!");
    return;
  }
  console.log(n);
  // recursive case
  countdown(n - 1);
}
countdown(5); // Output: 5, 4, 3, 2, 1, Countdown finished!

// factorial function using recursion
function factorial(n) {
  // base case
  if (n === 0) {
    return 1;
  }
  // recursive case
  return n * factorial(n - 1);
}
console.log(factorial(5)); // Output: 120

// First class functions
// In JavaScript, functions are first-class citizens, which means they can be assigned to variables, passed as arguments to other functions, and returned from functions.

// <hoisting>:-
// ----------
// Hoisting is a JavaScript mechanism where variables and function
//  declarations are moved to the top of their containing scope during
// the compilation phase. This means that you can use variables and functions
//  before they are declared in the code.

// variable key word ke sath hoist hota ha:-
// =======================================
// javascript ma first declaration ata ha , pir initialization ata ha
// initialization ke sath hoist nahi hota ha, sirf declaration hoist hota ha
// var ko hum hoist kare to clear message milta ha
// let or const ko hoist kare to error milta ha

// Execution context:-
// =================
//Execution context is the environment in which javascript code is evaluated and executed.

// Call stack      :-
// =================
// (LIFO) last in first out

// this keyword:-
// =============
// The this keyword refers to the object it belongs to.
//  It has different values depending on where it is used:

const user = {
  name: "Essa",
  greet: function () {
    console.log(`Hello, my name is ${this.name}`);
  },
};
user.greet();
// arrow function 'this' ko suppoert nahi karta ha ,noraml function 'this' ko support karta ha

// method or class ma kia farq ha:-
// ==============================
// method ko hum function ke andar define karte ha,
// or class ma hum function ko define nahi karte ha, class ma hum method ko define karte ha

// Explicit Binding:-
// ===================
// Explicit binding is a way to set the value of this explicitly when calling a function.
//  This can be done using the call(), apply(), or bind() methods.

// call() method calls a function with a given this value and arguments provided individually.
// function greet() {
//   console.log(`Hello, my name is ${this.name}`);
// }
// const user1 = { name: "essa" };
// greet.call(user1); // Output: "Hello, my name is essa"

// apply() method calls a function with a given this value and arguments provided as an array (or an array-like object).
// function greet() {
//   console.log(`Hello, my name is ${this.name}`);
// }
// const user1 = { name: "essa" };
// greet.apply(user1); // Output: "Hello, my name is essa"

// bind() method creates a new function that, when called, has its this keyword set to the provided value.
function greet() {
  console.log(`Hello, my name is ${this.name}`);
}
const user1 = { name: "essa" };
const greetBound = greet.bind(user1);
greetBound();
