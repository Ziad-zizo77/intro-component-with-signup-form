//! declaration Regex
let emailRe = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;

//! declaration Elements
const form = document.querySelector("#form");
const inputs = document.querySelectorAll(".field input");
const errorMessages = document.querySelectorAll(".error-msg");
const icons = document.querySelectorAll(".error-img");

//! declaration inputs
const email = inputs[2];

//! Helper: show error for specific field
function showError(i) {
  inputs[i].style.border = "3px solid hsl(0, 100%, 74%)";
  errorMessages[i].style.display = "block";
  icons[i].style.display = "block";

  if (inputs[i] === email && email.value && !emailRe.test(email.value)) {
    email.placeholder = "email@example.com";
    email.classList.add("email-error");
  }
}

//! Helper: clear error for specific field
function clearError(i) {
  inputs[i].style.border = "1px solid hsl(246, 25%, 77%)";
  errorMessages[i].style.display = "none";
  icons[i].style.display = "none";
  if (inputs[i] === email) {
    email.classList.remove("email-error");
  }
}

//! Listen on typing => clear error immediately
inputs.forEach((input, i) => {
  input.addEventListener("input", () => {
    if (input === email) {
      if (emailRe.test(email.value)) {
        clearError(i);
      }
    } else if (input.value) {
      clearError(i);
    }
  });
});

//! Submit form
form.addEventListener("submit", (e) => {
  e.preventDefault();

  let hasError = false;

  inputs.forEach((input, i) => {
    if (!input.value) {
      showError(i);
      hasError = true;
    } else if (input === email && !emailRe.test(email.value)) {
      showError(i);
      hasError = true;
    } else {
      clearError(i);
    }
  });

  if (!hasError) {
    Swal.fire({
      icon: "success",
      title: "Data Submitted!",
      text: "Your information has been sent successfully.",
      confirmButtonText: "Great!",
      confirmButtonColor: "#4CAF50",
      timer: 3000,
      timerProgressBar: true,
    });
  } else {
    Swal.fire({
      icon: "error",
      title: "Submission Failed!",
      text: "Please fill in all required fields correctly.",
      confirmButtonText: "Try Again",
      confirmButtonColor: "#e74c3c",
    });
  }
});