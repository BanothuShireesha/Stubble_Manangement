// Current User
const currentUser = JSON.parse(localStorage.getItem("currentUser")) || { username: "Guest", role: "" };
document.getElementById("welcome").innerText = `Logged in as ${currentUser.username} (${currentUser.role})`;

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
});

// Sections
const farmerSection = document.getElementById("farmerSection");
const wmSection = document.getElementById("wmSection");

// Role display
if(currentUser.role.toLowerCase().includes("farmer")){
    farmerSection.style.display = "block";
    wmSection.style.display = "none";
} else if(currentUser.role.toLowerCase().includes("waste")){
    farmerSection.style.display = "none";
    wmSection.style.display = "block";
}

// Storage
let wasteItems = JSON.parse(localStorage.getItem("wasteItems")) || [];
let fertilizerItems = JSON.parse(localStorage.getItem("fertilizers")) || [];

// Crop Images
function getCropImage(crop){
    switch(crop.toLowerCase()){
        case "paddy": return "images/paddy.jpg";
        case "bajra": return "images/bajra.jpg";
        case "maize": return "images/maize.jpg";
        case "paddy waste": return "images/paddywaste.jpg";
        case "bajra waste": return "images/bajrawaste.jpg";
        case "maize waste": return "images/maizewaste.jpg";
        default: return "images/waste1.jpg";
    }
}

// ---------------- FARMER ADD ----------------
const wasteForm = document.getElementById("wasteForm");
if(wasteForm){
    wasteForm.addEventListener("submit", function(e){
        e.preventDefault();
        const crop = document.getElementById("crop").value;
        const weight = document.getElementById("weight").value;
        const price = document.getElementById("price").value;
        if(!crop || !weight || !price){ alert("Fill all fields"); return; }

        wasteItems.push({
            user: currentUser.username,
            crop,
            weight,
            price,
            image: getCropImage(crop)
        });
        localStorage.setItem("wasteItems", JSON.stringify(wasteItems));
        displayWaste();
        this.reset();
    });
}

// ---------------- WM ADD ----------------
const fertForm = document.getElementById("fertilizerForm");
if(fertForm){
    fertForm.addEventListener("submit", function(e){
        e.preventDefault();
        const crop = document.getElementById("fertCrop").value;
        const quantity = document.getElementById("fertQuantity").value;
        const price = document.getElementById("fertPrice").value;
        if(!crop || !quantity || !price){ alert("Fill all fields"); return; }

        fertilizerItems.push({
            user: currentUser.username,
            crop,
            quantity,
            price,
            image: getCropImage(crop)
        });
        localStorage.setItem("fertilizers", JSON.stringify(fertilizerItems));
        displayFertilizer();
        this.reset();
    });
}

// ---------------- DISPLAY WASTE ----------------
function displayWaste(){
    const wasteDiv = document.getElementById("wasteListings");
    const wmDiv = document.getElementById("wasteListingsWM");
    if(wasteDiv) wasteDiv.innerHTML = "";
    if(wmDiv) wmDiv.innerHTML = "";

    wasteItems.forEach((item,index)=>{
        let card = `
        <div class="card">
            <img src="${item.image}" alt="${item.crop}">
            <h3>${item.crop}</h3>
            <p>${item.weight} kg</p>
            <p>₹${item.price}</p>
            <p>By <b>${item.user}</b></p>
            <button class="contact-btn" onclick="contactSeller('${item.user}')">Contact Seller</button>
            ${currentUser.username === item.user ? `<button class="delete-btn" onclick="deleteWaste(${index})">Delete</button>` : ""}
        </div>`;
        if(wasteDiv) wasteDiv.innerHTML += card;
        if(wmDiv) wmDiv.innerHTML += card;
    });
}

// ---------------- DISPLAY FERTILIZER ----------------
function displayFertilizer(){
    const div = document.getElementById("fertilizerList");
    div.innerHTML = "";
    fertilizerItems.forEach((item,index)=>{
        div.innerHTML += `
        <div class="card">
            <img src="${item.image}" alt="${item.crop}">
            <h3>${item.crop}</h3>
            <p>${item.quantity} kg</p>
            <p>₹${item.price}</p>
            <p>By <b>${item.user}</b></p>
            <button class="contact-btn" onclick="contactSeller('${item.user}')">Contact Seller</button>
            ${currentUser.username === item.user ? `<button class="delete-btn" onclick="deleteFertilizer(${index})">Delete</button>` : ""}
        </div>`;
    });
}

