import moment from "moment";
import { message, Table, Modal, Button } from "antd";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import PageTitle from "../components/PageTitle";
import { HideLoading, ShowLoading } from "../redux/alertsSlice";
import { axiosInstance } from "../helpers/axiosInstance";

function Bookings() {
    const [showPrintModal, setShowPrintModal] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [bookings, setBookings] = useState([]);
    const dispatch = useDispatch();

    const getBookings = async () => {
        try {
            dispatch(ShowLoading());

            const response = await axiosInstance.post(
                "/api/bookings/get-bookings-by-user-id",
                {}
            );

            dispatch(HideLoading());

            if (response.data.success) {
                setBookings(response.data.data);
            } else {
                message.error(response.data.message);
            }
        } catch (error) {
            dispatch(HideLoading());
            message.error(error.message);
        }
    };

    const columns = [
        {
            title: "Bus Name",
            dataIndex: "bus",
            render: (bus) => bus?.name || "N/A",
        },
        {
            title: "Bus Number",
            dataIndex: "bus",
            render: (bus) => bus?.number || "N/A",
        },
        {
            title: "From",
            dataIndex: "bus",
            render: (bus) => bus?.from || "N/A",
        },
        {
            title: "To",
            dataIndex: "bus",
            render: (bus) => bus?.to || "N/A",
        },
        {
            title: "Journey Date",
            dataIndex: "bus",
            render: (bus) =>
                bus?.journeyDate ? bus.journeyDate : "N/A",
        },
        {
            title: "Seats",
            dataIndex: "seats",
            render: (seats) => (seats ? seats.join(", ") : "N/A"),
        },
        {
            title: "Booked On",
            dataIndex: "createdAt",
            render: (date) =>
                date
                    ? moment(date).format("DD-MM-YYYY | hh:mm A")
                    : "N/A",
        },
        {
            title: "Actions",
            render: (text, record) => (
                <h1
                    className="text-md underline cursor-pointer"
                    onClick={() => {
                        setSelectedBooking(record);
                        setShowPrintModal(true);
                    }}
                >
                    Print Ticket
                </h1>
            ),
        },
    ];

    useEffect(() => {
        getBookings();
    }, []);

    // ✅ IMPROVED PRINT FUNCTION
    const handlePrint = () => {
        const printContents = document.getElementById("ticket").innerHTML;
        const originalContents = document.body.innerHTML;

        document.body.innerHTML = `
            <html>
                <head>
                    <title>Ticket</title>
                    <style>
                        body {
                            font-family: Arial, sans-serif;
                            padding: 20px;
                            text-align: center;
                        }

                        .ticket-container {
                            width: 400px;
                            margin: auto;
                            border: 2px solid #ddd;
                            border-radius: 12px;
                            overflow: hidden;
                            box-shadow: 0 0 10px rgba(0,0,0,0.2);
                        }

                        .ticket-header {
                            background: #f07c08;
                            color: white;
                            padding: 12px;
                            font-size: 20px;
                            font-weight: bold;
                        }

                        .ticket-body {
                            padding: 15px;
                            background: #ffffff;
                            text-align: left;
                        }

                        .ticket-footer {
                            background: #138808;
                            color: white;
                            padding: 10px;
                            font-weight: bold;
                        }

                        p {
                            margin: 6px 0;
                        }

                        hr {
                            margin: 10px 0;
                        }

                        @media print {
                            body {
                                -webkit-print-color-adjust: exact;
                                print-color-adjust: exact;
                            }
                        }
                    </style>
                </head>
                <body>
                    <div class="ticket-container">
                        ${printContents}
                    </div>
                </body>
            </html>
        `;

        window.print();
        document.body.innerHTML = originalContents;
        window.location.reload();
    };

    return (
        <div>
            <PageTitle title="My Bookings" />

            <Table
                columns={columns}
                dataSource={bookings}
                rowKey="_id"
            />

            {showPrintModal && (
                <Modal
                    title="Print Ticket"
                    open={showPrintModal}
                    onCancel={() => {
                        setShowPrintModal(false);
                        setSelectedBooking(null);
                    }}
                    footer={null}
                >
                    {selectedBooking && (
                        <>
                            <div
                                id="ticket"
                                style={{
                                    border: "2px solid #ddd",
                                    borderRadius: "10px",
                                    overflow: "hidden",
                                    fontFamily: "Arial",
                                }}
                            >
                                {/* Header */}
                                <div
                                    className="ticket-header"
                                    style={{
                                        background: "#f07c08",
                                        padding: "10px",
                                        textAlign: "center",
                                        color: "#fff",
                                    }}
                                >
                                    <h2 style={{ margin: 0 }}>
                                        {selectedBooking?.bus?.name || "Bus"}
                                    </h2>
                                </div>

                                {/* Body */}
                                <div
                                    className="ticket-body"
                                    style={{ padding: "15px", background: "#fff" }}
                                >
                                    <p>
                                        <b>Date:</b>{" "}
                                        {selectedBooking?.bus?.journeyDate || "N/A"}
                                    </p>

                                    <p><b>Bus No:</b> {selectedBooking?.bus?.number || "N/A"}</p>
                                    <p><b>From:</b> {selectedBooking?.bus?.from || "N/A"}</p>
                                    <p><b>To:</b> {selectedBooking?.bus?.to || "N/A"}</p>

                                    <p>
                                        <b>Departure Time:</b>{" "}
                                        {selectedBooking?.bus?.departureTime ||
                                            selectedBooking?.bus?.departure ||
                                            "N/A"}
                                    </p>

                                    <p>
                                        <b>Arrival Time:</b>{" "}
                                        {selectedBooking?.bus?.arrivalTime ||
                                            selectedBooking?.bus?.arrival ||
                                            "N/A"}
                                    </p>

                                    <hr />

                                    <p>
                                        <b>Seats:</b>{" "}
                                        {selectedBooking?.seats
                                            ? selectedBooking.seats.join(", ")
                                            : "N/A"}
                                    </p>

                                    <p>
                                        <b>Total Amount:</b> ₹{" "}
                                        {
                                            selectedBooking?.totalAmount ||
                                            selectedBooking?.price ||
                                            selectedBooking?.fare ||
                                            (selectedBooking?.bus?.fare ||
                                                selectedBooking?.bus?.price ||
                                                0) *
                                            (selectedBooking?.seats?.length || 0)
                                        }
                                    </p>
                                </div>

                                {/* Footer */}
                                <div
                                    className="ticket-footer"
                                    style={{
                                        background: "#138808",
                                        padding: "10px",
                                        textAlign: "center",
                                        color: "#fff",
                                    }}
                                >
                                    <p style={{ margin: 0 }}>
                                        Happy Journey
                                    </p>
                                </div>
                            </div>

                            <Button
                                type="primary"
                                style={{ marginTop: "15px", width: "100%" }}
                                onClick={handlePrint}
                            >
                                Print Ticket
                            </Button>
                        </>
                    )}
                </Modal>
            )}
        </div>
    );
}

export default Bookings;