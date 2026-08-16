const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// ================= DATABASE =================

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "socialmedia"
});

db.connect((err) => {
    if (err) {
        console.log("Database Connection Failed");
        console.log(err);
    } else {
        console.log("MySQL Connected");
    }
});

// ================= HOME =================

app.get("/", (req, res) => {
    res.send("Social Media API Running...");
});

// ================= REGISTER =================

app.post("/register", (req, res) => {

    const {
        username,
        email,
        password
    } = req.body;

    if (!username || !email || !password) {
        return res.json({
            success: false,
            message: "All fields are required"
        });
    }

    const checkEmail =
        "SELECT * FROM users WHERE email=?";

    db.query(checkEmail, [email], (err, result) => {

        if (err) {
            return res.json(err);
        }

        if (result.length > 0) {
            return res.json({
                success: false,
                message: "Email already exists"
            });
        }

        const sql =
            "INSERT INTO users(username,email,password,bio,profile_photo) VALUES(?,?,?,?,?)";

        db.query(
            sql,
            [
                username,
                email,
                password,
                "",
                ""
            ],
            (err, result) => {

                if (err) {
                    return res.json(err);
                }

                res.json({
                    success: true,
                    message: "Registration Successful"
                });

            }
        );

    });

});

// ================= LOGIN =================

app.post("/login", (req, res) => {

    const {
        email,
        password
    } = req.body;

    const sql =
        "SELECT * FROM users WHERE email=? AND password=?";

    db.query(
        sql,
        [email, password],
        (err, result) => {

            if (err) {
                return res.json(err);
            }

            if (result.length == 0) {

                return res.json({
                    success: false,
                    message: "Invalid Email or Password"
                });

            }

            res.json({
                success: true,
                user: result[0]
            });

        }
    );

});

// ================= GET USERS =================

app.get("/users", (req, res) => {

    const sql =
        "SELECT id,username,email,bio,profile_photo FROM users";

    db.query(sql, (err, result) => {

        if (err) {
            return res.json(err);
        }

        res.json(result);

    });

});
// ================= GET SINGLE USER =================

app.get("/users/:id", (req, res) => {

    const id = req.params.id;

    const sql =
        "SELECT id,username,email,bio,profile_photo FROM users WHERE id=?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.json(err);
        }

        if (result.length == 0) {
            return res.json({
                success: false,
                message: "User Not Found"
            });
        }

        res.json(result[0]);

    });

});

// ================= UPDATE PROFILE =================

app.put("/profile/:id", (req, res) => {

    const id = req.params.id;

    const {
        username,
        bio,
        profile_photo
    } = req.body;

    const sql =
        "UPDATE users SET username=?, bio=?, profile_photo=? WHERE id=?";

    db.query(
        sql,
        [
            username,
            bio,
            profile_photo,
            id
        ],
        (err, result) => {

            if (err) {
                return res.json(err);
            }

            res.json({
                success: true,
                message: "Profile Updated"
            });

        }
    );

});

// ================= DELETE USER =================

app.delete("/users/:id", (req, res) => {

    const id = req.params.id;

    const sql =
        "DELETE FROM users WHERE id=?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.json(err);
        }

        res.json({
            success: true,
            message: "User Deleted"
        });

    });

});

// ================= SEARCH USER =================

app.get("/search/:username", (req, res) => {

    const username = "%" + req.params.username + "%";

    const sql =
        "SELECT id,username,email,bio,profile_photo FROM users WHERE username LIKE ?";

    db.query(sql, [username], (err, result) => {

        if (err) {
            return res.json(err);
        }

        res.json(result);

    });

});
// ================= CREATE POST =================

app.post("/posts", (req, res) => {

    const {
        user_id,
        content,
        image
    } = req.body;

    const sql =
        "INSERT INTO posts(user_id,content,image) VALUES(?,?,?)";

    db.query(
        sql,
        [
            user_id,
            content,
            image || ""
        ],
        (err, result) => {

            if (err) {
                return res.json(err);
            }

            res.json({
                success: true,
                message: "Post Created Successfully"
            });

        }
    );

});

// ================= GET ALL POSTS =================

