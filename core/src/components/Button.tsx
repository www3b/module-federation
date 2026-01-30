import React from 'react';

import styles from '../css/button.css';

type Props = {
  children: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
};

const Button: React.FC<Props> = (props) => {
  return (
    <button className={styles.button} onClick={props.onClick}>{props.children}</button>
  );
}

export default React.memo(Button);