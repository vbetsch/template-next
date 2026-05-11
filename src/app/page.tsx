import styles from './page.module.css';
import type { ReactElement } from 'react';

export default function Home(): ReactElement {
  return <div className={styles.page}>Hello World !</div>;
}
