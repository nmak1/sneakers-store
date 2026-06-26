import styles from './Banner.module.css';

function Banner() {
  return (
    <div className={styles.banner}>
      <div className={styles.content}>
        <h1 className={styles.title}>К весне готовы!</h1>
        <p className={styles.subtitle}>
          Стильная обувь для вашего гардероба. Успейте купить со скидкой до 50%!
        </p>
        <button className={styles.button}>Подробнее</button>
      </div>
    </div>
  );
}

export default Banner;