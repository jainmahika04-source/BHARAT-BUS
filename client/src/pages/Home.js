import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { HideLoading, ShowLoading } from "../redux/alertsSlice";
import { axiosInstance } from "../helpers/axiosInstance";
import { message, Row, Col } from "antd";
import Bus from "../components/Bus";

function Home() {
    const dispatch = useDispatch();

    const [filters, setFilters] = useState({});
    const [buses, setBuses] = useState([]);

    const getBuses = async () => {
        try {
            dispatch(ShowLoading());

            const response = await axiosInstance.post("/api/buses/get-all-buses");

            dispatch(HideLoading());

            if (response.data.success) {
                setBuses(response.data.data);
            } else {
                message.error(response.data.message);
            }

        } catch (error) {
            dispatch(HideLoading());
            message.error(error.message);
        }
    };

    useEffect(() => {
        getBuses();
    }, []);

    // FILTERED BUSES
    const filteredBuses = buses
        .filter(bus => bus.status === "Yet To Start")
        .filter(bus =>
            bus.from?.toLowerCase().includes(filters.from?.toLowerCase() || "") &&
            bus.to?.toLowerCase().includes(filters.to?.toLowerCase() || "")
        );

    return (
        <div>
            <div>
                <h2 className="mb-2">Available Buses</h2>
            </div>

            <div className="my-3 card-sm">

                {/* 🔍 FILTER SECTION */}
                <Row gutter={[16, 16]} className="mb-3">
                    <Col lg={6} sm={24}>
                        <input
                            className="filter-input"
                            type="text"
                            placeholder="From"
                            value={filters.from || ""}
                            onChange={(e) =>
                                setFilters({ ...filters, from: e.target.value })
                            }
                        />
                    </Col>

                    <Col lg={6} sm={24}>
                        <input
                            className="filter-input"
                            type="text"
                            placeholder="To"
                            value={filters.to || ""}
                            onChange={(e) =>
                                setFilters({ ...filters, to: e.target.value })
                            }
                        />
                    </Col>

                    <Col lg={6} sm={24}>
                        <input
                            className="filter-input"
                            type="date"
                            value={filters.journeydate || ""}
                            onChange={(e) =>
                                setFilters({ ...filters, journeydate: e.target.value })
                            }
                        />
                    </Col>

                    <Col lg={6} sm={24} className="d-flex align-items-center">
                        <div className="d-flex gap-2">

                            {/* 🟠 FILTER BUTTON (Saffron) */}
                            <button
                                className="filter-btn"
                                style={{
                                    backgroundColor: "#ec7906",
                                    color: "white",
                                    border: "none",
                                    padding: "6px 15px",
                                    borderRadius: "5px",
                                    cursor: "pointer"
                                }}
                                onClick={getBuses}
                            >
                                Filter
                            </button>

                            {/* 🟢 CLEAR BUTTON (Green) */}
                            <button
                                className=""
                                style={{
                                    backgroundColor: "#0e7704",
                                    color: "white",
                                    border: "none",
                                    padding: "6px 15px",
                                    borderRadius: "5px",
                                    cursor: "pointer"
                                }}
                                onClick={() => setFilters({})}
                            >
                                Clear
                            </button>

                        </div>
                    </Col>
                </Row>

                {/* 🚌 BUS LIST */}
                <Row gutter={[15, 15]}>
                    {filteredBuses.map((bus) => (
                        <Col lg={12} xs={24} key={bus._id}>
                            <Bus bus={bus} />
                        </Col>
                    ))}
                </Row>

            </div>
        </div>
    );
}

export default Home;