import { Row, Col } from 'antd';
import React from 'react';
import '../resources/bus.css';

function SeatSelection({
    selectedSeats,
    setSelectedSeats,
    bus
}) {
    const capacity = bus.capacity;

    const handleSeatClick = (seatNumber) => {
        // ❌ Do nothing if already booked
        if (bus.seatsBooked.includes(seatNumber)) return;

        if (selectedSeats.includes(seatNumber)) {
            setSelectedSeats(
                selectedSeats.filter((s) => s !== seatNumber)
            );
        } else {
            setSelectedSeats([...selectedSeats, seatNumber]);
        }
    };

    return (
        <div className="mx-5">
            <div className="bus-container">
                <Row gutter={[10, 10]}>
                    {Array.from(Array(capacity).keys()).map((seat) => {
                        const seatNumber = seat + 1;

                        let seatClass = "seat";

                        // Booked seats
                        if (bus.seatsBooked.includes(seatNumber)) {
                            seatClass += " booked";
                        }
                        // Selected seats
                        else if (selectedSeats.includes(seatNumber)) {
                            seatClass += " selected";
                        }

                        return (
                            <Col span={6} key={seatNumber}>
                                <div
                                    className={seatClass}
                                    onClick={() => handleSeatClick(seatNumber)}
                                >
                                    {seatNumber}
                                </div>
                            </Col>
                        );
                    })}
                </Row>
            </div>
        </div>
    );
}

export default SeatSelection;