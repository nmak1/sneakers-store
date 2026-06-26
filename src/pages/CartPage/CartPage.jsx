import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { api } from '../../api';
import Loader from '../../components/Loader/Loader';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import styles from './CartPage.module.css';

function CartPage() {
  const navigate = useNavigate();
  const { items, totalPrice, removeItem, updateQuantity, clearCart } = useCart();
  const [orderLoading, setOrderLoading] = useState(false);
  const [orderError, setOrderError] = useState(null);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const handleRemove = (id, size) => {
    removeItem(id, size);
  };

  const handleQuantityChange = (id, size, newCount) => {
    if (newCount >= 1 && newCount <= 10) {
      updateQuantity(id, size, newCount);
    }
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    if (!phone.trim() || !address.trim()) {
      setOrderError('Заполните все поля');
      return;
    }

    setOrderLoading(true);
    setOrderError(null);

    try {
      const orderData = {
        owner: {
          phone: phone.trim(),
          address: address.trim(),
        },
        items: items.map(item => ({
          id: item.id,
          price: item.price,
          count: item.count,
        })),
      };

      await api.postOrder(orderData);
      setOrderSuccess(true);
      clearCart();
      
      setTimeout(() => {
        navigate('/');
      }, 3000);
    } catch (err) {
      setOrderError(err.message || 'Ошибка оформления заказа');
    } finally {
      setOrderLoading(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className={styles.container}>
        <div className={styles.success}>
          <div className={styles.successIcon}>✅</div>
          <h2 className={styles.successTitle}>Заказ оформлен!</h2>
          <p className={styles.successText}>
            Спасибо за покупку! Мы свяжемся с вами в ближайшее время.
          </p>
          <p className={styles.successSubtext}>Перенаправление на главную...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Корзина</h1>
      
      {items.length === 0 ? (
        <div className={styles.empty}>
          <p className={styles.emptyText}>Ваша корзина пуста</p>
          <button className={styles.emptyButton} onClick={() => navigate('/catalog.html')}>
            Перейти в каталог
          </button>
        </div>
      ) : (
        <div className={styles.content}>
          <div className={styles.itemsList}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Товар</th>
                  <th>Размер</th>
                  <th>Количество</th>
                  <th>Цена</th>
                  <th>Сумма</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={`${item.id}-${item.size}`}>
                    <td>
                      <div className={styles.productInfo}>
                        <img 
                          src={item.image || '/placeholder.png'} 
                          alt={item.name}
                          className={styles.productImage}
                        />
                        <span className={styles.productName}>{item.name}</span>
                      </div>
                    </td>
                    <td>{item.size}</td>
                    <td>
                      <div className={styles.quantityControls}>
                        <button
                          className={styles.quantityButton}
                          onClick={() => handleQuantityChange(item.id, item.size, item.count - 1)}
                          disabled={item.count <= 1}
                        >
                          -
                        </button>
                        <span className={styles.quantityValue}>{item.count}</span>
                        <button
                          className={styles.quantityButton}
                          onClick={() => handleQuantityChange(item.id, item.size, item.count + 1)}
                          disabled={item.count >= 10}
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td>{item.price.toLocaleString()} ₽</td>
                    <td>{(item.price * item.count).toLocaleString()} ₽</td>
                    <td>
                      <button
                        className={styles.removeButton}
                        onClick={() => handleRemove(item.id, item.size)}
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan="4" className={styles.totalLabel}>Итого:</td>
                  <td className={styles.totalPrice}>{totalPrice.toLocaleString()} ₽</td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
          
          <div className={styles.orderSection}>
            <h2 className={styles.orderTitle}>Оформление заказа</h2>
            
            {orderError && (
              <ErrorMessage message={orderError} onRetry={() => setOrderError(null)} />
            )}
            
            <form onSubmit={handleSubmitOrder} className={styles.form}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Телефон</label>
                <input
                  type="tel"
                  className={styles.input}
                  placeholder="+7 (999) 123-45-67"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
              
              <div className={styles.formGroup}>
                <label className={styles.label}>Адрес доставки</label>
                <input
                  type="text"
                  className={styles.input}
                  placeholder="г. Москва, ул. Тверская, д. 1"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </div>
              
              <button
                type="submit"
                className={styles.submitButton}
                disabled={orderLoading}
              >
                {orderLoading ? <Loader size="small" /> : 'Оформить заказ'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;