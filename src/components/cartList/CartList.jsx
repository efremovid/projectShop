import React from "react";
import CartItem from "../cartItem/CartItem";
import styles from "./CartList.module.scss";

const CartList = ({ orders, removeOrder }) => {
  return (
    <ul className={styles.container}>
      {orders.map((order) => (
        <CartItem key={order.id} order={order} removeOrder={removeOrder}/>
      ))}
    </ul>
  );
};

export default CartList;
