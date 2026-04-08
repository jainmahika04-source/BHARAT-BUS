const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).send({
                message: "No token provided",
                success: false,
            });
        }

        // Get token from "Bearer <token>"
        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // FIX: Ensure req.body is an object before setting userId
        // This prevents the "Cannot set properties of undefined" error
        req.body = req.body || {};
        req.body.userId = decoded.userId;

        next();

    } catch (error) {
        console.log("JWT Error:", error.message);
        return res.status(401).send({
            message: "Auth failed",
            success: false,
        });
    }
};
