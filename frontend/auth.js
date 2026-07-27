// Get users from localStorage
let users = JSON.parse(localStorage.getItem("users")) || [];
let selectedRole = "";

// Elements
const roleSelect = document.getElementById("roleSelect");
const loginSection = document.getElementById("loginSection");
const signupSection = document.getElementById("signupSection");
const showSignup = document.getElementById("showSignup");
const showLogin = document.getElementById("showLogin");

// Role selection
roleSelect.addEventListener("change", () => {
    selectedRole = roleSelect.value;
    if(selectedRole) loginSection.style.display = "block";
    signupSection.style.display = "none";
});

// Show signup form
showSignup.addEventListener("click", () => {
    loginSection.style.display = "none";
    signupSection.style.display = "block";
});

// Show login form
showLogin.addEventListener("click", () => {
    signupSection.style.display = "none";
    loginSection.style.display = "block";
});

// -------- SIGNUP --------
const signupForm = document.getElementById("signupForm");
signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;

    if(!selectedRole){
        alert("Please choose a role first!");
        return;
    }

    // Email validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(!emailPattern.test(email)){
        alert("Enter a valid email!");
        return;
    }

    // Strong password validation
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
    if(!passwordPattern.test(password)){
        alert("Password must be at least 8 characters long and include:\n- 1 uppercase\n- 1 lowercase\n- 1 number\n- 1 special character (!@#$%^&*)");
        return;
    }

    // Check if email exists
    const existing = users.find(u => u.email === email && u.role === selectedRole);
    if(existing){
        alert("Email already registered for this role!");
        return;
    }

    // Save user
    users.push({ email, password, role: selectedRole });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Signup successful! Please login.");
    signupSection.style.display = "none";
    loginSection.style.display = "block";
});

// -------- LOGIN --------
const loginForm = document.getElementById("loginForm");
loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    if(!selectedRole){
        alert("Please choose a role first!");
        return;
    }

    const user = users.find(u => u.email === email && u.role === selectedRole);
    if(!user){
        alert("No user found with this email & role. Signup first.");
        return;
    }

    if(user.password !== password){
        alert("Incorrect password!");
        return;
    }

    // Save current user and redirect
    localStorage.setItem("currentUser", JSON.stringify({ email, role: selectedRole }));
    if(selectedRole === "Farmer") window.location.href = "home-farmer.html";
    else window.location.href = "home-wm.html";
});