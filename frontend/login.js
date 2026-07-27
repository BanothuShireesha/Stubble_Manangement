// Get saved users from localStorage
let users = JSON.parse(localStorage.getItem("users")) || [];

// Login form
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(e){
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if(!email || !password){
        alert("Please fill all fields!");
        return;
    }

    // Check if user exists
    const user = users.find(u => u.email === email);

    if(!user){
        alert("No account found with this email!");
        return;
    }

    // Validate password
    if(user.password !== password){
        alert("Incorrect password! Please try again.");
        return;
    }

    // Save current user in localStorage
    localStorage.setItem("currentUser", JSON.stringify({ email: user.email, role: user.role }));
    window.location.href = "home.html";
});