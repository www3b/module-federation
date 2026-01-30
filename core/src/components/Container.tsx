import React from "react";

import styles from "../css/main.css";

const Container: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  return <div className={styles.container}>{children}</div>;
}

export default Container;