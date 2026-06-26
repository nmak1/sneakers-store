import { Link } from 'react-router-dom';
import styles from './CartWidget.module.css';

function CartWidget({ count }) {
  return (
    <Link to="/cart.html" className={styles.container}>
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
      </svg>
      {count > 0 && (
        <span className={styles.badge}>{count}</span>
      )}
    </Link>
  );
}

export default CartWidget;