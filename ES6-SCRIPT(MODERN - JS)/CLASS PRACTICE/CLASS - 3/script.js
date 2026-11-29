// callback function
function greet(name, callback) {
  console.log(`Hello, ${name}!`);
  callback();
}
function sayWelcome() {
  console.log("Welcome to the world of JavaScript!");
}
greet("Essa", sayWelcome);
