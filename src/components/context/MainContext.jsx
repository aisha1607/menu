import React, { Children, createContext, useContext, useState } from "react";
const productContext = createContext();
export const useProduct = () => useContext(productContext);
// export const useOrder = () => useContext(orderContext);
const MainContext = ({ children }) => {
  const [product, setProduct] = useState([]);
  const [orders, setOrders] = useState([]);
  function addProduct(newProduct) {
    let data = JSON.parse(localStorage.getItem("p")) || [];
    data.push(newProduct);
    localStorage.setItem("p", JSON.stringify(data));
    readProduct();
  }
  function readProduct() {
    let data = JSON.parse(localStorage.getItem("p")) || [];
    setProduct(data);
  }
  function delProduct(id) {
    let data = JSON.parse(localStorage.getItem("p")) || [];
    data = data.filter((item) => item.id !== id);
    localStorage.setItem("p", JSON.stringify(data));
    readProduct();
  }

  function addOrders(newOrders) {
    let data = JSON.parse(localStorage.getItem("orders")) || [];
    data.push(newOrders);
    localStorage.setItem("orders", JSON.stringify(data));
    readOrders();
  }
  function readOrders() {
    let data = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(data);
  }
  function delOrders(id) {
    let data = JSON.parse(localStorage.getItem("orders")) || [];
    data = orders.filter((item) => item.id !== id);
    localStorage.setItem("orders", JSON.stringify(data));
    readOrders();
  }
  const values = {
    addProduct,
    // setProduct,
    readProduct,
    delProduct,
    product,
    addOrders,
    readOrders,
    delOrders,
    orders,
  };

  return (
    <productContext.Provider value={values}>{children}</productContext.Provider>
  );
};

export default MainContext;
