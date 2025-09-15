import React from "react";
import styles from "./Card.module.scss";

const Card = ({ product , addOrder}) => {
  return (
    <li className={styles.container}>
      <img className={styles.poster} src={product.image} alt="" />
      <h3 className={styles.title}>{product.title}</h3>

      <div className={styles.item}>
        <p className={styles.itemText}>{product.price}{" $"}</p>
        <button onClick={() => addOrder(product)} className={styles.itemButton}>buy</button>
      </div>
    </li>
  );
};

export default Card;
