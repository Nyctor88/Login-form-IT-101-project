const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const loginBtn = document.querySelector("button");

// tig enable sa button kung valid and email ug password
function validateForm() {
  const emailValid = emailInput.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  const passwordValid = passwordInput.value.trim() !== "";

  if (emailValid && passwordValid) {
    loginBtn.disabled = false; // enable kung valid na ang email ug pass
  } else {
    loginBtn.disabled = true; // disabled gihapon kung dili pa
  }
}

emailInput.addEventListener("input", validateForm);
passwordInput.addEventListener("input", validateForm);
