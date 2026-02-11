import React, { useState } from "react";
import scss from "./Admin.module.scss";
import { useProduct } from "../../context/MainContext";
const Admin = () => {
  const { addProduct } = useProduct();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [img, setImg] = useState("");
  const handleClick = () => {
    const newTask = {
      name: name,
      price: price,
      img: img,
      id: Date.now(),
    };
    addProduct(newTask);
  };

  return (
    <div>
      <div className="container">
        <div className={scss.admin3}>
          <h1>CREATE PRODUCT</h1>
          <div className={scss.price}>
            <input
              onChange={(e) => setImg(e.target.value)}
              type="text"
              placeholder="choose file"
            />
          </div>
          <div className={scss.name}>
            <input
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="food name"
            />
            <br />
            <input
              onChange={(e) => setPrice(e.target.value)}
              type="text"
              placeholder="price"
            />
            <br />
            <button onClick={handleClick}>create</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
