import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { invoke } from '@tauri-apps/api/core';
import Navbar from './components/Navbar';
import Breadcrumbs from './components/Breadcrumbs';
import HomePage from './pages/HomePage';
import RidingModesListPage from './pages/RidingModesListPage';
import RidingModeDetailPage from './pages/RidingModeDetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import EstimatesListPage from './pages/EstimatesListPage';
import EstimateDetailPage from './pages/EstimateDetailPage';
import { useAppDispatch } from './store/hooks';
import { setAuthIdle, setAuthInitialized, setAuthLoading, setAuthUser } from './store/authSlice';
import { fetchActiveSessions, fetchProfile as fetchProfileRequest } from './services/plainApiEndpoints';
import { BASE_URL } from './config';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    invoke('tauri', { cmd: 'create' }).catch(() => {});
    return () => {
      invoke('tauri', { cmd: 'close' }).catch(() => {});
    };
  }, []);

  useEffect(() => {
    const loadSession = async () => {
      dispatch(setAuthLoading());
      try {
        const response = await fetchProfileRequest();
        const userData = response.data?.user ?? response.data;
        let role: 'user' | 'moderator' = 'user';
        try {
          await fetchActiveSessions();
          role = 'moderator';
        } catch {
          role = 'user';
        }
        dispatch(setAuthUser({ user: userData, role }));
      } catch (error) {
        dispatch(setAuthIdle());
      } finally {
        dispatch(setAuthInitialized());
      }
    };
    loadSession();
  }, [dispatch]);

  return (
    <Router basename={BASE_URL}>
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
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/trips" element={<EstimatesListPage />} />
            <Route path="/trips/:id" element={<EstimateDetailPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
