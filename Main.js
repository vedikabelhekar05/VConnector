let container = document.getElementById("posts");

showPosts();

function showPosts(){

    let posts = JSON.parse(localStorage.getItem("posts")) || [];

    container.innerHTML = "";

    posts.slice().reverse().forEach(function(post){

        let div = document.createElement("div");

        div.className = "post";

        div.innerHTML = `

            <h3>${post.username}</h3>

            <p>${post.text || ""}</p>

            ${
                post.image
                ? `<img src="${post.image}" class="feedImage">`
                : ""
            }

            <br><br>

            <button onclick="likePost(${post.id})">
                ❤️ Like (${post.likes.length})
            </button>

            <br><br>

            <input
                type="text"
                id="comment${post.id}"
                placeholder="Write a comment...">

            <button onclick="addComment(${post.id})">
                Comment
            </button>

            <br><br>

            <b>Comments (${post.comments.length})</b>

            <div>

                ${post.comments.map(function(comment){

                    return "<p>💬 " + comment + "</p>";

                }).join("")}

            </div>

            <hr>

        `;

        container.appendChild(div);

    });

}

function likePost(id){

    let posts = JSON.parse(localStorage.getItem("posts")) || [];

    let currentUser = JSON.parse(localStorage.getItem("currentUser"));

    let post = posts.find(function(p){

        return p.id == id;

    });

    if(!post.likes.includes(currentUser.id)){

        post.likes.push(currentUser.id);

        // Notification
        let notifications =
        JSON.parse(localStorage.getItem("notifications")) || [];

        notifications.push({

            userId: post.userId,

            text: currentUser.username + " liked your post."

        });

        localStorage.setItem(
            "notifications",
            JSON.stringify(notifications)
        );

    }
    else{

        alert("You already liked this post.");

    }

    localStorage.setItem(
        "posts",
        JSON.stringify(posts)
    );

    showPosts();

}

function addComment(id){

    let input = document.getElementById("comment" + id);

    if(input.value.trim() == ""){

        alert("Please write a comment.");

        return;

    }

    let posts = JSON.parse(localStorage.getItem("posts")) || [];

    let currentUser = JSON.parse(localStorage.getItem("currentUser"));

    let post = posts.find(function(p){

        return p.id == id;

    });

    post.comments.push(

        currentUser.username + ": " + input.value

    );

    // Notification
    let notifications =
    JSON.parse(localStorage.getItem("notifications")) || [];

    notifications.push({

        userId: post.userId,

        text: currentUser.username + " commented on your post."

    });

    localStorage.setItem(
        "notifications",
        JSON.stringify(notifications)
    );

    localStorage.setItem(
        "posts",
        JSON.stringify(posts)
    );

    showPosts();

}

showPosts();