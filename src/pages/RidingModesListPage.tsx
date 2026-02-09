import { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Spinner } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom';
import { RidingMode, RidingModeFilters } from '../types';
import { fetchRidingModes } from '../services/api';
import RidingModeCard from '../components/RidingModeCard';
import styles from './RidingModesListPage.module.css';

export default function RidingModesListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [modes, setModes] = useState<RidingMode[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  
  const [nameFilter, setNameFilter] = useState<string>(
    searchParams.get('name') || ''
  );
  const [speedMin, setSpeedMin] = useState<string>(
    searchParams.get('speed_min') || ''
  );
  const [speedMax, setSpeedMax] = useState<string>(
    searchParams.get('speed_max') || ''
  );

  useEffect(() => {
    loadModes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const loadModes = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const filters: RidingModeFilters = {
        status: 'active',
      };
      
      const nameParam = searchParams.get('name');
      const speedMinParam = searchParams.get('speed_min');
      const speedMaxParam = searchParams.get('speed_max');
      
      if (nameParam) {
        filters.name = nameParam;
      }
      if (speedMinParam) {
        filters.average_speed_min = parseInt(speedMinParam, 10);
      }
      if (speedMaxParam) {
        filters.average_speed_max = parseInt(speedMaxParam, 10);
      }
      
      const data = await fetchRidingModes(filters);
      setModes(data);
    } catch (err) {
      setError('Ошибка загрузки данных');
      console.error('Error loading modes:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const params = new URLSearchParams();
    
    if (nameFilter.trim()) {
      params.set('name', nameFilter.trim());
    }
    if (speedMin.trim()) {
      params.set('speed_min', speedMin.trim());
    }
    if (speedMax.trim()) {
      params.set('speed_max', speedMax.trim());
    }
    
    setSearchParams(params);
  };

  const handleReset = () => {
    setNameFilter('');
    setSpeedMin('');
    setSpeedMax('');
    setSearchParams({});
  };

  return (
    <Container className={styles.container}>
      <div className={styles.filtersContainer}>
        <Form onSubmit={handleSubmit}>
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
      </div>

      {loading && (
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

      {!loading && !error && (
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
