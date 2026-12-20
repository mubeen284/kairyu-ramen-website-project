
// 1. Show Login
function showLogin() {
  document.getElementById("loginForm").style.display = "block";
  document.getElementById("signupForm").style.display = "none";

  document.getElementById("loginTab").classList.add("active");
  document.getElementById("signupTab").classList.remove("active");

  document.getElementById("message").innerText = "";
}

// 2. Show Signup
function showSignup() {
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("signupForm").style.display = "block";

  document.getElementById("loginTab").classList.remove("active");
  document.getElementById("signupTab").classList.add("active");

  document.getElementById("message").innerText = "";
}

// 3. Show or Hide Password
function togglePass(id, btn) {
  let pass = document.getElementById(id);

  if (pass.type == "password") {
    pass.type = "text";
    btn.innerText = "HIDE";
  } else {
    pass.type = "password";
    btn.innerText = "SHOW";
  }
}

// 4. Login Form
document.getElementById("loginForm").onsubmit = function(e) {
  e.preventDefault();

  let email = document.getElementById("loginEmail").value;
  let name = email.split("@")[0];

  localStorage.setItem("userName", name);

  alert("Login Successful!");

  window.location.href = "index.html";
};

// 5. Signup Form
document.getElementById("signupForm").onsubmit = function(e) {
  e.preventDefault();

  let name = document.getElementById("signupName").value;
  let pass = document.getElementById("signupPassword").value;
  let confirm = document.getElementById("signupConfirm").value;

  if (pass == confirm) {

    localStorage.setItem("userName", name);

    alert("Account Created!");

    window.location.href = "index.html";

  } else {
    document.getElementById("message").innerText = "Passwords do not match!";
    document.getElementById("message").className = "error";
  }
};
