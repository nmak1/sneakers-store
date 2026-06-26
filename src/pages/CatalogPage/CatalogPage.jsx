import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Categories from '../../components/Categories/Categories';
import ProductList from '../../components/ProductList/ProductList';
import styles from './CatalogPage.module.css';

function CatalogPage() {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const search = searchParams.get('search');
    setSearchQuery(search || '');
  }, [searchParams]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Каталог товаров</h1>
      
      <div className={styles.searchSection}>
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Поиск по каталогу..."
          value={searchQuery}
          onChange={handleSearchChange}
        />
      </div>
      
      <Categories />
      <ProductList searchQuery={searchQuery} showLoadMore={true} />
    </div>
  );
}

export default CatalogPage;
