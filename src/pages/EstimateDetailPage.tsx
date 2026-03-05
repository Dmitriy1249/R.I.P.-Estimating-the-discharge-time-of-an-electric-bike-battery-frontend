import { useEffect, useMemo, useState } from 'react';
import { Button, Form, Spinner } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  deleteEstimate,
  deleteModeFromEstimate,
  fetchEstimateById,
  formEstimate,
  updateEstimateFields,
  updateModeDistance,
} from '../store/estimateSlice';
import { fixImageUrl } from '../utils/imageUrl';
// @ts-ignore
import styles from './EstimateDetailPage.module.css';

const STATUS_LABELS: Record<string, string> = {
  draft: 'Черновик',
  deleted: 'Удалена',
  formed: 'Сформирована',
  completed: 'Завершена',
  rejected: 'Отклонена',
};

export default function EstimateDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { current, status, error } = useAppSelector((state) => state.estimate);
  const role = useAppSelector((state) => state.auth.role);
  const username = useAppSelector((state) => state.auth.user?.username);
  const authInitialized = useAppSelector((state) => state.auth.initialized);
  const [tripName, setTripName] = useState('');
  const [elevationChange, setElevationChange] = useState('');
  const [distances, setDistances] = useState<Record<number, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isAsyncPending, setIsAsyncPending] = useState(false);

  const estimateId = useMemo(() => (id ? parseInt(id, 10) : null), [id]);
  const isDraft = current?.status === 'draft';

  useEffect(() => {
    if (!authInitialized) {
      return;
    }
    if (role === 'guest') {
      navigate('/');
      return;
    }
    if (estimateId) {
      dispatch(fetchEstimateById(estimateId));
    }
  }, [authInitialized, dispatch, estimateId, navigate, role]);

  useEffect(() => {
    if (!authInitialized || !current || role === 'moderator') {
      return;
    }
    if (username && current.creator_username && current.creator_username !== username) {
      navigate('/');
    }
  }, [authInitialized, current, navigate, role, username]);

  useEffect(() => {
    if (current) {
      setTripName(current.trip_name || '');
      setElevationChange(
        current.elevation_change !== null && current.elevation_change !== undefined
          ? String(current.elevation_change)
          : ''
      );
      const initialDistances: Record<number, string> = {};
      current.riding_modes?.forEach((mode) => {
        if (mode.mode_id) {
          initialDistances[mode.mode_id] = String(mode.distance ?? '');
        }
      });
      setDistances(initialDistances);
      setFormError(null);
      setIsAsyncPending(
        current.status === 'completed' && (current.predicted_consumption === null || current.predicted_consumption === undefined)
      );
    }
  }, [current]);

  useEffect(() => {
    if (!estimateId || !isAsyncPending) {
      return;
    }
    const interval = setInterval(() => {
      dispatch(fetchEstimateById(estimateId));
    }, 3000);
    return () => clearInterval(interval);
  }, [dispatch, estimateId, isAsyncPending]);

  const handleUpdate = async () => {
    if (!estimateId) {
      return;
    }
    await dispatch(
      updateEstimateFields({
        id: estimateId,
        trip_name: tripName || null,
        elevation_change: elevationChange ? Number(elevationChange) : null,
      })
    );
    const modes = current.riding_modes || [];
    for (const mode of modes) {
      if (!mode.mode_id) {
        continue;
      }
      const nextValue = Number(distances[mode.mode_id] ?? mode.distance ?? 0);
      if (!Number.isNaN(nextValue) && nextValue !== (mode.distance ?? 0)) {
        await dispatch(
          updateModeDistance({
            bikeChargeId: estimateId,
            modeId: mode.mode_id,
            distance: nextValue,
          })
        );
      }
    }
  };

  const handleDelete = async () => {
    if (!estimateId) {
      return;
    }
    await dispatch(deleteEstimate(estimateId));
    navigate('/trips');
  };

  const handleForm = async () => {
    if (!estimateId) {
      return;
    }
    const hasZeroDistance = (current.riding_modes || []).some(
      (mode) => !mode.distance || mode.distance <= 0
    );
    if (hasZeroDistance) {
      setFormError('Перед формированием заполните расстояние для всех режимов (больше 0).');
      return;
    }
    setFormError(null);
    await dispatch(formEstimate(estimateId));
  };


  const handleDistanceChange = (modeId: number, value: string) => {
    setDistances((prev) => ({ ...prev, [modeId]: value }));
  };

  const handleUpdateDistance = async (modeId: number) => {
    if (!estimateId) {
      return;
    }
    const distanceValue = Number(distances[modeId]);
    if (Number.isNaN(distanceValue)) {
      return;
    }
    await dispatch(updateModeDistance({ bikeChargeId: estimateId, modeId, distance: distanceValue }));
  };

  const handleDeleteMode = async (modeId: number) => {
    if (!estimateId) {
      return;
    }
    await dispatch(deleteModeFromEstimate({ bikeChargeId: estimateId, modeId }));
  };

  if (status === 'loading') {
    return (
      <div className={styles.loading}>
        <Spinner animation="border" />
      </div>
    );
  }

  if (error || !current) {
    return (
      <div className={styles.error}>
        {error || 'Заявка не найдена'}
      </div>
    );
  }

  const totalDistance = (current.riding_modes || []).reduce(
    (sum, mode) => sum + (mode.distance || 0),
    0
  );

  return (
    <div className={styles.container}>
      <div className={styles.detailCard}>
        <h2 className={styles.detailTitle}>Оценка батареи #{current.id}</h2>

        <div className={styles.fields}>
          <div className={styles.field}>
            <label className={styles.fieldLabel}>Название поездки:</label>
            <div className={styles.fieldInputWrapper}>
              <input
                type="text"
                className={`${styles.fieldInput} ${styles.fieldInputText}`}
                value={tripName}
                onChange={(event) => setTripName(event.target.value)}
                disabled={!isDraft}
              />
            </div>
          </div>
          <div className={styles.field}>
            <label className={styles.fieldLabel}>Перепад высот:</label>
            <div className={styles.fieldInputWrapper}>
              <input
                type="number"
                className={styles.fieldInput}
                value={elevationChange || '0'}
                onChange={(event) => setElevationChange(event.target.value)}
                disabled={!isDraft}
              />
              <span className={styles.fieldUnit}>м</span>
            </div>
          </div>
        </div>
        {isDraft && (
          <div className={styles.fieldsActions}>
            <Button variant="primary" onClick={handleUpdate} disabled={status === 'saving'}>
              Обновить заявку
            </Button>
          </div>
        )}

        <div className={styles.metaLine}>
          Статус: {STATUS_LABELS[current.status || ''] || current.status}
        </div>
        <div className={styles.metaLine}>Создатель: {current.creator_username || '—'}</div>
        <div className={styles.metaLine}>Модератор: {current.moderator_username || '—'}</div>
        <div className={styles.metaLine}>
          Дата создания: {current.created_at ? new Date(current.created_at).toLocaleString() : '—'}
        </div>
        <div className={styles.metaLine}>
          Дата формирования: {current.formed_at ? new Date(current.formed_at).toLocaleString() : '—'}
        </div>

        {!isDraft && (
          <div className={styles.notice}>
            Заявка в статусе "{STATUS_LABELS[current.status || ''] || current.status}" доступна только для просмотра.
          </div>
        )}
        {formError && <div className={styles.formError}>{formError}</div>}

        <div className={styles.modesSection}>
          <div className={styles.tableHeaderCard}>
            <div className={styles.tableHeader}>
              <div className={styles.tableHeaderCell}>Название</div>
              <div className={styles.tableHeaderCell}>Скорость</div>
              <div className={styles.tableHeaderCell}>Расстояние</div>
            </div>
          </div>
          <div className={styles.tableBody}>
            {(current.riding_modes || []).length === 0 && (
              <div className={styles.empty}>Нет добавленных режимов</div>
            )}
            {(current.riding_modes || []).map((mode) => (
              <div className={styles.tableRow} key={mode.mode_id}>
                <div className={styles.tableCell}>
                  <div className={styles.modeImageSmall}>
                    <img
                      src={fixImageUrl(mode.image_url)}
                      alt={mode.name}
                      className={styles.modeImg}
                      onError={(event) => {
                        const target = event.target as HTMLImageElement;
                        target.src = './placeholder.png';
                      }}
                    />
                  </div>
                  <span className={styles.modeName}>{mode.name}</span>
                </div>
                <div className={styles.tableCell}>
                  Средняя скорость: {mode.average_speed} км/ч
                </div>
                <div className={styles.tableCell}>
                  <input
                    type="number"
                    className={styles.modeDistanceInput}
                    value={distances[mode.mode_id || 0] || ''}
                    onChange={(event) =>
                      handleDistanceChange(mode.mode_id || 0, event.target.value)
                    }
                    disabled={!isDraft}
                  />
                  <span className={styles.modeDistanceUnit}>км</span>
                </div>
                {isDraft && (
                  <div className={styles.rowActions}>
                    <Button
                      size="sm"
                      variant="outline-primary"
                      onClick={() => handleUpdateDistance(mode.mode_id || 0)}
                      disabled={status === 'saving'}
                    >
                      Сохранить
                    </Button>
                    <Button
                      size="sm"
                      variant="outline-danger"
                      onClick={() => handleDeleteMode(mode.mode_id || 0)}
                      disabled={status === 'saving'}
                    >
                      Удалить
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.resultCard}>
          <div className={styles.resultLabel}>Прогнозируемый расход заряда:</div>
          <div className={styles.resultContent}>
            <div className={styles.resultValue}>
              {current.predicted_consumption ?? '-'} мАч
            </div>
            <div className={styles.resultDistance}>Общее расстояние: {totalDistance} км</div>
            {isAsyncPending && (
              <div className={styles.asyncPending}>
                <Spinner animation="border" size="sm" /> Выполняется расчет...
              </div>
            )}
          </div>
        </div>

        <div className={styles.actions}>
          {isDraft && (
            <Button variant="success" onClick={handleForm} disabled={status === 'saving'}>
              Сформировать заявку
            </Button>
          )}
        </div>
        {isDraft && (
          <div className={styles.deleteForm}>
            <button
              type="button"
              className={styles.deleteButton}
              onClick={handleDelete}
              disabled={status === 'saving'}
            >
              Удалить заявку
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
