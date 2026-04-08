import React, { useState } from "react";
import "../resources/layout.css";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function DefaultLayout({ children }) {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const { user } = useSelector((state) => state.users);

  // Prevent crash when user is not loaded yet
  if (!user) {
    return null;
  }

  const adminMenu = [
    { name: "Home", path: "/", icon: "ri-home-9-fill" },
    { name: "Buses", path: "/admin/buses", icon: "ri-bus-wifi-fill" },
    { name: "Users", path: "/admin/users", icon: "ri-user-3-fill" },
    { name: "Bookings", path: "/admin/bookings", icon: "ri-file-list-2-fill" },
    { name: "Logout", path: "/logout", icon: "ri-logout-circle-fill" },
  ];

  const userMenu = [
    { name: "Home", path: "/", icon: "ri-home-9-fill" },
    { name: "Bookings", path: "/bookings", icon: "ri-file-list-2-fill" },
    { name: "Profile", path: "/profile", icon: "ri-user-3-fill" },
    { name: "Logout", path: "/logout", icon: "ri-logout-circle-fill" },
  ];

  // Decide menu based on role
  const menuToBeRendered = user.isAdmin ? adminMenu : userMenu;

  // Active route logic
  let activeRoute = window.location.pathname;

  if (activeRoute.includes("book-now")) {
    activeRoute = "/";
  }

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  const handleMenuClick = (item) => {
    if (item.path === "/logout") {
      localStorage.removeItem("token");
      navigate("/login");
    } else {
      navigate(item.path);
    }
  };

  return (
    <div className="layout-parent">

      {/* Sidebar */}
      <div className={collapsed ? "sidebar collapsed" : "sidebar"}>

        <div className="sidebar-header">
          <h1 className="logo">BB</h1>
          <h1 className="role">
            {user?.name} <br />
            Role : {user?.isAdmin ? "Admin" : "User"}
          </h1>
        </div>

        <div className="logo">
          {!collapsed && <span>BHARAT BUS</span>}
        </div>

        <div className="chakra"></div>

        <div className="menu">
          {menuToBeRendered.map((item, index) => (
            <div
              className={`menu-item ${activeRoute === item.path ? "active-menu-item" : ""
                }`}
              key={index}
              onClick={() => handleMenuClick(item)}
            >
              <i className={item.icon}></i>
              {!collapsed && <span>{item.name}</span>}
            </div>
          ))}
        </div>

      </div>

      {/* Body */}
      <div className="body">

        {/* Header */}
        <div className="header">

          {collapsed ? (
            <i
              className="ri-menu-search-fill"
              onClick={toggleSidebar}
              style={{ cursor: "pointer" }}
            ></i>
          ) : (
            <i
              className="ri-close-circle-fill"
              onClick={toggleSidebar}
              style={{ cursor: "pointer" }}
            ></i>
          )}

        </div>

        {/* Content */}
        <div className="content">{children}</div>

      </div>

    </div>
  );
}

export default DefaultLayout;