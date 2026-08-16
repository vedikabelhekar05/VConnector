function submitAccount() {

    // Get input values
    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    // Check empty fields
    if (username === "" || email === "" || password === "") {
        alert("Please fill all the fields.");
        return;
    }

    // Get all users
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check duplicate email
    let emailExists = users.some(function(user){
        return user.email === email;
    });

    if(emailExists){
        alert("This email is already registered.");
        return;
    }

    // Create new user
    let newUser = {
        id: Date.now(),
        username: username,
        email: email,
        password: password,
        bio: "",
        profilePhoto: "",
        followers: [],
        following: [],
        connections: [],
        posts: []
    };

    // Add user
    users.push(newUser);

    // Save all users
    localStorage.setItem("users", JSON.stringify(users));

    // Save current logged in user
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    alert("Account Created Successfully!");

    window.location.href = "Home.html";
}