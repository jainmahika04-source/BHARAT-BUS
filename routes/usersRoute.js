const router = require("express").Router();
const User = require("../models/usersModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const authMiddleware = require("../middlewares/authMiddleware");

// REGISTER
router.post("/register", async (req, res) => {
    try {
        const existingUser = await User.findOne({ email: req.body.email });

        if (existingUser) {
            return res.status(400).send({
                message: "User already exists",
                success: false,
            });
        }

        const hashedPassword = await bcrypt.hash(req.body.password, 10);
        req.body.password = hashedPassword;

        req.body.isAdmin = false;
        req.body.isBlocked = false;

        const newUser = new User(req.body);
        await newUser.save();

        res.status(201).send({
            message: "User created successfully",
            success: true,
        });

    } catch (error) {
        res.status(500).send({
            message: error.message,
            success: false,
        });
    }
});

// LOGIN
router.post("/login", async (req, res) => {
    try {
        const userExists = await User.findOne({ email: req.body.email });

        if (!userExists) {
            return res.status(400).send({
                message: "User does not exist",
                success: false,
            });
        }

        if (userExists.isBlocked === true) {
            return res.status(403).send({
                message: "Your account is blocked. Contact admin.",
                success: false,
            });
        }

        const passwordMatch = await bcrypt.compare(
            req.body.password,
            userExists.password
        );

        if (!passwordMatch) {
            return res.status(400).send({
                message: "Incorrect password",
                success: false,
            });
        }

        const token = jwt.sign(
            { userId: userExists._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(200).send({
            message: "User logged in successfully",
            success: true,
            data: token,
        });

    } catch (error) {
        res.status(500).send({
            message: error.message,
            success: false,
        });
    }
});

// GET USER BY ID
router.post("/get-user-by-id", authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.body.userId).select("-password");

        res.status(200).send({
            message: "User fetched successfully",
            success: true,
            data: user,
        });
    } catch (error) {
        res.status(500).send({
            message: error.message,
            success: false,
        });
    }
});

// GET ALL USERS
router.get("/get-all-users", authMiddleware, async (req, res) => {
    try {
        const users = await User.find().select("-password");

        res.status(200).send({
            message: "Users fetched successfully",
            success: true,
            data: users,
        });
    } catch (error) {
        res.status(500).send({
            message: error.message,
            success: false,
        });
    }
});

// UPDATE USER PERMISSIONS
router.post("/update-user-permissions", authMiddleware, async (req, res) => {
    try {
        const { id, isAdmin, isBlocked } = req.body;  // ✅ CHANGED from userId to id

        const updateData = {};

        if (typeof isAdmin !== "undefined") {
            updateData.isAdmin = isAdmin;
        }

        if (typeof isBlocked !== "undefined") {
            updateData.isBlocked = isBlocked;
        }

        await User.findByIdAndUpdate(id, updateData);  // ✅ CHANGED from userId to id

        res.status(200).send({
            message: "User permissions updated successfully",
            success: true,
        });

    } catch (error) {
        res.status(500).send({
            message: error.message,
            success: false,
        });
    }
});

module.exports = router;