import { Navbar as BootstrapNavbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { cleanupAuthState, setAuthError, setAuthLoading, setGuest } from '../store/authSlice';
import { logoutUser as logoutUserRequest } from '../services/plainApiEndpoints';
// @ts-ignore
import styles from './Navbar.module.css';

export default function Navbar() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const auth = useAppSelector((state) => state.auth);

  const handleLogout = async () => {
    dispatch(setAuthLoading());
    try {
      await logoutUserRequest();
      cleanupAuthState(dispatch);
      dispatch(setGuest());
    } catch (error) {
      dispatch(setAuthError('Не удалось выйти'));
    }
    navigate('/');
  };

  return (
    <BootstrapNavbar bg="light" expand="lg" className="header">
      <Container className={styles.navbarContainer}>
        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" className="order-2 order-lg-1" />
        <Link 
          to="/" 
          className={`navbar-brand order-1 order-lg-2 ${styles.navbarBrand}`}
        >
          <BootstrapNavbar.Brand as="h1">
            EBIKE CHARGE
          </BootstrapNavbar.Brand>
        </Link>
        <BootstrapNavbar.Collapse id="basic-navbar-nav" className="order-3">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/riding-modes">
              Режимы езды
            </Nav.Link>
            {auth.role !== 'guest' && (
              <>
                <Nav.Link as={Link} to="/trips">
                  Поездки
                </Nav.Link>
                <Nav.Link as={Link} to="/profile">
                  Личный кабинет
                </Nav.Link>
              </>
            )}
            {auth.role === 'guest' ? (
              <>
                <Nav.Link as={Link} to="/login">
                  Вход
                </Nav.Link>
                <Nav.Link as={Link} to="/register">
                  Регистрация
                </Nav.Link>
              </>
            ) : (
              <>
                <span className={styles.userLabel}>
                  {auth.user?.username || 'Пользователь'}
                  {auth.role === 'moderator' ? ' (модератор)' : ''}
                </span>
                <Button
                  variant="outline-danger"
                  size="sm"
                  className={styles.logoutButton}
                  onClick={handleLogout}
                >
                  Выход
                </Button>
              </>
            )}
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}