app.get("/posts", (req, res) => {

    const sql = `
    SELECT
        posts.id,
        posts.content,
        posts.image,
        posts.created_at,
        users.username,
        users.profile_photo
    FROM posts
    INNER JOIN users
    ON posts.user_id = users.id
    ORDER BY posts.created_at DESC
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.json(err);
        }

        res.json(result);

    });

});

// ================= GET SINGLE POST =================

app.get("/posts/:id", (req, res) => {

    const id = req.params.id;

    const sql = `
    SELECT
        posts.*,
        users.username,
        users.profile_photo
    FROM posts
    INNER JOIN users
    ON posts.user_id = users.id
    WHERE posts.id=?
    `;

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.json(err);
        }

        if (result.length === 0) {
            return res.json({
                success: false,
                message: "Post Not Found"
            });
        }

        res.json(result[0]);

    });

});

// ================= UPDATE POST =================

app.put("/posts/:id", (req, res) => {

    const id = req.params.id;

    const {
        content,
        image
    } = req.body;

    const sql =
        "UPDATE posts SET content=?, image=? WHERE id=?";

    db.query(
        sql,
        [
            content,
            image,
            id
        ],
        (err, result) => {

            if (err) {
                return res.json(err);
            }

            res.json({
                success: true,
                message: "Post Updated Successfully"
            });

        }
    );

});

// ================= DELETE POST =================

app.delete("/posts/:id", (req, res) => {

    const id = req.params.id;

    const sql =
        "DELETE FROM posts WHERE id=?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.json(err);
        }

        res.json({
            success: true,
            message: "Post Deleted Successfully"
        });

    });

});
// ================= LIKE POST =================

app.post("/likes", (req, res) => {

    const { post_id, user_id } = req.body;

    const sql = "INSERT INTO likes(post_id,user_id) VALUES(?,?)";

    db.query(sql, [post_id, user_id], (err) => {

        if (err) return res.json(err);

        res.json({
            success: true,
            message: "Post Liked"
        });

    });

});

// ================= GET LIKES =================

app.get("/likes/:postId", (req, res) => {

    const sql = "SELECT COUNT(*) AS totalLikes FROM likes WHERE post_id=?";

    db.query(sql, [req.params.postId], (err, result) => {

        if (err) return res.json(err);

        res.json(result[0]);

    });

});

// ================= ADD COMMENT =================

app.post("/comments", (req, res) => {

    const { post_id, user_id, comment } = req.body;

    const sql =
        "INSERT INTO comments(post_id,user_id,comment) VALUES(?,?,?)";

    db.query(sql, [post_id, user_id, comment], (err) => {

        if (err) return res.json(err);

        res.json({
            success: true,
            message: "Comment Added"
        });

    });

});

// ================= GET COMMENTS =================

app.get("/comments/:postId", (req, res) => {

    const sql = `
    SELECT comments.*, users.username
    FROM comments
    JOIN users
    ON comments.user_id = users.id
    WHERE comments.post_id=?
    ORDER BY comments.created_at ASC
    `;

    db.query(sql, [req.params.postId], (err, result) => {

        if (err) return res.json(err);

        res.json(result);

    });

});

// ================= FOLLOW USER =================

app.post("/follow", (req, res) => {

    const { follower_id, following_id } = req.body;

    const sql =
        "INSERT INTO followers(follower_id,following_id) VALUES(?,?)";

    db.query(sql, [follower_id, following_id], (err) => {

        if (err) return res.json(err);

        res.json({
            success: true,
            message: "Followed Successfully"
        });

    });

});

// ================= GET FOLLOWERS =================

app.get("/followers/:id", (req, res) => {

    const sql =
        "SELECT * FROM followers WHERE following_id=?";

    db.query(sql, [req.params.id], (err, result) => {

        if (err) return res.json(err);

        res.json(result);

    });

});

// ================= ADD NOTIFICATION =================

app.post("/notifications", (req, res) => {

    const { user_id, message } = req.body;

    const sql =
        "INSERT INTO notifications(user_id,message) VALUES(?,?)";

    db.query(sql, [user_id, message], (err) => {

        if (err) return res.json(err);

        res.json({
            success: true,
            message: "Notification Added"
        });

    });

});

// ================= GET NOTIFICATIONS =================

app.get("/notifications/:id", (req, res) => {

    const sql =
        "SELECT * FROM notifications WHERE user_id=? ORDER BY created_at DESC";

    db.query(sql, [req.params.id], (err, result) => {

        if (err) return res.json(err);

        res.json(result);

    });

});

// ================= SEND MESSAGE =================

app.post("/chat", (req, res) => {

    const {
        sender_id,
        receiver_id,
        message
    } = req.body;

    const sql =
        "INSERT INTO chats(sender_id,receiver_id,message) VALUES(?,?,?)";

    db.query(sql,
        [sender_id, receiver_id, message],
        (err) => {

            if (err) return res.json(err);

            res.json({
                success: true,
                message: "Message Sent"
            });

        });

});

// ================= GET CHAT =================

app.get("/chat/:sender/:receiver", (req, res) => {

    const { sender, receiver } = req.params;

    const sql = `
    SELECT *
    FROM chats
    WHERE
    (sender_id=? AND receiver_id=?)
    OR
    (sender_id=? AND receiver_id=?)
    ORDER BY created_at ASC
    `;

    db.query(sql,
        [sender, receiver, receiver, sender],
        (err, result) => {

            if (err) return res.json(err);

            res.json(result);

        });

});

// ================= START SERVER =================

const PORT = 5000;

app.listen(PORT, () => {

    console.log(`Server Running on Port ${PORT}`);

});