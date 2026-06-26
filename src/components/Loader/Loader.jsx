import styles from './Loader.module.css';

function Loader({ size = 'medium' }) {
  const sizeClass = size === 'small' ? styles.small : size === 'large' ? styles.large : styles.medium;
  
  return (
    <div className={`${styles.loader} ${sizeClass}`}>
      <div className={styles.spinner}></div>
    </div>
  );
}

export default Loader;