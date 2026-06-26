import Banner from '../../components/Banner/Banner';
import TopSales from '../../components/TopSales/TopSales';
import Categories from '../../components/Categories/Categories';
import ProductList from '../../components/ProductList/ProductList';
import styles from './HomePage.module.css';

function HomePage() {
  return (
    <div className={styles.container}>
      <Banner />
      <TopSales />
      <Categories />
      <ProductList showLoadMore={true} />
    </div>
  );
}

export default HomePage;