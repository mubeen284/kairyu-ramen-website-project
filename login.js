// 1. Switch to Login Form
    function showLogin() {
      document.getElementById("loginForm").style.display = "block";
      document.getElementById("signupForm").style.display = "none";
      document.getElementById("loginTab").className = "tab-btn active";
      document.getElementById("signupTab").className = "tab-btn";
      document.getElementById("message").style.display = "none";
    }

    // 2. Switch to Sign Up Form
    function showSignup() {
      document.getElementById("loginForm").style.display = "none";
      document.getElementById("signupForm").style.display = "block";
      document.getElementById("loginTab").className = "tab-btn";
      document.getElementById("signupTab").className = "tab-btn active";
      document.getElementById("message").style.display = "none";
    }

    // 3. Show or Hide Password
    function togglePass(inputId, btn) {
      let box = document.getElementById(inputId);
      if (box.type == "password") {
        box.type = "text";
        btn.innerText = "HIDE";
      } else {
        box.type = "password";
        btn.innerText = "SHOW";
      }
    }

    // 4. Live Password Strength Checker
    function checkStrength() {
      let pass = document.getElementById("signupPassword").value;
      let bar = document.getElementById("strengthBar");
      let text = document.getElementById("strengthText");

      if (pass.length == 0) {
        bar.style.width = "0%";
        text.innerText = "";
      } else if (pass.length < 6) {
        bar.style.width = "33%";
        bar.style.backgroundColor = "#D93829";
        text.innerText = "Strength: Weak";
        text.style.color = "#D93829";
      } else if (pass.length < 10) {
        bar.style.width = "66%";
        bar.style.backgroundColor = "#E6A100";
        text.innerText = "Strength: Medium";
        text.style.color = "#B37C00";
      } else {
        bar.style.width = "100%";
        bar.style.backgroundColor = "#1E6F5C";
        text.innerText = "Strength: Strong!";
        text.style.color = "#1E6F5C";
      }
    }

    // 5. Shake the card on error
    function shakeCard() {
      let card = document.getElementById("authCard");
      card.classList.remove("shake");
      setTimeout(function() {
        card.classList.add("shake");
      }, 10);
    }

    // 6. Login Form Validation
    document.getElementById("loginForm").addEventListener("submit", function(e) {
      e.preventDefault();

      let email = document.getElementById("loginEmail").value;
      let pass = document.getElementById("loginPassword").value;
      let msg = document.getElementById("message");

      if (email == "" || pass == "") {
        msg.innerText = "Please fill in both email and password!";
        msg.className = "error";
        shakeCard();
      } else if (!email.includes("@")) {
        msg.innerText = "Email must contain @ symbol!";
        msg.className = "error";
        shakeCard();
      } else if (pass.length < 6) {
        msg.innerText = "Password must be at least 6 characters!";
        msg.className = "error";
        shakeCard();
      } else {
        let shortName = email.split("@")[0];
        localStorage.setItem("userName", shortName);
        msg.innerText = "Login Successful! Going to Home...";
        msg.className = "success";
        setTimeout(function() {
          window.location.href = "index.html";
        }, 800);
      }
    });

    // 7. Sign Up Form Validation
    document.getElementById("signupForm").addEventListener("submit", function(e) {
      e.preventDefault();

      let name = document.getElementById("signupName").value;
      let email = document.getElementById("signupEmail").value;
      let pass = document.getElementById("signupPassword").value;
      let confirm = document.getElementById("signupConfirm").value;
      let msg = document.getElementById("message");

      if (name == "") {
        msg.innerText = "Please enter your name!";
        msg.className = "error";
        shakeCard();
      } else if (!email.includes("@")) {
        msg.innerText = "Please enter a valid email with @!";
        msg.className = "error";
        shakeCard();
      } else if (pass.length < 6) {
        msg.innerText = "Password must be at least 6 characters!";
        msg.className = "error";
        shakeCard();
      } else if (pass != confirm) {
        msg.innerText = "Passwords do not match!";
        msg.className = "error";
        shakeCard();
      } else {
        localStorage.setItem("userName", name);
        msg.innerText = "Account Created! Welcome, " + name + "!";
        msg.className = "success";
        setTimeout(function() {
          window.location.href = "index.html";
        }, 800);
      }
    });
