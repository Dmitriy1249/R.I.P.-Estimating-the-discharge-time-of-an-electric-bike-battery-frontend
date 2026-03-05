import { useState } from 'react';
import { Button, Card, Form, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setAuthError, setAuthIdle, setAuthLoading } from '../store/authSlice';
import { registerUser as registerUserRequest } from '../services/plainApiEndpoints';
// @ts-ignore
import styles from './RegisterPage.module.css';

export default function RegisterPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const auth = useAppSelector((state) => state.auth);
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    first_name: '',
    last_name: '',
  });

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    dispatch(setAuthLoading());
    try {
      await registerUserRequest(form);
      dispatch(setAuthIdle());
      navigate('/login');
    } catch (error) {
      dispatch(setAuthError('Не удалось зарегистрировать пользователя'));
    }
  };

  return (
    <div className={styles.container}>
      <Card className={styles.card}>
        <Card.Body>
          <Card.Title>Регистрация</Card.Title>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="registerUsername">
              <Form.Label>Логин</Form.Label>
              <Form.Control
                type="text"
                value={form.username}
                onChange={(event) => handleChange('username', event.target.value)}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="registerEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={form.email}
                onChange={(event) => handleChange('email', event.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="registerPassword">
              <Form.Label>Пароль</Form.Label>
              <Form.Control
                type="password"
                value={form.password}
                onChange={(event) => handleChange('password', event.target.value)}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="registerFirstName">
              <Form.Label>Имя</Form.Label>
              <Form.Control
                type="text"
                value={form.first_name}
                onChange={(event) => handleChange('first_name', event.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="registerLastName">
              <Form.Label>Фамилия</Form.Label>
              <Form.Control
                type="text"
                value={form.last_name}
                onChange={(event) => handleChange('last_name', event.target.value)}
              />
            </Form.Group>
            {auth.error && <div className={styles.error}>{auth.error}</div>}
            <Button type="submit" variant="success" disabled={auth.status === 'loading'}>
              {auth.status === 'loading' ? <Spinner size="sm" animation="border" /> : 'Создать аккаунт'}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}
