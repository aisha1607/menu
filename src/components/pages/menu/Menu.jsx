import React, { useEffect } from "react";
import { useProduct } from "../../context/MainContext";
import scss from "./Menu.module.scss";
const Menu = () => {
  const { readProduct, product, delProduct, addOrders } = useProduct();
  useEffect(() => {
    readProduct();
  }, []);
  return (
    <div className={scss.menu2}>
      {/* <h1>menu</h1> */}
      {product.map((item, idx) => (
        <div key={idx}>
          <div className={scss.menu}>
            <img src={item.img} alt="" />

            <h3>{item.name}</h3>
            <div className={scss.order}>
              <h4>{item.price}$</h4>

              <button onClick={() => addOrders({ ...item })}>to order</button>
              <button onClick={() => delProduct(item.id)}>delete</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Menu;
