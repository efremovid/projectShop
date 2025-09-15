import React, { useEffect } from "react";
import CartList from "../cartList/CartList";
import styles from "./Cart.module.scss";

const Cart = ({ toggleShowModal, orders, removeOrder }) => {
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === "Escape") {
        toggleShowModal();
      }
    };

    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <div className={styles.overlay}>
      <div className={styles.container}>
        <div className={styles.containerItem}>
          <h3 className={styles.title}>Basket</h3>
          <button className={styles.closeBtn} onClick={toggleShowModal}>
            x
          </button>
        </div>
        <CartList orders={orders} removeOrder={removeOrder} />
        <div className={styles.containerItem}>
          <p className={styles.title}>
            Total price:{" "}
            {orders.reduce((acc, el) => acc + el.count * el.price, 0)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cart;
