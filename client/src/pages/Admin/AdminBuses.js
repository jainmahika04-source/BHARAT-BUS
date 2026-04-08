import { message, Table } from "antd";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import PageTitle from "../../components/PageTitle";
import BusForm from "../../components/BusForm";
import { HideLoading, ShowLoading } from "../../redux/alertsSlice";
import { axiosInstance } from "../../helpers/axiosInstance";

function AdminBuses() {

  const dispatch = useDispatch();

  const [showBusForm, setShowBusForm] = useState(false);
  const [buses, setBuses] = useState([]);
  const [selectedBus, setSelectedBus] = useState(null);

  // GET ALL BUSES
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

  // DELETE BUS
  const deleteBus = async (id) => {
    try {

      dispatch(ShowLoading());

      const response = await axiosInstance.post("/api/buses/delete-bus", {
        _id: id,
      });

      dispatch(HideLoading());

      if (response.data.success) {
        message.success(response.data.message);
        getBuses();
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
      title: "Name",
      dataIndex: "name",
    },
    {
      title: "Number",
      dataIndex: "number",
    },
    {
      title: "From",
      dataIndex: "from",
    },
    {
      title: "To",
      dataIndex: "to",
    },
    {
      title: "Journey Date",
      dataIndex: "journeyDate",
    },
    {
      title: "Status",
      dataIndex: "status",
    },
    {
      title: "Action",
      render: (_, record) => (
        <div className="d-flex gap-3">

          <i
            className="ri-delete-bin-2-fill"
            style={{ cursor: "pointer", color: "red" }}
            onClick={() => deleteBus(record._id)}
          ></i>

          <i
            className="ri-edit-fill"
            style={{ cursor: "pointer", color: "green" }}
            onClick={() => {
              setSelectedBus(record);
              setShowBusForm(true);
            }}
          ></i>

        </div>
      ),
    },
  ];

  useEffect(() => {
    getBuses();
  }, []);

  return (
    <div>

      <div className="d-flex justify-content-between align-items-center">

        <PageTitle title="Buses" />

        <button
          className="secondary-btn"
          onClick={() => {
            setSelectedBus(null);
            setShowBusForm(true);
          }}
        >
          Add Bus
        </button>

      </div>

      <Table
        columns={columns}
        dataSource={buses}
        rowKey="_id"
      />

      {showBusForm && (
        <BusForm
          showBusForm={showBusForm}
          setShowBusForm={setShowBusForm}
          type={selectedBus ? "edit" : "add"}
          selectedBus={selectedBus}
          setSelectedBus={setSelectedBus}
          getData={getBuses}
        />
      )}

    </div>
  );
}

export default AdminBuses;