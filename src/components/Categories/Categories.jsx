import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories, setSelectedCategory } from '../../store/categoriesSlice';
import Loader from '../Loader/Loader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import styles from './Categories.module.css';

function Categories() {
  const dispatch = useDispatch();
  const { list, selectedId, loading, error } = useSelector((state) => state.categories);

  useEffect(() => {
    if (list.length === 0) {
      dispatch(fetchCategories());
    }
  }, [dispatch, list.length]);

  const handleSelect = (id) => {
    dispatch(setSelectedCategory(id));
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Категории</h3>
      <div className={styles.list}>
        {list.map((category) => (
          <button
            key={category.id || 'all'}
            className={`${styles.button} ${selectedId === category.id ? styles.active : ''}`}
            onClick={() => handleSelect(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Categories;
