const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");

const Blog = require("./models/blog");


//register routes
const userRoutes = require("./routes/user");
const blogRoute = require("./routes/blog");

const { checkForAuthenticationCookie } = require("./middlewares/authentication");

const app = express(); // Create an instance of an Express application
const PORT = 5000; // Define the port number

//connect to mongodb using Mongoose and also create a database named 'blogify' if it doesn't exist
mongoose.connect("mongodb://localhost:27017/blogify").then(() => {
  console.log("Connected to MongoDB");
});

app.set("view engine", "ejs"); // Set EJS as the templating engine
app.set("views", path.resolve("./views")); // Set the directory for EJS templates

// Middleware to parse URL-encoded bodies (as sent by HTML forms)
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser()); // Middleware to parse cookies from incoming requests
app.use(checkForAuthenticationCookie("token")); // Middleware to check for authentication cookie
app.use(express.static(path.resolve("./public"))); // Serve static files from the 'public/uploads' directory

// Define a route for the root URL

app.get("/", async(req, res) => {
  const allBlogs = await Blog.find({});  //.populate('createdBy').sort({ createdAt: -1 });
  res.render("home", {
    user: req.user, // Pass the authenticated user (if any) to the template
    blogs: allBlogs,
  }); 
});// Render the 'home' template when the root URL is accessed

// Use the user routes for any path starting with /user 
app.use("/user", userRoutes);
app.use("/blog", blogRoute);


// Start the server and listen on the defined port
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
