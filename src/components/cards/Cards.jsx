import React from "react";
import Card from "../card/Card";
import styles from "./Cards.module.scss"

const Cards = ({ products , addOrder}) => {
  return (
    <ul className={styles.container}>
      {products.map((product) => (
        <Card key={product.id} product={product} addOrder={addOrder}/>
      ))}
    </ul>
  );
};

export default Cards;
