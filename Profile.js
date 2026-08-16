// =====================
// Current Logged-in User
// =====================
let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if(currentUser){

    document.getElementById("username").innerHTML =
    currentUser.username;

}

// =====================
// Show Bio
// =====================
if(currentUser && currentUser.bio){

    document.getElementById("bioText").innerHTML =
    currentUser.bio;

}

// =====================
// Save Bio
// =====================
document.getElementById("saveBio").onclick = function(){

    let bio =
    document.getElementById("bioInput").value.trim();

    if(bio==""){

        alert("Please enter your bio.");
        return;

    }

    currentUser.bio = bio;

    let users =
    JSON.parse(localStorage.getItem("users")) || [];

    users.forEach(function(user){

        if(user.id == currentUser.id){

            user.bio = bio;

        }

    });

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    localStorage.setItem(
        "currentUser",
        JSON.stringify(currentUser)
    );

    document.getElementById("bioText").innerHTML = bio;

    document.getElementById("bioInput").value = "";

};

// =====================
// Upload Image Post
// =====================
document.getElementById("uploadPost").onclick = function(){

    let file =
    document.getElementById("postFile").files[0];

    let caption =
    document.getElementById("caption").value.trim();

    if(!file){

        alert("Please choose an image.");
        return;

    }

    let reader = new FileReader();

    reader.onload = function(e){

        let posts =
        JSON.parse(localStorage.getItem("posts")) || [];

        let post = {

            id: Date.now(),

            userId: currentUser.id,

            username: currentUser.username,

            image: e.target.result,

            text: caption,

            likes: [],

            comments: []

        };

        posts.unshift(post);

        localStorage.setItem(
            "posts",
            JSON.stringify(posts)
        );

        document.getElementById("postFile").value = "";

        document.getElementById("caption").value = "";

        showPosts();

    };

    reader.readAsDataURL(file);

};

// =====================
// Show My Posts
// =====================
function showPosts(){

    let posts =
    JSON.parse(localStorage.getItem("posts")) || [];

    let myPosts =
    posts.filter(function(post){

        return post.userId == currentUser.id;

    });

    let container =
    document.getElementById("myposts");

    container.innerHTML = "";

    // Total Posts
    document.getElementById("postcount").innerHTML =
    myPosts.length;

    // Connections
    document.getElementById("connectioncount").innerHTML =
    currentUser.connections ?
    currentUser.connections.length : 0;

    // Total Likes
    let totalLikes = 0;

    myPosts.forEach(function(post){

        totalLikes += post.likes.length;

        let div =
        document.createElement("div");

        div.className = "post";

        div.innerHTML = `

            <img
            src="${post.image}"
            width="250">

            <br><br>

            <p>${post.text}</p>

            <p>❤️ ${post.likes.length} Likes</p>

            <p>💬 ${post.comments.length} Comments</p>

            <hr>

        `;

        container.appendChild(div);

    });

    document.getElementById("likecount").innerHTML =
    totalLikes;

}

showPosts();