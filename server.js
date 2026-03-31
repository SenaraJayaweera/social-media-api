// server.js
const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 5000;

// Import routes & controller
const postsRoutes = require('./routes/posts');
const userRoutes = require('./routes/users');
const postsController = require('./controllers/postsController');

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true })); // form submissions
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // serve images

// EJS template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// API routes
app.use('/posts', postsRoutes);
app.use('/users', userRoutes);

// Root
app.get("/", (req, res) => {
    res.send("Social Media API is running...");
});

// Feed page with pagination
app.get("/feed", (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const pageLimit = 3; // posts per page

    const allPosts = postsController.getPostsArray();
    const start = (page - 1) * pageLimit;
    const end = start + pageLimit;

    const paginatedPosts = allPosts.slice(start, end);

    res.render("feed", { 
        posts: paginatedPosts,
        currentPage: page,
        pageLimit
    });
});

// Update post from UI
app.post('/posts/:id/edit', (req, res) => {
    const post = postsController.getPostsArray().find(p => p.id == req.params.id);
    if (post) {
        post.title = req.body.title;
        post.content = req.body.content;
    }
    res.redirect('/feed');
});

// Delete post from UI
app.post('/posts/:id/delete', (req, res) => {
    let allPosts = postsController.getPostsArray();
    const index = allPosts.findIndex(p => p.id == req.params.id);
    if (index !== -1) {
        allPosts.splice(index, 1);
    }
    res.redirect('/feed');
});

app.get('/.well-known/appspecific/com.chrome.devtools.json', (req, res) => {
  res.status(204).end();
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});