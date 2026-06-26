import { Link } from 'react-router-dom';
import styles from './ProductCard.module.css';

function ProductCard({ product }) {
  return (
    <div className={styles.card}>
      <Link to={`/catalog/${product.id}.html`} className={styles.link}>
        <img 
          src={product.images?.[0] || '/assets/placeholder.png'} 
          alt={product.name}
          className={styles.image}
        />
        <div className={styles.info}>
          <h3 className={styles.name}>{product.name}</h3>
          <p className={styles.price}>{product.price.toLocaleString()} ₽</p>
        </div>
      </Link>
    </div>
  );
}

export default ProductCard;
