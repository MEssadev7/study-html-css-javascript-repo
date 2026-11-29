// task : 1
let input = document.getElementById("itemInput");
let button = document.getElementById("addBtn");
let list = document.getElementById("itemList");

button.addEventListener("click", function () {
  let value = input.value.trim();

  if (value !== "") {
    // Create new li element
    let li = document.createElement("li");

    // Add input text
    li.textContent = value + " ";

    // Create remove button
    let removeBtn = document.createElement("button");

    removeBtn.textContent = "Remove";

    // Append remove button inside li
    li.appendChild(removeBtn);

    // Append li inside ul
    list.appendChild(li);

    // Clear input
    input.value = "";
  } else {
    alert("Please enter an item!");
  }
});

// Event delegation
list.addEventListener("click", function (event) {
  // Check if remove button is clicked
  if (event.target.tagName === "BUTTON") {
    event.target.parentElement.remove();
  } else {
    // Toggle completed class
    event.target.classList.toggle("completed");
  }
});
// task : 2

let productInput = document.getElementById("productName");
let saveButton = document.getElementById("saveProduct");
let shoppingItems = document.getElementById("shoppingList");

saveButton.addEventListener("click", function () {
  let productValue = productInput.value.trim();

  // Prevent empty items
  if (productValue === "") {
    alert("Item cannot be empty");
    return;
  }

  // Create new element
  let newProduct = document.createElement("li");

  newProduct.textContent = productValue + " ";

  // Create remove button
  let deleteButton = document.createElement("button");

  deleteButton.textContent = "Delete";

  newProduct.appendChild(deleteButton);

  shoppingItems.appendChild(newProduct);

  productInput.value = "";
});

// Handle click events
shoppingItems.addEventListener("click", function (event) {
  if (event.target.tagName === "BUTTON") {
    event.target.parentElement.remove();
  } else if (event.target.tagName === "LI") {
    event.target.classList.toggle("completed");
  }
});
// task : 3

let subject = document.getElementById("subjectField");
let addSubject = document.getElementById("insertSubject");
let subjectBox = document.getElementById("subjectContainer");

// Add new subject
addSubject.addEventListener("click", function () {
  let subjectName = subject.value.trim();

  if (subjectName === "") {
    alert("Subject cannot be empty");
    return;
  }

  let newSubject = document.createElement("li");

  newSubject.textContent = subjectName;

  subjectBox.appendChild(newSubject);

  subject.value = "";
});

// Event Delegation
subjectBox.addEventListener("click", function (event) {
  if (event.target.tagName === "LI") {
    event.target.remove();
  }
});
// ttask : 4

let taskField = document.getElementById("taskInput");
let addButton = document.getElementById("addTask");
let taskArea = document.getElementById("taskList");

// Add new task
addButton.addEventListener("click", function () {
  let taskText = taskField.value.trim();

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  let taskElement = document.createElement("li");

  taskElement.textContent = taskText;

  taskArea.appendChild(taskElement);

  taskField.value = "";
});

// Mark task as completed
taskArea.addEventListener("dblclick", function (event) {
  if (event.target.tagName === "LI") {
    event.target.classList.toggle("completed");
  }
});
// task : 5

let bookField = document.getElementById("bookInput");
let addBookBtn = document.getElementById("addBook");
let clearBtn = document.getElementById("clearBooks");
let bookContainer = document.getElementById("bookList");

// Add Book
addBookBtn.addEventListener("click", function () {
  let bookName = bookField.value.trim();

  if (bookName === "") {
    alert("Please enter book name");
    return;
  }

  let newBook = document.createElement("li");

  newBook.textContent = bookName;

  bookContainer.appendChild(newBook);

  bookField.value = "";
});

// Clear All Books
clearBtn.addEventListener("click", function () {
  bookContainer.innerHTML = "";
});
// task: 6

let movieField = document.getElementById("movieInput");
let addBtn = document.getElementById("addMovie");
let clearBtn1 = document.getElementById("clearMovies");
let movieContainer = document.getElementById("movieList");
let counter = document.getElementById("totalMovies");

// Update counter function
function updateCounter() {
  counter.textContent = "Total Items: " + movieContainer.children.length;
}

// Add Movie
addBtn.addEventListener("click", function () {
  let movieName = movieField.value.trim();

  if (movieName === "") {
    alert("Movie name cannot be empty");
    return;
  }

  let newMovie = document.createElement("li");

  newMovie.textContent = movieName;

  movieContainer.appendChild(newMovie);

  movieField.value = "";

  updateCounter();
});

// Remove individual movie using event delegation
movieContainer.addEventListener("click", function (event) {
  if (event.target.tagName === "LI") {
    event.target.remove();

    updateCounter();
  }
});

// Clear All Movies
clearBtn1.addEventListener("click", function () {
  movieContainer.innerHTML = "";

  updateCounter();
});
