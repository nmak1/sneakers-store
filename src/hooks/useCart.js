import { useSelector, useDispatch } from 'react-redux';
import { addToCart, removeFromCart, updateQuantity, clearCart } from '../store/cartSlice';

export const useCart = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  
  const totalItems = items.reduce((sum, item) => sum + item.count, 0);
  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.count), 0);
  
  return {
    items,
    totalItems,
    totalPrice,
    addItem: (product, size, count) => dispatch(addToCart({ product, size, count })),
    removeItem: (id, size) => dispatch(removeFromCart({ id, size })),
    updateQuantity: (id, size, count) => dispatch(updateQuantity({ id, size, count })),
    clearCart: () => dispatch(clearCart()),
  };
};