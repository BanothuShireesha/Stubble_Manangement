// Get saved users
let users = JSON.parse(localStorage.getItem("users")) || [];

// Signup form
const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function(e){
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    // --- Basic validations ---
    if(!email || !password || !role){
        alert("Please fill all fields!");
        return;
    }

    // Email format validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(!emailPattern.test(email)){
        alert("Please enter a valid email address!");
        return;
    }

    // Strong password validation
    // Minimum 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
    if(!passwordPattern.test(password)){
        alert("Password must be at least 8 characters long and include:\n- 1 uppercase letter\n- 1 lowercase letter\n- 1 number\n- 1 special character (!@#$%^&*)");
        return;
    }

    // Check if email already exists
    const existingUser = users.find(u => u.email === email);
    if(existingUser){
        alert("Email already registered! Try logging in.");
        return;
    }

    // Save new user
    users.push({ email, password, role });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful! Please login.");
    window.location.href = "index.html"; // Redirect to login page
});