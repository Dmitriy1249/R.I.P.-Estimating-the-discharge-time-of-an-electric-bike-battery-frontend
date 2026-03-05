import { useState, useEffect, useMemo } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { fetchRidingMode as fetchRidingModeRequest } from '../services/plainApiEndpoints';
// @ts-ignore
import styles from './Breadcrumbs.module.css';

interface BreadcrumbItem {
  label: string;
  path: string;
}

export default function Breadcrumbs() {
  const location = useLocation();
  const [modeName, setModeName] = useState<string | null>(null);

  useEffect(() => {
    const pathnames = location.pathname.split('/').filter((x) => x);
    
    const ridingModesIndex = pathnames.indexOf('riding-modes');
    if (ridingModesIndex >= 0 && ridingModesIndex < pathnames.length - 1) {
      const modeId = pathnames[ridingModesIndex + 1];
      
      if (modeId && !isNaN(Number(modeId))) {
        fetchRidingModeRequest(modeId)
          .then((response) => setModeName(response.data?.name || null))
          .catch(() => {});
        return;
      }
    }
    
    setModeName(null);
  }, [location.pathname]);
  
  const breadcrumbs = useMemo((): BreadcrumbItem[] => {
    const pathnames = location.pathname.split('/').filter((x) => x);
    const breadcrumbItems: BreadcrumbItem[] = [
      { label: 'Главная', path: '/' }
    ];

    if (pathnames.length === 0) {
      return [];
    }

    let currentPath = '';
    
    // @ts-ignore
    pathnames.forEach((pathname, index) => {
      currentPath += `/${pathname}`;
      
      if (pathname === 'riding-modes') {
        breadcrumbItems.push({ label: 'Режимы езды', path: currentPath });
      } else if (pathname === 'login') {
        breadcrumbItems.push({ label: 'Вход', path: currentPath });
      } else if (pathname === 'register') {
        breadcrumbItems.push({ label: 'Регистрация', path: currentPath });
      } else if (pathname === 'profile') {
        breadcrumbItems.push({ label: 'Личный кабинет', path: currentPath });
      } else if (pathname === 'trips') {
        breadcrumbItems.push({ label: 'Поездки', path: currentPath });
      } else if (!isNaN(Number(pathname))) {
        const previous = pathnames[index - 1];
        const label =
          previous === 'riding-modes'
            ? modeName || `Режим #${pathname}`
            : previous === 'trips'
              ? `Поездка #${pathname}`
              : `#${pathname}`;
        breadcrumbItems.push({ label, path: currentPath });
      }
    });

    return breadcrumbItems;
  }, [location.pathname, modeName]);

  if (breadcrumbs.length === 0) {
    return null;
  }

  return (
    <nav aria-label="breadcrumb" className={styles.breadcrumb}>
      <ol className={styles.breadcrumbList}>
        {breadcrumbs.map((crumb, index) => (
          <li key={crumb.path} className={styles.breadcrumbItem}>
            {index > 0 && (
              <span className={styles.separator}>›</span>
            )}
            {index === breadcrumbs.length - 1 ? (
              <span className={styles.breadcrumbCurrent}>
                {crumb.label}
              </span>
            ) : (
              <Link
                to={crumb.path}
                className={styles.breadcrumbLink}
              >
                {crumb.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
