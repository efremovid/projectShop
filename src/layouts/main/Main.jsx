import React, { useEffect, useState } from "react";
import Cards from "../../components/cards/Cards";
import styles from "./Main.module.scss";
import BtnCart from "../../components/btnCart/BtnCart";
import Cart from "../../components/cart/Cart";
import Alert from "../../components/alert/Alert";

const Main = () => {
  const [products, setProducts] = useState([]);
  const [isShowModal, setIsShowModal] = useState(false);
  const [orders, setOrders] = useState([]);
  const [alertText, setAlertText] = useState("");

  const toggleShowModal = () => {
    // if (!isShowModal) {
    //   setIsShowModal(true);
    // } else {
    //   setIsShowModal(false);
    // }
    setIsShowModal(!isShowModal);
  };

  const addOrder = (product) => {
    const findOrder = orders.find((el) => el.id === product.id);

    if (!findOrder) {
      const order = {
        id: product.id,
        price: product.price,
        title: product.title,
        count: 1,
      };
      setOrders([...orders, order]);
    } else {
      const elseOrder = orders.map((el) => {
        if (el.id === product.id) {
          return { ...el, count: el.count + 1 };
        } else {
          return el;
        }
      });
      setOrders(elseOrder);
    }
    setAlertText(product.title);
    console.log(orders);
  };

  const removeOrder = (product) => {
    setOrders(orders.filter((el) => el.id !== product.id));
  };

  const closeAlert = () => {
    setAlertText("");
  };

  useEffect(() => {
    fetch("https://fakestoreapi.com/products/").then((response) =>
      response
        .json()
        .then((data) => {
          setProducts(data);
        })
        .catch((err) => console.error(err))
        .catch(console.error)
    );
  }, []);

  useEffect(() => {
    if (orders.length === 0) {
      setIsShowModal(false);
    }
  }, [orders]);

  return (
    <main className={styles.container}>
      {alertText && <Alert alertText={alertText} closeAlert={closeAlert}/>}
      {!!orders.length && (
        <BtnCart toggleShowModal={toggleShowModal} orders={orders} />
      )}
      {isShowModal && (
        <Cart
          toggleShowModal={toggleShowModal}
          removeOrder={removeOrder}
          orders={orders}
        />
      )}
      <Cards products={products} addOrder={addOrder} />
    </main>
  );
};

export default Main;