// ---------------- CONTACT SELLER ----------------
let currentChatUser = "";
function contactSeller(seller){
    currentChatUser = seller;
    document.getElementById("chatWith").innerText = "Chat with " + seller;
    document.getElementById("chatPopup").style.display = "flex";
    displayChatMessages();
}

function closeChat(){
    document.getElementById("chatPopup").style.display = "none";
}

function sendMessage(){
    const input = document.getElementById("chatInput");
    const msgText = input.value.trim();
    if(!msgText) return;

    let allMessages = JSON.parse(localStorage.getItem("messages")) || [];
    allMessages.push({
        from: currentUser.username,
        to: currentChatUser,
        text: msgText,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem("messages", JSON.stringify(allMessages));
    input.value = "";
    displayChatMessages();
}

function displayChatMessages(){
    const chatDiv = document.getElementById("chatMessages");
    chatDiv.innerHTML = "";
    let allMessages = JSON.parse(localStorage.getItem("messages")) || [];

    allMessages
        .filter(msg => (msg.from === currentUser.username && msg.to === currentChatUser) 
                    || (msg.to === currentUser.username && msg.from === currentChatUser))
        .forEach(msg => {
            let msgEl = document.createElement("div");
            msgEl.classList.add("message");
            msgEl.innerHTML = `<b>${msg.from}:</b> ${msg.text}`;
            chatDiv.appendChild(msgEl);
        });

    chatDiv.scrollTop = chatDiv.scrollHeight;
}

document.getElementById("sendBtn").addEventListener("click", sendMessage);
document.getElementById("chatInput").addEventListener("keypress", function(e){
    if(e.key === "Enter" && !e.shiftKey){
        e.preventDefault();
        sendMessage();
    }
});// ---------------- DISPLAY WASTE ----------------
function displayWaste() {
    const wasteDiv = document.getElementById("wasteListings");
    const wmDiv = document.getElementById("wasteListingsWM");
    if(wasteDiv) wasteDiv.innerHTML = "";
    if(wmDiv) wmDiv.innerHTML = "";

    wasteItems.forEach((item, index) => {
        const deleteBtn = currentUser.email === item.user
            ? `<button class="delete-btn" onclick="deleteWaste(${index})">Remove</button>`
            : "";
        const card = `
        <div class="card">
            <img src="${item.image}" alt="${item.crop}">
            <h3>${item.crop}</h3>
            <p>${item.weight} kg</p>
            <p>₹${item.price}</p>
            <p>By <b>${item.user}</b></p>
            ${deleteBtn}
            <button class="contact-btn" onclick="contactSeller('${item.user}')">Contact Seller</button>
        </div>`;
        if(wasteDiv) wasteDiv.innerHTML += card;
        if(wmDiv) wmDiv.innerHTML += card;
    });
}

// ---------------- DISPLAY FERTILIZER ----------------
function displayFertilizer() {
    const div = document.getElementById("fertilizerList");
    div.innerHTML = "";

    fertilizerItems.forEach((item, index) => {
        const deleteBtn = currentUser.email === item.user
            ? `<button class="delete-btn" onclick="deleteFertilizer(${index})">Remove</button>`
            : "";
        div.innerHTML += `
        <div class="card">
            <img src="${item.image}" alt="${item.crop}">
            <h3>${item.crop}</h3>
            <p>${item.quantity} kg</p>
            <p>₹${item.price}</p>
            <p>By <b>${item.user}</b></p>
            ${deleteBtn}
            <button class="contact-btn" onclick="contactSeller('${item.user}')">Contact Seller</button>
        </div>`;
    });
}

// ---------------- DELETE FUNCTIONS ----------------
function deleteWaste(index) {
    if(confirm("Are you sure you want to remove this listing?")){
        wasteItems.splice(index, 1);
        localStorage.setItem("wasteItems", JSON.stringify(wasteItems));
        displayWaste();
    }
}

function deleteFertilizer(index) {
    if(confirm("Are you sure you want to remove this listing?")){
        fertilizerItems.splice(index, 1);
        localStorage.setItem("fertilizers", JSON.stringify(fertilizerItems));
        displayFertilizer();
    }
}



// VIDEO THUMBNAIL CLICK TO PLAY
document.querySelectorAll('.video-card').forEach(card => {
    const img = card.querySelector('img');
    const iframe = card.querySelector('iframe');

    // Hide the iframe initially
    iframe.style.display = 'none';

    // Click on thumbnail image
    img.addEventListener('click', () => {
        img.style.display = 'none';       // hide thumbnail
        iframe.style.display = 'block';    // show video iframe
        // Optional: autoplay
        iframe.src += "?autoplay=1";
    });
});

// INIT
window.onload = () => {
    displayWaste();
    displayFertilizer();
};