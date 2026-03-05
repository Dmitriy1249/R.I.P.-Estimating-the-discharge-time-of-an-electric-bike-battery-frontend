import { useEffect, useState } from 'react';
import { Button, Card, Form, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setAuthError, setAuthLoading, setAuthUser } from '../store/authSlice';
import { fetchActiveSessions, loginUser as loginUserRequest } from '../services/plainApiEndpoints';
// @ts-ignore
import styles from './LoginPage.module.css';

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const auth = useAppSelector((state) => state.auth);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (auth.role !== 'guest') {
      navigate('/trips');
    }
  }, [auth.role, navigate]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    dispatch(setAuthLoading());
    try {
      const response = await loginUserRequest({ username: username.trim(), password });
      let role: 'user' | 'moderator' = 'user';
      try {
        await fetchActiveSessions();
        role = 'moderator';
      } catch {
        role = 'user';
      }
      const userData = response.data?.user ?? response.data;
      dispatch(setAuthUser({ user: userData, role }));
    } catch (error) {
      dispatch(setAuthError('Неверный логин или пароль'));
    }
  };

  return (
    <div className={styles.container}>
      <Card className={styles.card}>
        <Card.Body>
          <Card.Title>Вход</Card.Title>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="loginUsername">
              <Form.Label>Логин</Form.Label>
              <Form.Control
                type="text"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="username"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="loginPassword">
              <Form.Label>Пароль</Form.Label>
              <Form.Control
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                required
              />
            </Form.Group>
            {auth.error && <div className={styles.error}>{auth.error}</div>}
            <Button type="submit" variant="primary" disabled={auth.status === 'loading'}>
              {auth.status === 'loading' ? <Spinner size="sm" animation="border" /> : 'Войти'}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}
