const JWT = require("jsonwebtoken");

const secret = "Kumar@123"; // Secret key for signing JWTs

// Function to generate a JWT for a given user----->
function createTokenForUser(user) {
  const payload = {
    _id: user._id, // Include the user's ID in the payload
    email: user.email, // Include the user's email in the payload
    profileImageURL: user.profileImageURL, // Include the user's profile image URL in the payload
    role: user.role, // Include the user's role in the payload
  };

  const token = JWT.sign(payload, secret, { expiresIn: "1h" }); // Sign the JWT with the secret key and set it to expire in 1 hour
  return token; 
}

// Function to verify a given JWT----->
function validateToken(token) {
    const payload = JWT.verify(token, secret); // Verify the JWT using the secret key
    return payload; 
}

module.exports = {
  createTokenForUser,
  validateToken,
};