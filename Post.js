function showPosts(){

    let posts =
    JSON.parse(localStorage.getItem("posts")) || [];

    let container =
    document.getElementById("posts");

    container.innerHTML = "";

    posts.slice().reverse().forEach(function(post){

        let div = document.createElement("div");

        div.className = "post";

        div.innerHTML = `

            <h3>${post.username}</h3>

            <p>${post.text}</p>

            <button class="like"
            onclick="likePost(${post.id})">

                ❤️ Like

            </button>

            <span style="margin-left:10px;font-weight:bold;">

                Likes: ${post.likes.length}

            </span>

            <br><br>

            <input
            id="comment${post.id}"
            type="text"
            placeholder="Write a comment...">

            <button
            onclick="addComment(${post.id})">

                Post Comment

            </button>

            <br><br>

            <strong>

                 Comments (${post.comments.length})

            </strong>

            <div style="margin-top:10px;">

                ${
                    post.comments.map(function(c){

                        return "<p>💬 " + c + "</p>";

                    }).join("")
                }

            </div>

            <hr>

        `;

        container.appendChild(div);

    });

}