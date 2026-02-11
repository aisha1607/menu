import React from "react";
import { Link, Route, Routes } from "react-router-dom";
import Menu from "../pages/menu/Menu";
import Order from "../pages/order/Order";
import Admin from "../pages/admin/Admin";

const MainRoutes = () => {
  const routes = [
    {
      link: "/",
      element: <Menu />,
    },
    {
      link: "/order",
      element: <Order />,
    },
    {
      link: "/admin",
      element: <Admin />,
    },
  ];
  return (
    <div>
      <Routes>
        {routes.map((item) => (
          <Route path={item.link} element={item.element} />
        ))}
      </Routes>
    </div>
  );
};

export default MainRoutes;
