import React from "react";
import moment from "moment";
import { useNavigate } from "react-router-dom";

function Bus({ bus }) {

    const navigate = useNavigate();

    return (
        <div className="card p-3">

            <h2 className="text-lg font-bold">{bus.name}</h2>

            <hr />

            {/* FROM - TO - FARE */}
            <div className="d-flex justify-content-between mt-2">

                <div>
                    <p className="text-sm text-gray-500">From</p>
                    <p className="text-md"> {bus.from}</p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">To</p>
                    <p className="text-md">{bus.to}</p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">Fare</p>
                    <p className="text-md">₹ {bus.fare}</p>
                </div>

            </div>

            {/* DATE - BUS NUMBER */}
            <div className="d-flex justify-content-between mt-3">

                <div>
                    <p className="text-sm">Journey Date</p>
                    <p className="text-sm">{bus.journeyDate}</p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">Bus Number</p>
                    <p className="text-md">{bus.number}</p>
                </div>

            </div>

            <hr />

            <div className="d-flex justify-content-end mt-2">
                <button
                    className="secondary-btn"
                    onClick={() => navigate(`/book-now/${bus._id}`)}
                >
                    Book Now
                </button>
            </div>

        </div>
    );
}

export default Bus;