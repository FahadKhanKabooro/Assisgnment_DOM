// Form Select
const form = document.getElementById("registerForm");

// Submit Handler Function
function submitHandler(event) {
  event.preventDefault();

  // Input Values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // Error & Success
  const error = document.getElementById("error");
  const success = document.getElementById("success");

  // Clear Messages
  error.innerHTML = "";
  success.innerHTML = "";

  // Empty Validation
  if (name === "" || email === "" || password === "") {
    error.innerHTML = "All fields are required!";
    return;
  }

  // Password Validation
  if (password.length < 8) {
    error.innerHTML = "Password must be at least 8 characters!";
    return;
  }

  // User Object
  const userObj = {
    userName: name,
    userEmail: email,
    userPassword: password,
  };

  console.log(userObj);

  success.innerHTML = "Registration Successful!";

  // Reset Form
  form.reset();
}

// Event Listener
form.addEventListener("submit", submitHandler);
