import { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import RidingModeCard from '../components/RidingModeCard';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import {
  setNameFilter as setNameFilterAction,
  setSpeedMinFilter as setSpeedMinFilterAction,
  setSpeedMaxFilter as setSpeedMaxFilterAction,
  resetFilters,
} from '../store/filtersSlice';
import {
  setRidingModes,
  setRidingModesError,
  setRidingModesLoading,
} from '../store/ridingModesSlice';
import { fetchDraftFromCart } from '../store/estimateSlice';
import { fetchRidingModes as fetchRidingModesRequest } from '../services/plainApiEndpoints';
// @ts-ignore
import styles from './RidingModesListPage.module.css';

export default function RidingModesListPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const filters = useAppSelector((state) => state.filters);
  const { items: modes, status, error } = useAppSelector((state) => state.ridingModes);
  const authRole = useAppSelector((state) => state.auth.role);
  const draftId = useAppSelector((state) => state.estimate.draftId);
  const cartCount = useAppSelector((state) => state.estimate.cartCount);
  
  const [nameFilter, setNameFilter] = useState<string>(filters.name);
  const [speedMin, setSpeedMin] = useState<string>(
    filters.average_speed_min !== null ? filters.average_speed_min.toString() : ''
  );
  const [speedMax, setSpeedMax] = useState<string>(
    filters.average_speed_max !== null ? filters.average_speed_max.toString() : ''
  );

  useEffect(() => {
    setNameFilter(filters.name);
    setSpeedMin(filters.average_speed_min !== null ? filters.average_speed_min.toString() : '');
    setSpeedMax(filters.average_speed_max !== null ? filters.average_speed_max.toString() : '');
  }, [filters]);

  useEffect(() => {
    const loadModes = async () => {
      dispatch(setRidingModesLoading());
      try {
        const response = await fetchRidingModesRequest({
          status: filters.status || 'active',
          name: filters.name || undefined,
          average_speed_min: filters.average_speed_min ?? undefined,
          average_speed_max: filters.average_speed_max ?? undefined,
        });
        dispatch(setRidingModes(response.data));
      } catch (error) {
        dispatch(setRidingModesError('Не удалось загрузить режимы'));
      }
    };
    loadModes();
  }, [dispatch, filters.name, filters.average_speed_min, filters.average_speed_max, filters.status]);

  useEffect(() => {
    if (authRole !== 'guest') {
      dispatch(fetchDraftFromCart());
    }
  }, [authRole, dispatch]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    dispatch(setNameFilterAction(nameFilter.trim()));
    dispatch(setSpeedMinFilterAction(speedMin.trim() ? parseInt(speedMin.trim(), 10) : null));
    dispatch(setSpeedMaxFilterAction(speedMax.trim() ? parseInt(speedMax.trim(), 10) : null));
  };

  const handleReset = () => {
    setNameFilter('');
    setSpeedMin('');
    setSpeedMax('');
    dispatch(resetFilters());
  };

  return (
    <Container className={styles.container}>
      <div className={styles.filtersContainer}>
        <div className={styles.filtersHeader}>
          <Form onSubmit={handleSubmit} className={styles.filtersForm}>
            <Row className="g-3 align-items-end">
              <Col md={4}>
                <Form.Label>Название</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Поиск по названию"
                  value={nameFilter}
                  onChange={(e) => setNameFilter(e.target.value)}
                  className={styles.formControl}
                />
              </Col>
              <Col md={3}>
                <Form.Label>Скорость мин. (км/ч)</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="От"
                  value={speedMin}
                  onChange={(e) => setSpeedMin(e.target.value)}
                  className={styles.formControl}
                />
              </Col>
              <Col md={3}>
                <Form.Label>Скорость макс. (км/ч)</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="До"
                  value={speedMax}
                  onChange={(e) => setSpeedMax(e.target.value)}
                  className={styles.formControl}
                />
              </Col>
              <Col md={2}>
                <Button
                  type="submit"
                  variant="primary"
                  className={styles.submitButton}
                >
                  Найти
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={handleReset}
                  className={styles.resetButton}
                >
                  Сбросить
                </Button>
              </Col>
            </Row>
          </Form>
          {authRole !== 'guest' && (
            <button
              type="button"
              className={styles.draftButton}
              disabled={!draftId}
              onClick={() => draftId && navigate(`/trips/${draftId}`)}
              title={draftId ? 'Открыть черновик' : 'Черновик не создан'}
            >
              <svg viewBox="0 0 24 24" className={styles.draftIcon} aria-hidden="true">
                <path
                  d="M16 6V4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10v-2H6V6h10zm2 0h1a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3h-1v-2h1a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1h-1V6zm-2 3h-5a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h5v-6z"
                  fill="currentColor"
                />
              </svg>
              {cartCount > 0 && <span className={styles.draftBadge}>{cartCount}</span>}
            </button>
          )}
        </div>
      </div>

      {status === 'loading' && (
        <div className={styles.loadingContainer}>
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Загрузка...</span>
          </Spinner>
        </div>
      )}

      {error && (
        <div className={styles.errorContainer}>
          {error}
        </div>
      )}

      {status !== 'loading' && !error && (
        <>
          {modes.length === 0 ? (
            <p className={styles.emptyMessage}>
              Режимы не найдены
            </p>
          ) : (
            <Row className="g-4">
              {modes.map((mode) => (
                <Col key={mode.id} xs={12} sm={6} md={4} lg={3}>
                  <RidingModeCard mode={mode} />
                </Col>
              ))}
            </Row>
          )}
        </>
      )}
    </Container>
  );
}
