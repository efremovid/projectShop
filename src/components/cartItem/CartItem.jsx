import React from "react";
import styles from "./CartItem.module.scss"

const CartItem = ({ order, removeOrder }) => {
  return (
    <li className={styles.container}>
      <p>{order.title}</p>
      <p>x{order.count}</p>
      <p>{order.price * order.count} $</p>
      <button  className={styles.btnRemove} onClick={() => removeOrder(order)}>x</button>
    </li>
  );
};

export default CartItem;
