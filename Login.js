function login() {

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    if (email === "" || password === "") {
        alert("Please enter Email and Password.");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let foundUser = null;

    for (let i = 0; i < users.length; i++) {

        if (users[i].email === email && users[i].password === password) {
            foundUser = users[i];
            break;
        }

    }

    if (foundUser) {

        localStorage.setItem("currentUser", JSON.stringify(foundUser));

        alert("Login Successful!");

        window.location.href = "Home.html";

    } else {

        alert("Invalid Email or Password.");

    }

}