import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
// @ts-ignore
import styles from './HomePage.module.css';

export default function HomePage() {
  const features = [
    {
      title: 'Выбор режимов езды',
      description: 'Eco, Tour, Sport и Turbo - каждый с уникальными характеристиками скорости и расхода энергии',
      icon: '⚡'
    },
    {
      title: 'Расчет по дистанции',
      description: 'Укажите расстояние для каждого режима и получите точный прогноз расхода батареи',
      icon: '📏'
    },
    {
      title: 'Учет рельефа',
      description: 'Система учитывает перепад высот при расчете расхода энергии',
      icon: '⛰️'
    },
    {
      title: 'Оптимизация маршрута',
      description: 'Планируйте поездки заранее, зная точный расход аккумулятора для каждого участка пути',
      icon: '🗺️'
    }
  ];

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <Container className={`${styles.container} ${styles.heroContainer}`}>
        <div className={styles.hero}>
          <h1 className={styles.heroTitle}>
            Система оценки разряда<br />аккумулятора электровелосипеда
          </h1>
          <p className={styles.heroDescription}>
            Точно рассчитайте прогнозируемый расход заряда аккумулятора 
            вашего электровелосипеда в зависимости от выбранных режимов езды и условий поездки
          </p>
          <Link
            to="/riding-modes"
            className={styles.heroButton}
          >
            Посмотреть режимы езды
          </Link>
        </div>
      </Container>

      {/* Features Section */}
      <Container className={styles.container}>
        <h2 className={styles.featuresTitle}>
          Возможности системы
        </h2>
        <Row className={`g-4 ${styles.featuresRow}`}>
          {features.map((feature, index) => (
            <Col key={index} xs={12} sm={6} lg={3}>
              <div className={styles.featureCard}>
                <div className={styles.featureIcon}>
                  {feature.icon}
                </div>
                <h3 className={styles.featureTitle}>
                  {feature.title}
                </h3>
                <p className={styles.featureDescription}>
                  {feature.description}
                </p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>

      {/* CTA Section */}
      <Container className={styles.container}>
        <div className={styles.ctaSection}>
          <h2 className={styles.ctaTitle}>
            Готовы начать?
          </h2>
          <p className={styles.ctaDescription}>
            Выберите режимы езды и начните планировать свои поездки уже сегодня!
          </p>
          <Link
            to="/riding-modes"
            className={styles.ctaButton}
          >
            Посмотреть режимы езды
          </Link>
        </div>
      </Container>
    </div>
  );
}
