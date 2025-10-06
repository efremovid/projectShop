import React, { useContext } from "react";
import Card from "../card/Card";
import styles from "./Cards.module.scss"
import { ShopContext } from "../../context/ShopContext";

const Cards = () => {
  const {products} = useContext(ShopContext)
  return (
    <ul className={styles.container}>
      {products.map((product) => (
        <Card key={product.id} product={product}/>
      ))}
    </ul>
  );
};

export default Cards;
