import { useState, useEffect } from 'react';
import { Spinner } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setRidingMode, setRidingModesError, setRidingModesLoading } from '../store/ridingModesSlice';
import { fetchRidingMode as fetchRidingModeRequest } from '../services/plainApiEndpoints';
// @ts-ignore
import styles from './RidingModeDetailPage.module.css';

export default function RidingModeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { current: mode, status, error } = useAppSelector((state) => state.ridingModes);
  const [descriptionExpanded, setDescriptionExpanded] = useState<boolean>(false);

  useEffect(() => {
    if (id) {
      const loadMode = async () => {
        dispatch(setRidingModesLoading());
        try {
          const response = await fetchRidingModeRequest(id);
          dispatch(setRidingMode(response.data));
        } catch (error) {
          dispatch(setRidingModesError('Не удалось загрузить режим'));
        }
      };
      loadMode();
    }
    setDescriptionExpanded(false);
  }, [dispatch, id]);

  if (status === 'loading') {
    return (
      <div className={styles.loadingContainer}>
        <Spinner animation="border" role="status" className={styles.spinner}>
          <span className="visually-hidden">Загрузка...</span>
        </Spinner>
      </div>
    );
  }

  if (error || !mode) {
    return (
      <div className={styles.errorContainer}>
        <div className={styles.errorMessage}>
          {error || 'Режим езды не найден'}
        </div>
        <button
          onClick={() => navigate('/riding-modes')}
          className={styles.backButton}
        >
          Вернуться к списку
        </button>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      {/* Видео с overlay */}
      <div className={styles.videoContainer}>
        {/* Видео */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className={styles.video}
        >
          <source src="/video.mp4" type="video/mp4" />
          Ваш браузер не поддерживает видео.
        </video>

        {/* Градиентное затемнение снизу */}
        <div className={`${styles.gradientOverlay} ${descriptionExpanded ? styles.gradientOverlayExpanded : ''}`} />

        {/* Информация поверх видео */}
        <div className={styles.infoOverlay}>
          {/* Название режима */}
          <div>
            <h2 className={styles.modeTitle}>
              {mode.name}
            </h2>
            <div className={styles.speedInfo}>
              <div className={styles.speedValue}>
                {mode.average_speed} км/ч
              </div>
              <div className={styles.speedDot} />
              <div className={styles.speedLabel}>
                Средняя скорость
              </div>
            </div>
          </div>

          {/* Описание (разворачивающееся) */}
          <div 
            onClick={() => setDescriptionExpanded(!descriptionExpanded)}
            className={`${styles.description} ${descriptionExpanded ? styles.descriptionExpanded : ''}`}
          >
            {mode.description}
          </div>
        </div>
      </div>
    </div>
  );
}
