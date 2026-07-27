// ====== Users & Current User ======
let users = JSON.parse(localStorage.getItem("users")) || [];
let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
let listings = JSON.parse(localStorage.getItem("listings")) || [];
let fertilizers = JSON.parse(localStorage.getItem("fertilizers")) || [];

// ====== AUTH FUNCTIONS ======
function signup() {
    let role = document.getElementById("role").value;
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (!username || !password) {
        alert("Please fill all fields!");
        return;
    }

    // Prevent duplicate users
    if(users.find(u => u.username === username)){
        alert("User already exists!");
        return;
    }

    users.push({ username, password, role });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful! Please login.");
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
}

function login() {
    let role = document.getElementById("role").value;
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let user = users.find(u =>
        u.username === username &&
        u.password === password &&
        u.role === role
    );

    if(user){
        currentUser = user;
        localStorage.setItem("currentUser", JSON.stringify(user));

        document.getElementById("auth").classList.remove("active");

        if(role === "farmer") showSection("farmer");
        else showSection("waste");

        document.getElementById("username").value = "";
        document.getElementById("password").value = "";

    } else {
        alert("Invalid credentials!");
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem("currentUser");
    showOnly("auth");
}

// ====== SECTION CONTROL ======
function showSection(id){
    if(!currentUser){
        alert("Please login first!");
        return;
    }
    showOnly(id);
}

function showOnly(id){
    document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

// ====== FARMER FORM ======
document.getElementById("stubbleForm").addEventListener("submit", function(e){
    e.preventDefault();
    let inputs = this.querySelectorAll("input");
    let data = {
        user: currentUser.username,
        land: inputs[0].value,
        qty: inputs[1].value,
        price: inputs[2].value
    };
    listings.push(data);
    localStorage.setItem("listings", JSON.stringify(listings));
    displayListings();
    this.reset();
});

function displayListings(){
    let farmerDiv = document.getElementById("farmerListings");
    let wasteDiv = document.getElementById("wasteListings");

    farmerDiv.innerHTML = "";
    wasteDiv.innerHTML = "";

    listings.forEach((item, index) => {
        let card = `
        <div class="card">
            <p><b>Farmer:</b> ${item.user}</p>
            <p>Land: ${item.land} acres</p>
            <p>Quantity: ${item.qty} kg</p>
            <p>Expected Price: ₹${item.price}</p>
            <button onclick="chat(${index})">Message</button>
        </div>`;
        
        if(item.user === currentUser.username) farmerDiv.innerHTML += card;
        wasteDiv.innerHTML += card;
    });
}

// ====== CHAT SIMULATION ======
function chat(index){
    let msg = prompt("Enter your message:");
    if(msg) alert("Message sent: " + msg);
}

// ====== FERTILIZER FORM ======
document.getElementById("fertilizerForm").addEventListener("submit", function(e){
    e.preventDefault();
    let inputs = this.querySelectorAll("input");
    let data = {
        name: inputs[0].value,
        qty: inputs[1].value,
        price: inputs[2].value,
        user: currentUser.username,
        crop: "paddy" // default for simplicity
    };
    fertilizers.push(data);
    localStorage.setItem("fertilizers", JSON.stringify(fertilizers));
    displayFertilizers();
    this.reset();
});

function displayFertilizers(){
    let div = document.getElementById("fertilizerList");
    div.innerHTML = "";
    fertilizers.forEach(item => {
        div.innerHTML += `
        <div class="card">
            <p><b>${item.crop}</b></p>
            <p>${item.name} | ${item.qty} kg</p>
            <p>₹${item.price}</p>
            <p>By ${item.user}</p>
        </div>`;
    });
}

// ====== INITIAL DISPLAY ======
if(currentUser){
    if(currentUser.role === "farmer") showSection("farmer");
    else showSection("waste");
}
displayListings();
displayFertilizers();