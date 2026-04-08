import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { HideLoading, ShowLoading } from "../redux/alertsSlice";
import { axiosInstance } from "../helpers/axiosInstance";
import { message, Row, Col } from "antd";
import { useParams, useNavigate } from "react-router-dom";
import SeatSelection from "../components/SeatSelection";
import moment from "moment";
import "../resources/bus.css";
import StripeCheckout from "react-stripe-checkout";

function BookNow() {
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [bus, setBus] = useState(null);
    const params = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const getBus = async () => {
        try {
            dispatch(ShowLoading());
            const response = await axiosInstance.post("/api/buses/get-bus-by-id", { _id: params.id });
            if (response.data.success) setBus(response.data.data);
            else message.error(response.data.message);
        } catch (error) {
            message.error(error.message);
        } finally {
            dispatch(HideLoading());
        }
    };

    const onToken = async (token) => {
        try {
            if (!bus || selectedSeats.length === 0) {
                message.error("Please select at least one seat");
                return;
            }

            dispatch(ShowLoading());

            const paymentResponse = await axiosInstance.post("/api/bookings/make-payment", {
                token,
                amount: selectedSeats.length * bus.fare,
            });

            if (!paymentResponse.data.success) throw new Error(paymentResponse.data.message);

            const bookingResponse = await axiosInstance.post("/api/bookings/book-seat", {
                bus: bus._id,
                seats: selectedSeats,
                transactionId: paymentResponse.data.data.transactionId,
            });

            dispatch(HideLoading());

            if (bookingResponse.data.success) {
                message.success("Booking Successful 🎉");
                setSelectedSeats([]);
                navigate("/bookings");
            } else {
                message.error(bookingResponse.data.message);
            }
        } catch (error) {
            dispatch(HideLoading());
            message.error(error.message);
        }
    };

    useEffect(() => {
        getBus();
    }, [params.id]);

    return (
        <div className="book-container" style={{ padding: "30px" }}>
            {bus && (
                <Row gutter={[30, 30]}>

                    {/* LEFT PANEL */}
                    <Col lg={12} xs={24}>
                        <div style={{
                            background: "#ffffff",
                            padding: "20px",
                            borderRadius: "10px",
                            boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
                        }}>

                            <h2 style={{ fontSize: "40px", fontWeight: "600", marginBottom: "5px" }}>{bus.name}</h2>
                            <p style={{ color: "gray", marginBottom: "15px" }}>{bus.from} → {bus.to}</p>

                            <hr />

                            <div style={{ lineHeight: "30px", fontSize: "20px" }}>
                                <p><b>Journey Date:</b> {moment(bus.journeydate).format("DD-MM-YYYY")}</p>
                                <p><b>Fare:</b> ₹ {bus.fare}</p>
                                <p><b>Departure:</b> {bus.departure}</p>
                                <p><b>Arrival:</b> {bus.arrival}</p>
                                <p><b>Total Seats:</b> {bus.capacity}</p>
                                <p><b>Seats Left:</b> {bus.capacity - bus.seatsBooked.length}</p>
                            </div>

                            <hr />

                            <div style={{ marginTop: "28px", fontSize: "30px" }}>
                                <p><b>Selected Seats:</b> {selectedSeats.join(", ") || "None"}</p>
                                <p style={{ fontSize: "30px", fontWeight: "600" }}>
                                    Total: ₹ {bus.fare * selectedSeats.length}
                                </p>
                            </div>

                            <StripeCheckout
                                billingAddress
                                token={onToken}
                                amount={bus.fare * selectedSeats.length * 100}
                                currency="INR"
                                stripeKey="pk_test_51TElVK1oNKCA4wuy51ZoY2nyOYrlY11gMP1YN4t8kDirCRazmHA9OtrBAeIrQ48HNdaYnfItAyr0jj7sEcPfzXw2008NZVxJNS"
                            >
                                <button
                                    className="btn btn-primary"
                                    disabled={selectedSeats.length === 0}
                                    style={{
                                        marginTop: "15px",
                                        width: "100%",
                                        padding: "10px",
                                        fontSize: "20px",
                                        borderRadius: "6px"
                                    }}
                                >
                                    Book Now
                                </button>
                            </StripeCheckout>
                        </div>
                    </Col>

                    {/* RIGHT PANEL */}
                    <Col lg={12} xs={24}>
                        <div style={{
                            background: "#ffffff",
                            padding: "20px",
                            borderRadius: "10px",
                            boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
                        }}>
                            <h3 style={{ marginBottom: "15px", fontWeight: "600" }}>Select Your Seats</h3>

                            <SeatSelection
                                selectedSeats={selectedSeats}
                                setSelectedSeats={setSelectedSeats}
                                bus={bus}
                            />
                        </div>
                    </Col>
                </Row>
            )}
        </div>
    );
}

export default BookNow;