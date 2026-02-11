import React from "react";
import Main from "../image/image 2.svg";
import scss from "./Header.module.scss";
import { NavLink } from "react-router-dom";
const Header = () => {
  return (
    <div>
      <div className={scss.header1}>
        <img src={Main} alt="" />
        <div className={scss.header2}>
          <NavLink to="/">
            <h3>Menu</h3>
          </NavLink>
          <NavLink to="/order">
            <h3>Orders</h3>
          </NavLink>
          <NavLink to="/admin">
            <h3>Admin</h3>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Header;
