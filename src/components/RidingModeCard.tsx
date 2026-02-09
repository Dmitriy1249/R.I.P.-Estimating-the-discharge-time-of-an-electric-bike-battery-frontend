import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { RidingMode } from '../types';
import styles from './RidingModeCard.module.css';

interface RidingModeCardProps {
  mode: RidingMode;
}

export default function RidingModeCard({ mode }: RidingModeCardProps) {
  // Используем image_url из API, если он есть и не пустой
  const imageUrl = (mode.image_url && mode.image_url.trim() !== '') 
    ? mode.image_url 
    : '/placeholder.png';

  return (
    <Card className={styles.card}>
      <Link 
        to={`/riding-modes/${mode.id}`}
        className={styles.cardLink}
      >
        <div className={styles.imageContainer}>
          <img
            src={imageUrl}
            alt={mode.name}
            className={styles.image}
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              if (target.src !== '/placeholder.png') {
                console.warn(`Failed to load image: ${imageUrl}, using placeholder`);
                target.src = '/placeholder.png';
              }
            }}
          />
        </div>
      </Link>
      <div className={styles.cardBody}>
        <div className={styles.cardContent}>
          <h3 className={styles.title}>
            {mode.name}
          </h3>
          <p className={styles.speed}>
            Средняя скорость: {mode.average_speed} км/ч
          </p>
        </div>
        <Link
          to={`/riding-modes/${mode.id}`}
          className={styles.detailButton}
        >
          Подробнее
        </Link>
      </div>
    </Card>
  );
}
