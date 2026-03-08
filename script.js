const input = document.getElementById("nameInput");
const saveBtn = document.getElementById("saveBtn");
const removeBtn = document.getElementById("removeBtn");
const clearBtn = document.getElementById("clearBtn");
const darkBtn = document.getElementById("darkBtn");
const display = document.getElementById("displayName");

// Page Load

window.addEventListener("DOMContentLoaded", () => {
  const savedName = JSON.parse(localStorage.getItem("userName"));

  if (savedName) {
    display.textContent = "Saved Name: " + savedName;
  }

  const darkMode = localStorage.getItem("darkMode");

  if (darkMode === "enabled") {
    document.body.classList.add("dark-mode");
  }
});

// Save Name

saveBtn.addEventListener("click", () => {
  const nameValue = input.value;

  localStorage.setItem("userName", JSON.stringify(nameValue));

  display.textContent = "Saved Name: " + nameValue;

  input.value = "";
});

// Remove Name

removeBtn.addEventListener("click", () => {
  localStorage.removeItem("userName");

  display.textContent = "";
});

// Dark Mode Toggle

darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("darkMode", "enabled");
  } else {
    localStorage.setItem("darkMode", "disabled");
  }
});

// Clear All Storage

clearBtn.addEventListener("click", () => {
  localStorage.clear();

  display.textContent = "";

  document.body.classList.remove("dark-mode");
});
