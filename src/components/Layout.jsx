import styles from './Layout.module.css';

export default function Layout({ children }) {
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <h1 className={styles.title}>🐱 고양이 댄스파티</h1>
        <p className={styles.subtitle}>버튼을 눌러 고양이와 함께 춤춰요!</p>
      </header>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <p>Made with ♥ and React</p>
      </footer>
    </div>
  );
}
