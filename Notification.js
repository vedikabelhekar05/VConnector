let notificationList = document.getElementById("notificationList");

function loadNotifications(){

    let currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if(!currentUser){
        notificationList.innerHTML = "<p>Please login first.</p>";
        return;
    }

    let notifications =
    JSON.parse(localStorage.getItem("notifications")) || [];

    notificationList.innerHTML = "";

    let userNotifications = notifications.filter(function(item){
        return item.userId == currentUser.id;
    });

    if(userNotifications.length == 0){

        notificationList.innerHTML =
        "<p>No notifications.</p>";

        return;
    }

    userNotifications.forEach(function(item){

        let div = document.createElement("div");

        div.className = "notification";

        div.innerHTML = item.text;

        notificationList.appendChild(div);

    });

}

loadNotifications();

function clearNotifications(){

    let currentUser =
    JSON.parse(localStorage.getItem("currentUser"));

    if(!currentUser){
        return;
    }

    let notifications =
    JSON.parse(localStorage.getItem("notifications")) || [];

    notifications = notifications.filter(function(item){

        return item.userId != currentUser.id;

    });

    localStorage.setItem(
        "notifications",
        JSON.stringify(notifications)
    );

    loadNotifications();

}