// Current logged-in user
let currentUser = JSON.parse(localStorage.getItem("currentUser"));

// If currentUser doesn't have a connections array, create one
if (!currentUser.connections) {
    currentUser.connections = [];
}

let users = JSON.parse(localStorage.getItem("users")) || [];

let container = document.getElementById("usersList");

container.innerHTML = "";

users.forEach(function(user){

    // Don't show the logged-in user
    if(user.id == currentUser.id){
        return;
    }

    let div = document.createElement("div");
    div.className = "user";

    // Check if already connected
    let connected = currentUser.connections.includes(user.id);

    div.innerHTML = `
        <div>
            <img src="https://static.vecteezy.com/system/resources/thumbnails/037/468/797/small/user-icon-illustration-for-graphic-design-logo-web-site-social-media-mobile-app-ui-png.png" width="60" height="60">
        </div>

        <div>
            <h3>${user.username}</h3>
            <p>${user.email}</p>
        </div>

        <button onclick="connect(${user.id})">
            ${connected ? "Connected" : "Connect"}
        </button>
    `;

    container.appendChild(div);

});

function connect(id){

    // Already connected?
    if(currentUser.connections.includes(id)){
        alert("Already Connected!");
        return;
    }

    // Add connection
    currentUser.connections.push(id);

    // -------------------------------
    // Notification Code
    // -------------------------------

    let connectedUser = users.find(function(user){
        return user.id == id;
    });

    let notifications =
    JSON.parse(localStorage.getItem("notifications")) || [];

    notifications.push({

        userId: connectedUser.id,

        text: currentUser.username + " started following you."

    });

    localStorage.setItem(
        "notifications",
        JSON.stringify(notifications)
    );

    // -------------------------------
    // Update current user in users array
    // -------------------------------

    for(let i = 0; i < users.length; i++){

        if(users[i].id == currentUser.id){

            users[i] = currentUser;
            break;

        }

    }

    // Save updated data
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    alert("Connected Successfully!");

    location.reload();

}