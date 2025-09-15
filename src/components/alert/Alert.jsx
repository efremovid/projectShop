import React, { useEffect } from "react";

const Alert = ({ alertText, closeAlert }) => {
  useEffect(() => {
    const timeout = setTimeout(closeAlert, 2000);

    return () => {
      clearTimeout(timeout);
    };
  }, [alertText]);

  return (
    <div
      style={{
        position: "absolute",
        fontFamily: "WorkSansThin",
        fontWeight: "bold",
      }}
    >
      <p> {alertText} added to cart</p>
    </div>
  );
};

export default Alert;
