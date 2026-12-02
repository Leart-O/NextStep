// =========================================================
// contact.js - validation for the form on contact.html
// The form is NOT sent anywhere. If every field is valid we
// show a success message and clear the form.
// =========================================================

const form = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

// Show an error under one field
function showError(fieldId, message) {
  const input = document.querySelector("#" + fieldId);
  const errorText = document.querySelector("#" + fieldId + "-error");

  input.closest(".form-field").classList.add("has-error");
  input.setAttribute("aria-invalid", "true");
  errorText.textContent = message;
}

// Remove the error from one field
function clearError(fieldId) {
  const input = document.querySelector("#" + fieldId);
  const errorText = document.querySelector("#" + fieldId + "-error");

  input.closest(".form-field").classList.remove("has-error");
  input.removeAttribute("aria-invalid");
  errorText.textContent = "";
}

// Simple e-mail check: something@something.something
function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

// Check every field. Returns the id of the first wrong field,
// or an empty string if everything is correct.
function validateForm() {
  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const topic = document.querySelector("#topic").value;
  const message = document.querySelector("#message").value.trim();

  let firstInvalid = "";

  // Name: required, at least 2 letters
  if (name === "") {
    showError("name", "Please enter your name.");
    firstInvalid = firstInvalid || "name";
  } else if (name.length < 2) {
    showError("name", "Your name must be at least 2 characters long.");
    firstInvalid = firstInvalid || "name";
  } else {
    clearError("name");
  }

  // E-mail: required and must look like an e-mail address
  if (email === "") {
    showError("email", "Please enter your e-mail address.");
    firstInvalid = firstInvalid || "email";
  } else if (!isValidEmail(email)) {
    showError("email", "Please enter a valid e-mail address, for example name@example.com.");
    firstInvalid = firstInvalid || "email";
  } else {
    clearError("email");
  }

  // Topic: the user must choose an option
  if (topic === "") {
    showError("topic", "Please choose a topic.");
    firstInvalid = firstInvalid || "topic";
  } else {
    clearError("topic");
  }

  // Message: required, at least 20 characters
  if (message.length < 20) {
    showError("message", "Your message must be at least 20 characters long (now " + message.length + ").");
    firstInvalid = firstInvalid || "message";
  } else {
    clearError("message");
  }

  return firstInvalid;
}

// When the user presses "Send message"
form.addEventListener("submit", function (event) {
  // Stop the browser from reloading the page
  event.preventDefault();

  const firstInvalid = validateForm();

  if (firstInvalid !== "") {
    // Something is wrong: show a summary and move focus to the first problem
    formMessage.className = "form-message form-message-error";
    formMessage.textContent = "Please fix the errors marked below and try again.";
    formMessage.hidden = false;
    document.querySelector("#" + firstInvalid).focus();
  } else {
    // Everything is correct: show success and empty the form
    const name = document.querySelector("#name").value.trim();
    formMessage.className = "form-message form-message-success";
    formMessage.textContent = "Thank you, " + name + "! Your message is ready. (This is a class project, so nothing was actually sent.)";
    formMessage.hidden = false;
    form.reset();
  }
});

// Remove a field's error as soon as the user fixes it
form.addEventListener("input", function (event) {
  const field = event.target.closest(".form-field");
  if (field && field.classList.contains("has-error")) {
    // If every field is now correct, hide the red summary message too
    if (validateForm() === "") {
      formMessage.hidden = true;
    }
  }
});
