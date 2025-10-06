import React from "react";
import Header from "./layouts/header/Header";
import Main from "./layouts/main/Main";
import Footer from "./layouts/footer/Footer";
import "./App.css";
import ShopContextProvider from "./context/ShopContext";

const App = () => {
  return (
    <>
      <Header />

      <ShopContextProvider>
        <Main />
      </ShopContextProvider>

      <Footer />
    </>
  );
};

export default App;
