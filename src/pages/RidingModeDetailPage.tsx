import { useState, useEffect } from 'react';
import { Spinner } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { RidingMode } from '../types';
import { fetchRidingMode } from '../services/api';
import styles from './RidingModeDetailPage.module.css';

export default function RidingModeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [mode, setMode] = useState<RidingMode | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [descriptionExpanded, setDescriptionExpanded] = useState<boolean>(false);

  useEffect(() => {
    if (id) {
      loadMode(parseInt(id, 10));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const loadMode = async (modeId: number) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchRidingMode(modeId);
      if (data) {
        setMode(data);
      } else {
        setError('Режим езды не найден');
      }
    } catch (err) {
      setError('Ошибка загрузки данных');
      console.error('Error loading mode:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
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
