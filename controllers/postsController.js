let posts = [];

exports.getAllPosts = (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 5;

  const start = (page - 1) * limit;
  const end = start + limit;

  res.json(posts.slice(start, end));
};

exports.getPostById = (req, res) => {
  const post = posts.find(p => p.id == req.params.id);

  post 
    ? res.json(post) 
    : res.status(404).json({ message: 'Post not found' });
};

exports.createPost = (req, res) => {
  const { title, content } = req.body;

  const newPost = {
    id: posts.length + 1,
    title,
    content,
    author: req.user.username
  };

  posts.push(newPost);
  res.status(201).json(newPost);
};

exports.updatePost = (req, res) => {
  const post = posts.find(p => p.id == req.params.id);

  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }

  post.title = req.body.title || post.title;
  post.content = req.body.content || post.content;

  res.json(post);
};

exports.deletePost = (req, res) => {
  const postId = parseInt(req.params.id);
  const index = posts.findIndex(p => p.id === postId);

  if (index === -1) return res.status(404).send('Post not found');

  posts.splice(index, 1);

  // Redirect back to feed page
  res.redirect('/feed');
};

// For EJS
exports.getPostsArray = () => posts;

// Upload + create post
exports.uploadImage = (req, res) => {
  const { title, content } = req.body;

  const newPost = {
    id: posts.length + 1,
    title,
    content,
    author: req.user ? req.user.username : "Anonymous",
    image: req.file ? req.file.filename : null
  };

  posts.push(newPost);

  res.redirect('/feed'); // redirect to UI
};

exports.editPost = (req, res) => {
  const postId = parseInt(req.params.id);
  const post = posts.find(p => p.id === postId);

  if (!post) {
    return res.status(404).send('Post not found');
  }

  // Update fields
  post.title = req.body.title || post.title;
  post.content = req.body.content || post.content;

  // Replace image if uploaded
  if (req.file) {
    post.image = req.file.filename;
  }

  // After edit, redirect back to feed page
  res.redirect('/feed');
};