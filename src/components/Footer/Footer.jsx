import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.section}>
          <h4 className={styles.title}>Информация</h4>
          <ul className={styles.links}>
            <li><Link to="/about.html">О магазине</Link></li>
            <li><Link to="/catalog.html">Каталог</Link></li>
            <li><Link to="/contacts.html">Контакты</Link></li>
          </ul>
        </div>
        
        <div className={styles.section}>
          <h4 className={styles.title}>Принимаем к оплате:</h4>
          <div className={styles.payment}>
            <span>PayPal</span>
            <span>VISA</span>
            <span>MasterCard</span>
            <span>QIMI</span>
            <span>WELLS FARGO</span>
          </div>
          <p className={styles.copyright}>
            2009-2019 © BosaNoga.ru — модный интернет-магазин обуви и аксессуаров. Все права защищены.<br />
            Доставка по всей России!
          </p>
        </div>
        
        <div className={styles.section}>
          <h4 className={styles.title}>Контакты:</h4>
          <p className={styles.text}>+7 495 79 03 5 03</p>
          <p className={styles.text}>Ежедневно: с 09-00 до 21-00</p>
          <p className={styles.text}>office@bosanoga.ru</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;