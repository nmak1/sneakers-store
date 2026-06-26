import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api';
import Loader from '../Loader/Loader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import styles from './TopSales.module.css';

function TopSales() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTopSales = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await api.getTopSales();
        setItems(response.data);
      } catch (err) {
        setError(err.message || 'Ошибка загрузки хитов продаж');
      } finally {
        setLoading(false);
      }
    };

    fetchTopSales();
  }, []);

  if (loading) {
    return (
      <div className={styles.container}>
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <ErrorMessage message={error} />
      </div>
    );
  }

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>🔥 Хиты продаж</h2>
      <div className={styles.grid}>
        {items.map((item) => (
          <div key={item.id} className={styles.card}>
            <Link to={`/catalog/${item.id}.html`} className={styles.link}>
              <img 
                src={item.images?.[0] || '/placeholder.png'} 
                alt={item.name}
                className={styles.image}
              />
              <div className={styles.info}>
                <h3 className={styles.name}>{item.name}</h3>
                <p className={styles.price}>{item.price.toLocaleString()} ₽</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TopSales;