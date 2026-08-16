let selectedUser = JSON.parse(localStorage.getItem("chatUser"));

let messagesDiv = document.getElementById("messages");
let userDiv = document.getElementById("chatUser");

if(selectedUser){

    userDiv.innerHTML = `
        Chat with: <b>${selectedUser.username}</b>
    `;

}
else{

    userDiv.innerHTML = "No user selected";

}

// Load old messages
function loadMessages(){

    let currentUser =
    JSON.parse(localStorage.getItem("currentUser"));

    let chats =
    JSON.parse(localStorage.getItem("chats")) || [];

    messagesDiv.innerHTML = "";

    chats.forEach(function(chat){

        // Show only messages between current user and selected user
        if(
            (chat.sender == currentUser.id &&
             chat.receiver == selectedUser.id)

            ||

            (chat.sender == selectedUser.id &&
             chat.receiver == currentUser.id)
        ){

            let div = document.createElement("div");

            div.className = "message";

            div.innerHTML = chat.text;

            messagesDiv.appendChild(div);

        }

    });

}

loadMessages();

// Send message
function sendMessage(){

    let input = document.getElementById("messageInput");

    let text = input.value.trim();

    if(text == ""){
        return;
    }

    let currentUser =
    JSON.parse(localStorage.getItem("currentUser"));

    let chats =
    JSON.parse(localStorage.getItem("chats")) || [];

    chats.push({

        sender: currentUser.id,

        receiver: selectedUser.id,

        text: text

    });

    // Save notification
    let notifications =
    JSON.parse(localStorage.getItem("notifications")) || [];

    notifications.push({

        userId: selectedUser.id,

        text: currentUser.username + " sent you a message."

    });

    localStorage.setItem(
        "notifications",
        JSON.stringify(notifications)
    );

    // Save chats
    localStorage.setItem(
        "chats",
        JSON.stringify(chats)
    );

    input.value = "";

    loadMessages();

}