import { useEffect, useMemo } from 'react';
import { Button, Form, Spinner, Table } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  setEstimateCreatorFilter,
  setEstimateFormedFrom,
  setEstimateFormedTo,
  setEstimateStatusFilter,
} from '../store/estimateFiltersSlice';
import { fetchEstimates } from '../store/estimatesSlice';
import { moderateEstimate } from '../store/estimateSlice';
// @ts-ignore
import styles from './EstimatesListPage.module.css';

const STATUS_LABELS: Record<string, string> = {
  draft: 'Черновик',
  deleted: 'Удалена',
  formed: 'Сформирована',
  completed: 'Завершена',
  rejected: 'Отклонена',
};

export default function EstimatesListPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { items, status, error, lastUpdated } = useAppSelector((state) => state.estimates);
  const filters = useAppSelector((state) => state.estimateFilters);
  const role = useAppSelector((state) => state.auth.role);
  const username = useAppSelector((state) => state.auth.user?.username);
  const authInitialized = useAppSelector((state) => state.auth.initialized);

  useEffect(() => {
    if (!authInitialized) {
      return;
    }
    if (role === 'guest') {
      navigate('/');
      return;
    }
    dispatch(
      fetchEstimates({
        status: filters.status || undefined,
        formedFrom: filters.formedFrom || undefined,
        formedTo: filters.formedTo || undefined,
      })
    );
  }, [authInitialized, dispatch, filters.status, filters.formedFrom, filters.formedTo, navigate, role]);

  useEffect(() => {
    if (!authInitialized || role === 'guest') {
      return;
    }
    const interval = setInterval(() => {
      dispatch(
        fetchEstimates({
          status: filters.status || undefined,
          formedFrom: filters.formedFrom || undefined,
          formedTo: filters.formedTo || undefined,
        })
      );
    }, 10000);
    return () => clearInterval(interval);
  }, [authInitialized, dispatch, filters.status, filters.formedFrom, filters.formedTo, role]);

  const filteredItems = useMemo(() => {
    let result = items;
    if (role !== 'moderator' && username) {
      result = result.filter((item) => item.creator_username === username);
    } else if (filters.creator) {
      result = result.filter((item) =>
        item.creator_username?.toLowerCase().includes(filters.creator.toLowerCase())
      );
    }
    return result;
  }, [filters.creator, items, role, username]);

  const handleModerate = async (id: number, nextStatus: 'completed' | 'rejected') => {
    await dispatch(moderateEstimate({ id, status: nextStatus }));
    navigate(`/trips/${id}`);
    dispatch(
      fetchEstimates({
        status: filters.status || undefined,
        formedFrom: filters.formedFrom || undefined,
        formedTo: filters.formedTo || undefined,
      })
    );
  };

  return (
    <div className={styles.container}>
      <div className={styles.filterPanel}>
        <Form className={styles.filterForm}>
          <Form.Group>
            <Form.Label>Статус</Form.Label>
            <Form.Select
              value={filters.status}
              onChange={(event) => dispatch(setEstimateStatusFilter(event.target.value))}
            >
              <option value="">Все</option>
              <option value="draft">Черновики</option>
              <option value="formed">Сформированные</option>
              <option value="completed">Завершенные</option>
              <option value="rejected">Отклоненные</option>
            </Form.Select>
          </Form.Group>
          <Form.Group>
            <Form.Label>Дата с</Form.Label>
            <Form.Control
              type="date"
              value={filters.formedFrom}
              onChange={(event) => dispatch(setEstimateFormedFrom(event.target.value))}
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Дата по</Form.Label>
            <Form.Control
              type="date"
              value={filters.formedTo}
              onChange={(event) => dispatch(setEstimateFormedTo(event.target.value))}
            />
          </Form.Group>
          {role === 'moderator' && (
            <Form.Group>
              <Form.Label>Создатель</Form.Label>
              <Form.Control
                type="text"
                placeholder="Фильтр по логину"
                value={filters.creator}
                onChange={(event) => dispatch(setEstimateCreatorFilter(event.target.value))}
              />
            </Form.Group>
          )}
        </Form>
        <div className={styles.pollingInfo}>
          Последнее обновление: {lastUpdated ? new Date(lastUpdated).toLocaleTimeString() : '—'}
        </div>
      </div>

      {status === 'loading' && (
        <div className={styles.loading}>
          <Spinner animation="border" />
        </div>
      )}

      {error && <div className={styles.error}>{error}</div>}

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>ID</th>
            <th>Поездка</th>
            <th>Статус</th>
            <th>Создатель</th>
            <th>Дата формирования</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {filteredItems.length === 0 && (
            <tr>
              <td colSpan={6} className={styles.empty}>
                Заявок нет
              </td>
            </tr>
          )}
          {filteredItems.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.trip_name || 'Без названия'}</td>
              <td>{STATUS_LABELS[item.status || ''] || item.status}</td>
              <td>{item.creator_username || '—'}</td>
              <td>{item.formed_at ? new Date(item.formed_at).toLocaleDateString() : '—'}</td>
              <td className={styles.actions}>
                <Button as={Link} to={`/trips/${item.id}`} size="sm" variant="outline-primary">
                  Открыть
                </Button>
                {role === 'moderator' && item.status === 'formed' && (
                  <>
                    <Button
                      size="sm"
                      variant="success"
                      onClick={() => handleModerate(item.id ?? 0, 'completed')}
                    >
                      Завершить
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleModerate(item.id ?? 0, 'rejected')}
                    >
                      Отклонить
                    </Button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
