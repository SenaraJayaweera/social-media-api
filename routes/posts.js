const express = require('express');
const router = express.Router();
const postsController = require('../controllers/postsController');
const authenticateToken = require('../middleware/auth');
const multer = require('multer');

// Multer config
const upload = multer({ dest: 'uploads/' });

// Upload new post
router.post('/upload', upload.single('image'), postsController.uploadImage);

// CRUD
router.get('/', postsController.getAllPosts);
router.get('/:id', postsController.getPostById);
router.post('/', authenticateToken, postsController.createPost);


router.post('/edit/:id', upload.single('image'), postsController.editPost);

// DELETE route for form submission
router.post('/:id/delete', postsController.deletePost);

module.exports = router;