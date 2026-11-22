// destruction:-
// ============

// array destruction
let color = ["red", "green", "blue"];
let [first, second, third] = color;
console.log(first); // "red"
console.log(second); // "green"
console.log(third); // "blue"

// object destruction
const userDetails = {
  name: "Muhmad essa",
  age: 18,
  id: 123,
  gender: "male",
};

const { name, age, id, gender } = userDetails;
console.log(name); // "Muhmad essa"
console.log(age); // 18
console.log(id); // 123
console.log(gender); // "male"

// Nested destruction
const user = {
  name: "Muhmad essa",
  age: 18,
  address: {
    street: "123 Main St",
    city: "Peshawar",
    state: "Pakistan",
    zip: "12345",
  },
};
const {
  name: userName,
  age: userAge,
  address: { street, city, state, zip },
} = user;

console.log(userName); // "Muhmad essa"
console.log(userAge); // 18
console.log(street); // "123 Main St"
console.log(city); // "Peshawar"
console.log(state); // "Pakistan"
console.log(zip); // "12345"

// spread syntax/operator (...)
const origional = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const pa = [...origional];
pa.splice(1, 1);
console.log(pa);
console.log(origional);

//(...)three dot are called spread operator(mean unpacking), it is used to copy the array or object and also used to merge two arrays or objects.

const fronted = ["html", "css", "js"];
const backend = ["nodejs", "expressjs", "mongodb"];
const fullStack = [...fronted, ...backend];
console.log(fullStack);

// copy and update object
const user3 = {
  name: "mudder",
  role: "friend",
};

const updatedUser = {
  ...user3,
  role: "best friend",
};
console.log(updatedUser);

// likin ma do array ka data ik sath marg karna chatha ho
const a = {
  name: "fahad",
  age: 17,
  role: "village friend",
};
const b = {
  name1: "afridi",
  role1: "Pythin developer",
};

const bothuser = {
  ...a,
  ...b,
};
console.log(bothuser);

// Rest parameter (...),unpaking ka opposite hai, ye function ke parameter ma use hota hai, ye function ke parameter ko array ma convert kar deta hai.
function sum(...numbers) {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}
console.log(sum(1, 2, 3, 4, 5)); // 15

// esay way to use rest parameter(with loop)
function sumNumbers(...numbers) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }
  return total;
}
console.log(sumNumbers(1, 2, 3, 4, 5)); // 15

// 