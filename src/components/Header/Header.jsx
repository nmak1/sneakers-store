import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import SearchWidget from '../SearchWidget/SearchWidget';
import CartWidget from '../CartWidget/CartWidget';
import styles from './Header.module.css';

function Header() {
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.count, 0);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Link to="/" className={styles.logoLink}>
            <span className={styles.logoIcon}>👟</span>
            <span className={styles.logoText}>Боза Noga</span>
          </Link>
        </div>
        
        <nav className={styles.nav}>
          <Link to="/" className={styles.navLink}>Главная</Link>
          <Link to="/catalog.html" className={styles.navLink}>Каталог</Link>
          <Link to="/about.html" className={styles.navLink}>О магазине</Link>
          <Link to="/contacts.html" className={styles.navLink}>Контакты</Link>
        </nav>
        
        <div className={styles.actions}>
          <SearchWidget />
          <CartWidget count={totalItems} />
        </div>
      </div>
    </header>
  );
}

export default Header;