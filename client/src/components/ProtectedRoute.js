import { message } from "antd";
import axios from "axios";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { SetUser } from "../redux/usersSlice";
import { ShowLoading, HideLoading } from "../redux/alertsSlice";
import DefaultLayout from "./DefaultLayout";

function ProtectedRoute({ children }) {

    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.users);
    const navigate = useNavigate();

    const validateToken = async () => {
        try {

            dispatch(ShowLoading());

            const token = localStorage.getItem("token");

            if (!token) {
                navigate("/login");
                return;
            }

            const response = await axios.post(
                "/api/users/get-user-by-id",
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            dispatch(HideLoading());

            if (response.data.success) {
                dispatch(SetUser(response.data.data));
            } else {
                localStorage.removeItem("token");
                navigate("/login");
            }

        } catch (error) {

            dispatch(HideLoading());
            localStorage.removeItem("token");
            message.error("Session expired. Please login again.");
            navigate("/login");

        }
    };

    useEffect(() => {

        if (!user) {
            validateToken();
        }

    }, []);

    return (
        <>
            {user && <DefaultLayout>{children}</DefaultLayout>}
        </>
    );
}

export default ProtectedRoute;