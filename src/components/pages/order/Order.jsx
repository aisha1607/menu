// import React from "react";
import React, { useEffect, useState } from "react";
import scss from "./Order.module.scss";
import { useProduct } from "../../context/MainContext";

const Order = () => {
  const { delOrders, readOrders, orders } = useProduct();

  const [count, setCount] = useState(1);

  useEffect(() => {
    readOrders();
  }, []);
  return (
    <div className={scss.menu2}>
      {orders.map((item, idx) => (
        <div key={idx}>
          <div className={scss.menu}>
            <img src={item.img} alt="" />
            <div className={scss.order}>
              <h2>{item.name}</h2>
              <h4>{item.price * count}$</h4>
            </div>
            <div className={scss.plus}>
              <div className={scss.plus1}>
                <button onClick={() => delOrders(item.id)}>delete order</button>
              </div>

              <div className={scss.count}>
                <button onClick={() => setCount(count > 1 ? count - 1 : 1)}>
                  -
                </button>

                <p>{count} x</p>
                <button
                  onClick={() => {
                    setCount(count + 1);
                  }}
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Order;
