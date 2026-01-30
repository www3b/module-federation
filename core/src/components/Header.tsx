import React from 'react';
import { Link } from 'react-router';

import styles from '../css/header.css';
import Container from './Container';

type Props = {
  menuItems?: Record<string, string>;
};

const Header: React.FC<Props> = (props) => {
  return (
    <header className={styles.header}>
      <Container>
        {props.menuItems ? (
          <nav>
            {Object.entries(props.menuItems).map(([key, label]) => (
              <Link
                key={key}
                to={key}
                style={{ marginRight: 10 }}
              >
                {label}
              </Link>
            ))}
          </nav>
        ) : (
          <h1>No menu items provided</h1>
        )}
      </Container>
    </header>
  );
}

export default React.memo(Header);