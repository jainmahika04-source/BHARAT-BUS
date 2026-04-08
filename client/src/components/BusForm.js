import React from "react";
import { Col, Form, Modal, Row, message, Input, DatePicker } from "antd";
import { axiosInstance } from "../helpers/axiosInstance";
import { useDispatch } from "react-redux";
import { HideLoading, ShowLoading } from "../redux/alertsSlice";
import moment from "moment";

function BusForm({ showBusForm, setShowBusForm, type = "add", getData, selectedBus, setSelectedBus }) {

  const dispatch = useDispatch();

  const onFinish = async (values) => {
    try {

      dispatch(ShowLoading());
      let response = null;

      if (type === "add") {
        response = await axiosInstance.post("/api/buses/add-bus", {
          ...values,
          journeyDate: values.journeyDate.format("DD-MM-YYYY"),
        });

      } else {

        response = await axiosInstance.post("/api/buses/update-bus", {
          ...values,
          _id: selectedBus._id,
          journeyDate: values.journeyDate.format("DD-MM-YYYY"),
        });

      }

      dispatch(HideLoading());

      if (response?.data?.success) {

        message.success(response.data.message);
        setShowBusForm(false);

        if (getData) {
          getData();
        }

        if (setSelectedBus) {
          setSelectedBus(null);
        }

      } else {
        message.error(response?.data?.message);
      }

    } catch (error) {

      dispatch(HideLoading());
      message.error(error.message);

    }
  };
  return (
    <Modal
      width={800}
      title={type === "add" ? "Add Bus" : "Update Bus"}
      open={showBusForm}
      onCancel={() => {
        setSelectedBus(null);
        setShowBusForm(false)
      }}
      footer={null}
    >

      <Form
        layout="vertical"
        onFinish={onFinish}
        initialValues={{
          ...selectedBus,
          journeyDate: selectedBus?.journeyDate
            ? moment(selectedBus.journeyDate, "DD-MM-YYYY")
            : null
        }}
      >

        <Row gutter={[10, 10]}>

          <Col lg={24} xs={24}>
            <Form.Item
              label="Bus Name"
              name="name"
              rules={[{ required: true, message: "Enter bus name" }]}
            >
              <Input placeholder="Enter bus name" />
            </Form.Item>
          </Col>

          <Col lg={12} xs={24}>
            <Form.Item
              label="Bus Number"
              name="number"
              rules={[{ required: true, message: "Enter bus number" }]}
            >
              <Input placeholder="RJ27 1234" />
            </Form.Item>
          </Col>

          <Col lg={12} xs={24}>
            <Form.Item
              label="Capacity"
              name="capacity"
              rules={[{ required: true, message: "Enter capacity" }]}
            >
              <Input type="number" placeholder="40" />
            </Form.Item>
          </Col>

          <Col lg={12} xs={24}>
            <Form.Item
              label="From"
              name="from"
              rules={[{ required: true, message: "Enter departure city" }]}
            >
              <Input placeholder="Udaipur" />
            </Form.Item>
          </Col>

          <Col lg={12} xs={24}>
            <Form.Item
              label="To"
              name="to"
              rules={[{ required: true, message: "Enter destination city" }]}
            >
              <Input placeholder="Jaipur" />
            </Form.Item>
          </Col>

          <Col lg={8} xs={24}>
            <Form.Item
              label="Journey Date"
              name="journeyDate"
              rules={[{ required: true, message: "Select journey date" }]}
            >
              <DatePicker
                format="DD-MM-YYYY"
                style={{ width: "100%" }}
              />
            </Form.Item>
          </Col>

          <Col lg={8} xs={24}>
            <Form.Item
              label="Departure Time"
              name="departure"
              rules={[{ required: true, message: "Enter departure time" }]}
            >
              <Input type="time" />
            </Form.Item>
          </Col>

          <Col lg={8} xs={24}>
            <Form.Item
              label="Arrival Time"
              name="arrival"
              rules={[{ required: true, message: "Enter arrival time" }]}
            >
              <Input type="time" />
            </Form.Item>
          </Col>

          <Col lg={12} xs={24}>
            <Form.Item
              label="Bus Type"
              name="type"
              rules={[{ required: true, message: "Enter bus type" }]}>
              <select name="" id="">
                <option value="AC">AC</option>
                <option value="Non-AC">Non-AC</option>
                <option value="Sleeper-AC">Sleeper-AC</option>
                <option value="sleeper Non-AC">Non-AC sleeper</option>

              </select>
            </Form.Item>
          </Col>

          <Col lg={12} xs={24}>
            <Form.Item
              label="Fare"
              name="fare"
              rules={[{ required: true, message: "Enter ticket fare" }]}
            >
              <Input type="number" placeholder="500" />
            </Form.Item>
          </Col>

          <Col lg={12} xs={24}>
            <Form.Item
              label="Status"
              name="status">
              <select name="" id="">
                <option value="Yet To Start">Yet To Start</option>
                <option value="Running">Running</option>
                <option value="Completed">Completed</option>
              </select>
            </Form.Item>
          </Col>
        </Row>

        <div className="d-flex justify-content-end">
          <button className="secondary-btn" type="submit">
            Save Bus
          </button>
        </div>

      </Form>

    </Modal>

  );
}

export default BusForm;