import React, { useEffect, useState, useContext } from "react";
import Cards from "../../components/cards/Cards";
import styles from "./Main.module.scss";
import BtnCart from "../../components/btnCart/BtnCart";
import Cart from "../../components/cart/Cart";
import Alert from "../../components/alert/Alert";
import { ShopContext } from './../../context/ShopContext';

const Main = () => {
    const {orders, alertText, addProducts, isShowModal} = useContext(ShopContext);


  // const addOrder = (product) => {
  //   const findOrder = orders.find((el) => el.id === product.id);

  //   if (!findOrder) {
  //     const order = {
  //       id: product.id,
  //       price: product.price,
  //       title: product.title,
  //       count: 1,
  //     };
  //     setOrders([...orders, order]);
  //   } else {
  //     const elseOrder = orders.map((el) => {
  //       if (el.id === product.id) {
  //         return { ...el, count: el.count + 1 };
  //       } else {
  //         return el;
  //       }
  //     });
  //     setOrders(elseOrder);
  //   }
  //   setAlertText(product.title);
  //   console.log(orders);
  // };



  useEffect(() => {
    fetch("https://fakestoreapi.com/products/").then((response) =>
      response
        .json()
        .then((data) => {
          addProducts(data);
        })
        .catch((err) => console.error(err))
        .catch(console.error)
    );
  }, []);

  // useEffect(() => {
  //   if (orders.length === 0) {
  //     setIsShowModal(false);
  //   }
  // }, [orders]);

  return (
    <main className={styles.container}>
      {/* {alertText && <Alert/>}
      {!!orders.length && (
        <BtnCart />
      )}
      {isShowModal && (
        <Cart
        />
      )} */}
      <Cards />
    </main>
  );
};

export default Main;
