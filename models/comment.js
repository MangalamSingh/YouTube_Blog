const { Schema, model } = require('mongoose');
const { create } = require('./user');

const commentSchema = new Schema({
    content: {
        type: String,
        required: true, 
    },
    blogId: {
        type: Schema.Types.ObjectId,
        ref: 'Blog', // Reference to the Blog model 
    },
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: 'User', // Reference to the User model 
    },
},{ timestamps: true } // Automatically manage createdAt and updatedAt fields
);

const Comment = model('Comment', commentSchema);
module.exports = Comment;