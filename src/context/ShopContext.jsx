import React, { createContext, useReducer } from "react";
import { reducer } from "./reducer";

export const ShopContext = createContext();
const initialState = {
  products: [],
  isShowModal: false,
  orders: [],
  alertText: "",
};

const ShopContextProvider = ({ children }) => {
  // state - текущее глобальное состояние приложения
  // dispatch - диспетчер, запускающий функции (экшены) action
  // reducer - изменяет текущее значение стейта с помощью экшенов (содержит тело экшенов)
  // initialState - начальное состояние приложения
  const [state, dispatch] = useReducer(reducer, initialState);

  const addOrder = (product) => {
    dispatch({ type: "ADD_ORDER", payload: product });
  };

  const toggleShowModal = () => {
    dispatch({ type: "TOGGLE_SHOW_MODAL" });
  };

  const closeAlert = () => {
    dispatch({ type: "CLOSE_ALERT" });
  };

  const removeOrder = (product) => {
    dispatch({ type: "REMOVE_ORDER", payload: product });
  };

  const addProducts = (data) => {
    dispatch({type: "ADD_PRODUCTS", payload: data})
  }

  

  const value = {
    ...state,
    addOrder,
    toggleShowModal,
    closeAlert,
    removeOrder,
    addProducts
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export default ShopContextProvider;
