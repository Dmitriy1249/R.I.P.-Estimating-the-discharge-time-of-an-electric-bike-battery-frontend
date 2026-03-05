import { useEffect, useState } from 'react';
import { Button, Card, Form, Spinner } from 'react-bootstrap';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setAuthError, setAuthLoading, setAuthProfile } from '../store/authSlice';
import { fetchProfile, updateProfile as updateProfileRequest } from '../services/plainApiEndpoints';
// @ts-ignore
import styles from './ProfilePage.module.css';

export default function ProfilePage() {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);
  const [form, setForm] = useState({
    email: '',
    first_name: '',
    last_name: '',
    password: '',
    passwordConfirm: '',
  });
  const [localError, setLocalError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    const loadProfile = async () => {
      dispatch(setAuthLoading());
      try {
        const response = await fetchProfile();
        const userData = response.data?.user ?? response.data;
        dispatch(setAuthProfile(userData));
      } catch (error) {
        dispatch(setAuthError('Не удалось загрузить профиль'));
      }
    };
    loadProfile();
  }, [dispatch]);

  useEffect(() => {
    if (auth.user) {
      setForm((prev) => ({
        ...prev,
        email: auth.user?.email || '',
        first_name: auth.user?.first_name || '',
        last_name: auth.user?.last_name || '',
      }));
    }
  }, [auth.user]);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLocalError(null);
    setSuccessMessage(null);

    if (form.password && form.password !== form.passwordConfirm) {
      setLocalError('Пароли не совпадают');
      return;
    }

    const payload = {
      email: form.email,
      first_name: form.first_name,
      last_name: form.last_name,
      password: form.password || undefined,
    };

    dispatch(setAuthLoading());
    try {
      const response = await updateProfileRequest(payload);
      const userData = response.data?.user ?? response.data;
      dispatch(setAuthProfile(userData));
      setSuccessMessage('Профиль обновлен');
      setForm((prev) => ({ ...prev, password: '', passwordConfirm: '' }));
    } catch (error) {
      dispatch(setAuthError('Не удалось обновить профиль'));
    }
  };

  return (
    <div className={styles.container}>
      <Card className={styles.card}>
        <Card.Body>
          <Card.Title>Личный кабинет</Card.Title>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="profileUsername">
              <Form.Label>Логин</Form.Label>
              <Form.Control
                type="text"
                value={auth.user?.username || ''}
                disabled
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="profileFirstName">
              <Form.Label>Имя</Form.Label>
              <Form.Control
                type="text"
                value={form.first_name}
                onChange={(event) => handleChange('first_name', event.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="profileLastName">
              <Form.Label>Фамилия</Form.Label>
              <Form.Control
                type="text"
                value={form.last_name}
                onChange={(event) => handleChange('last_name', event.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="profilePassword">
              <Form.Label>Новый пароль</Form.Label>
              <Form.Control
                type="password"
                value={form.password}
                onChange={(event) => handleChange('password', event.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="profilePasswordConfirm">
              <Form.Label>Повторите пароль</Form.Label>
              <Form.Control
                type="password"
                value={form.passwordConfirm}
                onChange={(event) => handleChange('passwordConfirm', event.target.value)}
              />
            </Form.Group>
            {(auth.error || localError) && (
              <div className={styles.error}>{auth.error || localError}</div>
            )}
            {successMessage && <div className={styles.success}>{successMessage}</div>}
            <Button type="submit" variant="primary" disabled={auth.status === 'loading'}>
              {auth.status === 'loading' ? <Spinner size="sm" animation="border" /> : 'Сохранить'}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}
