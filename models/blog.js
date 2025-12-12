const { Schema, model } = require("mongoose");
const { create } = require("./user");

const blogSchema = new Schema({

    title: {
        type: String,   
        required: true,
    },
    body: {
        type: String,
        required: true,
    },
    coverImageURL: {
        type: String,
        required: false,
    },
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: "User",  // Reference to the User model
        required: true,
    },
}, 
{ timestamps: true } // Automatically manage createdAt and updatedAt fields
);

const Blog = model("blog", blogSchema);

module.exports = Blog;
