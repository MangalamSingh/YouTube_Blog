const {Router} = require('express');
const multer = require('multer');
const path = require('path');

const Blog = require('../models/blog');
const Comment = require('../models/comment');

const router = Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve(`./public/uploads/`)) // Set the destination folder for uploaded files;
  },
  filename: function (req, file, cb) {
    const fileName = `${Date.now()}-${file.originalname}`;
    cb(null, fileName); // Set the filename for the uploaded file
  }
})

const upload = multer({ storage: storage });

router.get("/add-new", (req, res) => {
    return  res.render("addBlog", {
        user: req.user,
    }); // Render the 'addBlog' template when the /add-new route is accessed
});


router.get("/:id", async (req, res) => {
    const blog =  await Blog.findById(req.params.id).populate('createdBy'); // Fetch the blog by ID and populate the 'createdBy' field
    const comments = await Comment.find({ blogId: req.params.id }).populate('createdBy'); // Fetch comments for the blog and populate the 'createdBy' field
    return res.render("blog", {
        user: req.user,
        blog,
        comments,
    }); // Render the 'blog' template with the blog data when a specific blog ID is accessed
});

router.post('/comment/:blogId', async (req, res) => {
  await Comment.create({
        content: req.body.content,
        blogId: req.params.blogId,
        createdBy: req.user._id,
   });
   return res.redirect(`/blog/${req.params.blogId}`); // Redirect back to the blog page after adding the comment
});

router.post("/", upload.single('coverImage'), async (req, res) => {
    // Logic to handle new blog creation will go here
    const { title, body } = req.body;
    const blog = await Blog.create({
        body,
        title,
        createdBy: req.user._id,
        coverImageURL: `/uploads/${req.file.filename}`,
    });
    return res.redirect(`/blog/${blog._id}`); // Redirect to the newly created blog's page
});

module.exports = router;