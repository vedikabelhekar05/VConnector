document.addEventListener("DOMContentLoaded", function () {

    let currentUser = JSON.parse(localStorage.getItem("currentUser"));
    let users = JSON.parse(localStorage.getItem("users")) || [];

    let container = document.getElementById("myConnections");

    console.log("Current User:", currentUser);
    console.log("Users:", users);


    if (!container) {
        console.log("myConnections div not found");
        return;
    }


    if (!currentUser) {
        container.innerHTML = "<h3>Please login first</h3>";
        return;
    }


    container.innerHTML = "";


    currentUser.connections.forEach(function(connectionId){

        let user = users.find(function(u){
            return u.id == connectionId;
        });


        console.log("Found User:", user);


        if(user){

            let div = document.createElement("div");

            div.className = "connection";


            div.innerHTML = `
                <div>
                    <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                    width="60" height="60">
                </div>

                <div>
                    <h3>${user.username}</h3>
                    <p>${user.email}</p>
                </div>

                <button onclick="messageUser(${user.id})">
                    Message
                </button>
                
            `;


            container.appendChild(div);

        }

    });


});


function messageUser(id){
    alert("Messaging user ID: " + id);
}
function messageUser(id){

    let users = JSON.parse(localStorage.getItem("users"));

    let user = users.find(function(u){
        return u.id == id;
    });


    localStorage.setItem(
        "chatUser",
        JSON.stringify(user)
    );


    window.location.href="Chat.html";

}