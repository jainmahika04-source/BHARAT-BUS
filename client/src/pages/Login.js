import React from 'react';
import { Form, message } from 'antd';
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch } from "react-redux";
import { HideLoading, ShowLoading } from '../redux/alertsSlice';

function Login() {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const onFinish = async (values) => {
        try {
            dispatch(ShowLoading());
            const response = await axios.post("/api/users/login", values);
            dispatch(HideLoading());

            if (response.data.success) {
                message.success(response.data.message);
                localStorage.setItem("token", response.data.data);
                navigate("/");
            } else {
                message.error(response.data.message);
            }

        } catch (error) {
            dispatch(HideLoading());
            if (error.response?.data?.message) {
                message.error(error.response.data.message);
            } else {
                message.error("Something went wrong");
            }
        }
    };

    return (
        <div
            className='h-screen d-flex justify-content-center align-items-center'
            style={{
                background: 'linear-gradient(to bottom, #FF9933, white, #138808)'
            }}
        >
            <div
                className='w-400 card p-3'
                style={{
                    backgroundColor: 'rgba(255,255,255,0.95)',
                    borderRadius: '10px',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                }}
            >
                <h1 className="text-2xl" style={{ color: '#071272', fontWeight: 'bold' }}>
                    BHARAT-BUS LOGIN
                </h1>
                <hr style={{ borderColor: '#138808' }} />

                <Form layout="vertical" onFinish={onFinish}>

                    <b> <Form.Item
                        label="Email"
                        name="email"
                        rules={[{ required: true, message: "Please enter your email" }]}
                    >
                        <input type="text" style={{ borderRadius: '5px', padding: '6px' }} />
                    </Form.Item> </b>

                    <b> <Form.Item
                        label="Password"
                        name="password"
                        rules={[{ required: true, message: "Please enter your password" }]}
                    >
                        <input type="password" style={{ borderRadius: '5px', padding: '6px' }} />
                    </Form.Item></b>

                    <div className="d-flex justify-content-between align-items-center">
                        <b>  <Link to="/register" style={{ color: '#0000EE' }}>
                            Click Here To Register
                        </Link></b>
                        <button
                            className="primary-btn mt-2"
                            type="submit"
                            style={{
                                background: 'linear-gradient(to right, #FF9933, #138808)',
                                color: 'white',
                                border: 'none',
                                padding: '6px 12px',
                                borderRadius: '5px'
                            }}
                        >
                            Login
                        </button>
                    </div>

                </Form>
            </div>
        </div>
    );
}

export default Login;