import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchItems, clearItems, resetError } from '../../store/catalogSlice';
import ProductCard from '../ProductCard/ProductCard';
import Loader from '../Loader/Loader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import styles from './ProductList.module.css';

function ProductList({ searchQuery, showLoadMore = true }) {
  const dispatch = useDispatch();
  const { items, loading, error, hasMore } = useSelector((state) => state.catalog);
  const { selectedId } = useSelector((state) => state.categories);

  const loadItems = (offset = 0) => {
    dispatch(fetchItems({ 
      categoryId: selectedId, 
      offset, 
      q: searchQuery 
    }));
  };

  useEffect(() => {
    dispatch(clearItems());
    loadItems(0);
  }, [selectedId, searchQuery]);

  const handleLoadMore = () => {
    loadItems(items.length);
  };

  const handleRetry = () => {
    dispatch(resetError());
    loadItems(0);
  };

  if (loading && items.length === 0) {
    return <Loader />;
  }

  if (error && items.length === 0) {
    return <ErrorMessage message={error} onRetry={handleRetry} />;
  }

  if (items.length === 0 && !loading) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyText}>Товары не найдены</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {items.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
      
      {showLoadMore && hasMore && (
        <div className={styles.loadMore}>
          {loading ? (
            <Loader size="small" />
          ) : (
            <button className={styles.button} onClick={handleLoadMore}>
              Загрузить ещё
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default ProductList;