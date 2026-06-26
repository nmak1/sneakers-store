import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchItemById, clearSelectedItem, resetError } from '../../store/catalogSlice';
import { useCart } from '../../hooks/useCart';
import Loader from '../../components/Loader/Loader';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import styles from './ProductPage.module.css';

function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedItem, loading, error } = useSelector((state) => state.catalog);
  const { addItem } = useCart();
  
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    dispatch(fetchItemById(id));
    return () => {
      dispatch(clearSelectedItem());
    };
  }, [id, dispatch]);

  const handleRetry = () => {
    dispatch(resetError());
    dispatch(fetchItemById(id));
  };

  const handleAddToCart = () => {
    if (!selectedSize || !selectedItem) return;
    
    setAddingToCart(true);
    addItem(selectedItem, selectedSize, quantity);
    setTimeout(() => {
      setAddingToCart(false);
      navigate('/cart.html');
    }, 500);
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <Loader size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <ErrorMessage message={error} onRetry={handleRetry} />
      </div>
    );
  }

  if (!selectedItem) {
    return (
      <div className={styles.container}>
        <ErrorMessage message="Товар не найден" />
      </div>
    );
  }

  const availableSizes = selectedItem.sizes?.filter(size => size.available) || [];
  const hasAvailableSizes = availableSizes.length > 0;

  return (
    <div className={styles.container}>
      <div className={styles.product}>
        <div className={styles.imageSection}>
          <img 
            src={selectedItem.images?.[0] || '/placeholder.png'} 
            alt={selectedItem.name}
            className={styles.image}
          />
        </div>
        
        <div className={styles.infoSection}>
          <h1 className={styles.name}>{selectedItem.name}</h1>
          
          <div className={styles.priceBlock}>
            <span className={styles.price}>{selectedItem.price.toLocaleString()} ₽</span>
            {selectedItem.oldPrice && (
              <span className={styles.oldPrice}>{selectedItem.oldPrice.toLocaleString()} ₽</span>
            )}
          </div>
          
          <div className={styles.specs}>
            <div className={styles.specItem}>
              <span className={styles.specLabel}>Артикул:</span>
              <span className={styles.specValue}>{selectedItem.sku || '—'}</span>
            </div>
            <div className={styles.specItem}>
              <span className={styles.specLabel}>Бренд:</span>
              <span className={styles.specValue}>{selectedItem.brand || '—'}</span>
            </div>
            <div className={styles.specItem}>
              <span className={styles.specLabel}>Материал:</span>
              <span className={styles.specValue}>{selectedItem.material || '—'}</span>
            </div>
            <div className={styles.specItem}>
              <span className={styles.specLabel}>Цвет:</span>
              <span className={styles.specValue}>{selectedItem.color || '—'}</span>
            </div>
          </div>
          
          <div className={styles.sizesSection}>
            <h3 className={styles.sectionTitle}>Размеры</h3>
            <div className={styles.sizesList}>
              {availableSizes.map((size) => (
                <button
                  key={size.size}
                  className={`${styles.sizeButton} ${selectedSize === size.size ? styles.active : ''}`}
                  onClick={() => setSelectedSize(size.size)}
                  disabled={!size.available}
                >
                  {size.size}
                </button>
              ))}
            </div>
          </div>
          
          {hasAvailableSizes && (
            <>
              <div className={styles.quantitySection}>
                <h3 className={styles.sectionTitle}>Количество</h3>
                <div className={styles.quantityControls}>
                  <button
                    className={styles.quantityButton}
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <span className={styles.quantityValue}>{quantity}</span>
                  <button
                    className={styles.quantityButton}
                    onClick={() => setQuantity(Math.min(10, quantity + 1))}
                    disabled={quantity >= 10}
                  >
                    +
                  </button>
                </div>
              </div>
              
              <button
                className={styles.addToCartButton}
                onClick={handleAddToCart}
                disabled={!selectedSize || addingToCart}
              >
                {addingToCart ? 'Добавление...' : 'В корзину'}
              </button>
            </>
          )}
          
          {!hasAvailableSizes && (
            <p className={styles.unavailable}>Нет доступных размеров</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductPage;