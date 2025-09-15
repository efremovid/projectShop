import React from "react";
import styles from "./Header.module.scss";

const Header = () => {
  return (
    <header className={styles.header}>
      <a className={styles.logo} href="/">
        Project Shop
      </a>
      <a className={styles.link} href="/">
        by Garnik
      </a>
    </header>
  );
};

export default Header;
