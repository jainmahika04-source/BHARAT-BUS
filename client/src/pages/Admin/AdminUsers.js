import { message, Table } from "antd";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import PageTitle from "../../components/PageTitle";
import { HideLoading, ShowLoading } from "../../redux/alertsSlice";
import { axiosInstance } from "../../helpers/axiosInstance";

function AdminUsers() {
    const dispatch = useDispatch();
    const [users, setUsers] = useState([]);

    // GET USERS
    const getUsers = async () => {
        try {
            dispatch(ShowLoading());

            const response = await axiosInstance.get("/api/users/get-all-users");

            dispatch(HideLoading());

            if (response.data.success) {
                setUsers(response.data.data);
            } else {
                message.error(response.data.message);
            }
        } catch (error) {
            dispatch(HideLoading());
            message.error(error.message);
        }
    };

    // UPDATE USER PERMISSIONS
    const updateUserPermissions = async (user, action) => {
        try {
            let payload = {};

            if (action === "make-admin") {
                payload = {
                    id: user._id,  // ✅ CHANGED from userId to id
                    isAdmin: true,
                };
            } else if (action === "remove-admin") {
                payload = {
                    id: user._id,  // ✅ CHANGED from userId to id
                    isAdmin: false,
                };
            } else if (action === "block") {
                payload = {
                    id: user._id,  // ✅ CHANGED from userId to id
                    isBlocked: true,
                };
            } else if (action === "unblock") {
                payload = {
                    id: user._id,  // ✅ CHANGED from userId to id
                    isBlocked: false,
                };
            }

            dispatch(ShowLoading());

            const response = await axiosInstance.post(
                "/api/users/update-user-permissions",
                payload
            );

            dispatch(HideLoading());

            if (response.data.success) {
                message.success(response.data.message);
                getUsers();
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
            title: "Email",
            dataIndex: "email",
        },
        {
            title: "Status",
            dataIndex: "",
            render: (data) => {
                return data.isBlocked ? "Blocked" : "Active";
            },
        },
        {
            title: "Role",
            dataIndex: "",
            render: (data) => {
                if (data?.isAdmin) {
                    return "Admin";
                } else {
                    return "User";
                }
            },
        },
        {
            title: "Action",
            dataIndex: "action",
            render: (action, record) => (
                <div className="d-flex gap-3">

                    {record?.isBlocked && (
                        <p
                            className="underline"
                            onClick={() => updateUserPermissions(record, "unblock")}
                        >
                            UnBlock
                        </p>
                    )}

                    {!record?.isBlocked && !record?.isAdmin && (
                        <p
                            className="underline"
                            onClick={() => updateUserPermissions(record, "block")}
                        >
                            Block
                        </p>
                    )}

                    {record?.isAdmin && (
                        <p
                            className="underline"
                            onClick={() => updateUserPermissions(record, "remove-admin")}
                        >
                            Remove Admin
                        </p>
                    )}

                    {!record?.isAdmin && (
                        <p
                            className="underline"
                            onClick={() => updateUserPermissions(record, "make-admin")}
                        >
                            Make Admin
                        </p>
                    )}

                </div>
            ),
        },
    ];

    useEffect(() => {
        getUsers();
    }, []);

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center">
                <PageTitle title="Users" />
            </div>

            <Table
                columns={columns}
                dataSource={users}
                rowKey="_id"
            />
        </div>
    );
}

export default AdminUsers;