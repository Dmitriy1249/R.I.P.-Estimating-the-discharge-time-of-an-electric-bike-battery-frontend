import { Navbar as BootstrapNavbar, Nav, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

export default function Navbar() {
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
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}
