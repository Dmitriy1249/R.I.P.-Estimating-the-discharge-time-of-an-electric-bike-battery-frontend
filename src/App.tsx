import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Breadcrumbs from './components/Breadcrumbs';
import HomePage from './pages/HomePage';
import RidingModesListPage from './pages/RidingModesListPage';
import RidingModeDetailPage from './pages/RidingModeDetailPage';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

function App() {
  return (
    <Router>
      <div style={{ minHeight: '100vh', backgroundColor: '#fdfdfd' }}>
        <Navbar />
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px',
          marginTop: '20px'
        }}>
          <Breadcrumbs />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/riding-modes" element={<RidingModesListPage />} />
            <Route path="/riding-modes/:id" element={<RidingModeDetailPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;


