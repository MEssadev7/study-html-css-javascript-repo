// Task 1: Save Data to Local Storage

let nameInput1 = document.getElementById("nameInput1");
let saveBtn1 = document.getElementById("saveBtn1");

saveBtn1.addEventListener("click", function () {
  let name1 = nameInput1.value.trim();

  if (name1 !== "") {
    localStorage.setItem("username", name1);

    console.log("Name Saved Successfully!");

    nameInput1.value = "";
  } else {
    alert("Please enter your name!");
  }
});

// Task 2: Display Saved Data

let showName2 = document.getElementById("showName2");

let savedName2 = localStorage.getItem("username");

if (savedName2) {
  showName2.textContent = "Saved Name: " + savedName2;
} else {
  showName2.textContent = "No name is found!";
}

// Task 3: Update Saved Data

let nameInput3 = document.getElementById("nameInput3");
let saveBtn3 = document.getElementById("saveBtn3");
let showName3 = document.getElementById("showName3");

let savedName3 = localStorage.getItem("username");

if (savedName3) {
  showName3.textContent = "Saved Name: " + savedName3;
} else {
  showName3.textContent = "No name found!";
}

saveBtn3.addEventListener("click", function () {
  let newName3 = nameInput3.value.trim();

  if (newName3 !== "") {
    localStorage.setItem("username", newName3);

    showName2.textContent = "Saved Name: " + newName3;

    showName3.textContent = "Saved Name: " + newName3;

    nameInput3.value = "";
  } else {
    alert("Please enter your name!");
  }
});
// Task 4: Remove Saved Data

let removeBtn4 = document.getElementById("removeBtn4");
let showName4 = document.getElementById("showName4");

removeBtn4.addEventListener("click", function () {
  localStorage.removeItem("username");

  showName2.textContent = "";
  showName3.textContent = "";
  showName4.textContent = "";

  console.log("Name Removed Successfully!");
});

// Task 5: Dark Mode Persistence
let darkBtn5 = document.getElementById("darkBtn5");
// Check saved dark mode
let darkMode5 = localStorage.getItem("darkMode");

// Apply dark mode when page loads
if (darkMode5 === "enabled") {
  document.body.classList.add("dark-mode");
}

// Toggle Dark Mode
darkBtn5.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("darkMode", "enabled");
  } else {
    localStorage.setItem("darkMode", "disabled");
  }
});

// Task 6: Clear All Storage

let clearBtn6 = document.getElementById("clearBtn6");

clearBtn6.addEventListener("click", function () {
  localStorage.clear();
  console.log("All Data Cleared Successfully!");
});
