const { createHmac, randomBytes } = require("node:crypto"); // Import the createHmac function from the crypto module and randomBytes for generating salts
const { Schema, model } = require("mongoose");

const { createTokenForUser } = require("../services/auth"); // Import the createTokenForUser function from the auth service

const userSchema = new Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    salt: {
      // Field to store the salt for password hashing
      type: String,
    },
    password: {
      type: String,
      required: true,
    },
    profileImageURL: {
      type: String,
      default: "/images/default.png", // Default to an empty string if no profile image URL is provided
    },
    role: {
      type: String,
      enum: ["USER", "ADMIN"], // Role can be either 'user' or 'admin'
      default: "USER",
    },
  },
  { timestamps: true } // Automatically manage createdAt and updatedAt fields
);


// Pre-save hook to perform actions before saving a user----->
userSchema.pre("save", function (next) {
  
  const user = this;

  if (!user.isModified("password")) return //next(); // If the password field is not modified, skip further processing

  // Here you can add logic to hash the password before saving
  // For example, using crypto hash nodejs to hash the password with the salt

  const salt = randomBytes(16).toString("hex"); // Generate a random salt

  const hashedPassword = createHmac("sha256", salt) // Hash the password using HMAC with SHA-256 algorithm
    .update(user.password) // Update the HMAC with the user's password
    .digest("hex"); // Get the hexadecimal representation of the hash

  this.salt = salt; // Set the generated salt
  this.password = hashedPassword; // Set the hashed password

  //next(); // Proceed to the next middleware or save operation
});



// Static method to match a provided password with the stored hashed password----->

userSchema.static('matchPasswordAndGenerateToken', async function(email, password) {    

  const user = await this.findOne({ email });   // Find the user by email
  if (!user) {
    throw new Error("User not found");
  } 
  const salt = user.salt;             // Retrieve the stored salt
  const hashedPassword = user.password;// Retrieve the stored hashed password

  const userProvideHash = createHmac("sha256", salt) // Hash the provided password using the stored salt
    .update(password)
    .digest("hex");

    if (userProvideHash !== hashedPassword) {
      throw new Error("Password does not match");
    }
    
  //return user;  // Return the user if the password matches

  const token = createTokenForUser(user); // Generate a JWT for the authenticated user
  return token;
});

const User = model("User", userSchema);

module.exports = User;
