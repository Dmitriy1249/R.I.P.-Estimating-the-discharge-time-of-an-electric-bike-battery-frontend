import { Card, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import type { RidingMode } from '../services/generated/electrobikeApi';
import { fixImageUrl } from '../utils/imageUrl';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addModeToDraft } from '../store/estimateSlice';
// @ts-ignore
import styles from './RidingModeCard.module.css';

interface RidingModeCardProps {
  mode: RidingMode;
}

export default function RidingModeCard({ mode }: RidingModeCardProps) {
  const dispatch = useAppDispatch();
  const authRole = useAppSelector((state) => state.auth.role);
  const estimateStatus = useAppSelector((state) => state.estimate.status);
  const imageUrl = fixImageUrl(mode.image_url);
  const isSaving = estimateStatus === 'saving';

  const handleAdd = async () => {
    await dispatch(addModeToDraft(mode));
  };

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
              if (target.src && !target.src.endsWith('placeholder.png')) {
                console.warn(`Failed to load image: ${imageUrl}, using placeholder`);
                target.src = './placeholder.png';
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
        {authRole !== 'guest' && (
          <button
            type="button"
            disabled={isSaving}
            onClick={handleAdd}
            className={`${styles.detailButton} ${styles.addButton}`}
          >
            {isSaving ? <Spinner size="sm" animation="border" /> : 'Добавить'}
          </button>
        )}
      </div>
    </Card>
  );
}
