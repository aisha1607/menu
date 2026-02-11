import React from "react";
import Header from "./components/header/Header";
import Admin from "./components/pages/admin/Admin";
import MainRoutes from "./components/router/MainRoutes";
import Menu from "./components/pages/menu/Menu";
import Order from "./components/pages/order/Order";

const App = () => {
  return (
    <div>
      <Header />
      <MainRoutes />
      {/* <Admin /> */}
      {/* <Menu /> */}
      {/* {<Order />} */}
    </div>
  );
};

export default App;
