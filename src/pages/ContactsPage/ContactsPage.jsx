import styles from './ContactsPage.module.css';

function ContactsPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Контакты</h1>
      
      <div className={styles.content}>
        <div className={styles.info}>
          <div className={styles.item}>
            <div className={styles.icon}>📍</div>
            <div>
              <h3 className={styles.itemTitle}>Адрес</h3>
              <p className={styles.itemText}>г. Москва, ул. Тверская, д. 1</p>
              <p className={styles.itemSubtext}>Ежедневно с 10:00 до 22:00</p>
            </div>
          </div>
          
          <div className={styles.item}>
            <div className={styles.icon}>📞</div>
            <div>
              <h3 className={styles.itemTitle}>Телефон</h3>
              <p className={styles.itemText}>+7 (999) 123-45-67</p>
              <p className={styles.itemSubtext}>Звонки принимаем с 9:00 до 21:00</p>
            </div>
          </div>
          
          <div className={styles.item}>
            <div className={styles.icon}>✉️</div>
            <div>
              <h3 className={styles.itemTitle}>Email</h3>
              <p className={styles.itemText}>info@sneakers.store</p>
              <p className={styles.itemSubtext}>Отвечаем в течение 24 часов</p>
            </div>
          </div>
          
          <div className={styles.item}>
            <div className={styles.icon}>💬</div>
            <div>
              <h3 className={styles.itemTitle}>Социальные сети</h3>
              <div className={styles.socials}>
                <a href="#" className={styles.socialLink}>📱 Telegram</a>
                <a href="#" className={styles.socialLink}>📸 Instagram</a>
                <a href="#" className={styles.socialLink}>📘 VK</a>
              </div>
            </div>
          </div>
        </div>
        
        <div className={styles.faq}>
          <h2 className={styles.faqTitle}>Часто задаваемые вопросы</h2>
          
          <div className={styles.faqItem}>
            <h4 className={styles.faqQuestion}>Как оформить заказ?</h4>
            <p className={styles.faqAnswer}>
              Добавьте товары в корзину, перейдите в корзину и заполните форму 
              оформления заказа. Наш менеджер свяжется с вами для подтверждения.
            </p>
          </div>
          
          <div className={styles.faqItem}>
            <h4 className={styles.faqQuestion}>Какие способы оплаты доступны?</h4>
            <p className={styles.faqAnswer}>
              Мы принимаем оплату банковскими картами, через электронные кошельки 
              и наличными при получении.
            </p>
          </div>
          
          <div className={styles.faqItem}>
            <h4 className={styles.faqQuestion}>Как осуществляется доставка?</h4>
            <p className={styles.faqAnswer}>
              Доставка осуществляется курьерской службой по всей России. Сроки 
              доставки зависят от вашего региона и составляют от 1 до 7 дней.
            </p>
          </div>
          
          <div className={styles.faqItem}>
            <h4 className={styles.faqQuestion}>Можно ли вернуть товар?</h4>
            <p className={styles.faqAnswer}>
              Да, вы можете вернуть товар в течение 14 дней с момента получения 
              при условии сохранения товарного вида.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactsPage;