const { validateToken } = require("../services/auth"); // Import the validateToken function from the auth service

// Middleware function to authenticate requests----->
function checkForAuthenticationCookie(cookieName) {
    return (req, res, next) => {
        const tokenCookieValue = req.cookies[cookieName]; // Get the token from cookies
        if (!tokenCookieValue) {
            return next(); // If no token is found, proceed to the next middleware
        }
        try {
            const userPayload = validateToken(tokenCookieValue); // Validate the token
            req.user = userPayload; // Attach the payload to the request object
        } catch (error) {
           
        }
        return next(); // Proceed to the next middleware
    };
}

module.exports = {
    checkForAuthenticationCookie,
};