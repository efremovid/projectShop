import React from "react";
import styles from "./BtnCart.module.scss";
import cartIcon from "../../assets/cart.svg";

const BtnCart = ({ toggleShowModal, orders }) => {
  return (
    <button onClick={toggleShowModal} className={styles.container}>
      <img className={styles.icon} src={cartIcon} alt="" />
      {
        /* {!!orders.length && (
        <p>{orders.reduce((acc, el) => acc + el.count, 0)} </p>
      ) */
        orders.length > 0 && (
          <p>{orders.reduce((acc, el) => acc + el.count, 0)} </p>
        )
      }
    </button>
  );
};

export default BtnCart;
