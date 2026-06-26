import styles from './AboutPage.module.css';

function AboutPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>О магазине</h1>
      
      <div className={styles.content}>
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Кто мы</h2>
          <p className={styles.text}>
            Sneakers Store — это современный интернет-магазин обуви, созданный для тех, 
            кто ценит комфорт, качество и стиль. Мы предлагаем широкий ассортимент 
            обуви для всей семьи: от повседневных кроссовок до элегантных туфель и 
            надежных ботинок.
          </p>
        </div>
        
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Наша миссия</h2>
          <p className={styles.text}>
            Мы стремимся сделать процесс покупки обуви максимально удобным и приятным. 
            Наша команда тщательно отбирает бренды и модели, чтобы предложить вам 
            только лучшие варианты по доступным ценам. Мы верим, что качественная 
            обувь — это инвестиция в ваше здоровье и комфорт.
          </p>
        </div>
        
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Наши преимущества</h2>
          <ul className={styles.benefits}>
            <li>✅ Широкий ассортимент обуви для всей семьи</li>
            <li>✅ Только проверенные бренды и производители</li>
            <li>✅ Доступные цены и регулярные акции</li>
            <li>✅ Быстрая доставка по всей России</li>
            <li>✅ Легкий возврат и обмен</li>
            <li>✅ Профессиональная консультация</li>
          </ul>
        </div>
        
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Наша команда</h2>
          <p className={styles.text}>
            Мы — команда профессионалов, которые любят свое дело. Наши специалисты 
            постоянно следят за новинками рынка и тенденциями моды, чтобы предлагать 
            вам актуальные модели. Мы всегда рады помочь вам с выбором и ответить 
            на все вопросы.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;