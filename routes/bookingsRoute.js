const router = require("express").Router();
const Booking = require("../models/bookingsModel");
const Bus = require("../models/busModel");
const User = require("../models/usersModel"); // ✅ IMPORTANT (register model)
const authMiddleware = require("../middlewares/authMiddleware");
const stripe = require("stripe")(process.env.stripe_key);
const { v4: uuidv4 } = require("uuid");

// ================== BOOK SEAT ==================
router.post("/book-seat", authMiddleware, async (req, res) => {
    try {
        const { bus: busId, seats, userId, transactionId } = req.body;

        if (!busId || !seats || seats.length === 0 || !userId) {
            return res.status(400).send({
                message: "Invalid booking data",
                success: false,
            });
        }

        const bus = await Bus.findById(busId);

        if (!bus) {
            return res.status(404).send({
                message: "Bus not found",
                success: false,
            });
        }

        if (!bus.seatsBooked) {
            bus.seatsBooked = [];
        }

        const alreadyBookedSeats = seats.filter(seat =>
            bus.seatsBooked.includes(seat)
        );

        if (alreadyBookedSeats.length > 0) {
            return res.status(400).send({
                message: `Seats already booked: ${alreadyBookedSeats.join(", ")}`,
                success: false,
            });
        }

        const newBooking = new Booking({
            bus: busId,
            seats,
            user: userId,
            transactionId,
        });

        await newBooking.save();

        bus.seatsBooked = [...bus.seatsBooked, ...seats];
        await bus.save();

        return res.status(200).send({
            message: "Booking successful",
            success: true,
            data: newBooking,
        });

    } catch (error) {
        console.error("BOOK SEAT ERROR:", error);
        return res.status(500).send({
            message: "Booking failed",
            success: false,
            data: error.message,
        });
    }
});


// ================== MAKE PAYMENT ==================
router.post("/make-payment", authMiddleware, async (req, res) => {
    try {
        const { token, amount } = req.body;

        if (!token || !amount) {
            return res.status(400).send({
                message: "Invalid payment data",
                success: false,
            });
        }

        const customer = await stripe.customers.create({
            email: token.email,
            source: token.id,
        });

        const payment = await stripe.charges.create(
            {
                amount: amount * 100,
                currency: "inr",
                customer: customer.id,
                receipt_email: token.email,
            },
            {
                idempotencyKey: uuidv4(),
            }
        );

        return res.status(200).send({
            message: "Payment successful",
            success: true,
            data: {
                transactionId: payment.id,
            },
        });

    } catch (error) {
        console.error("PAYMENT ERROR:", error);
        return res.status(500).send({
            message: "Payment failed",
            success: false,
            data: error.message,
        });
    }
});


// ================== GET BOOKINGS ==================
router.post("/get-bookings-by-user-id", authMiddleware, async (req, res) => {
    try {
        const { userId } = req.body;

        if (!userId) {
            return res.status(400).send({
                message: "User ID is required",
                success: false,
            });
        }

        const bookings = await Booking.find({ user: userId })
            .populate("bus")
            .populate("user"); // ✅ Now works perfectly

        return res.status(200).send({
            message: "Bookings fetched successfully",
            data: bookings,
            success: true,
        });

    } catch (error) {
        console.error("FETCH BOOKINGS ERROR:", error);
        return res.status(500).send({
            message: "Bookings fetch failed",
            success: false,
            data: error.message,
        });
    }
});

module.exports = router;