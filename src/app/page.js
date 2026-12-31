import Image from "next/image";
import styles from "./page.module.css";
import MainPage from "./MainPage";

export default function Home({ searchParams }) {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <MainPage searchParams={searchParams} />
      </main>
    </div>
  );
}
