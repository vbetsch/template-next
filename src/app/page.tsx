import styles from './page.module.css';
import type { ReactElement } from 'react';
import HelloWorld from '@/projects/ui/components/HelloWorld';

export default function Home(): ReactElement {
  return (
    <div className={styles.page}>
      <HelloWorld name={'Hello world !'} />
    </div>
  );
}
