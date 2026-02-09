import { useState, useEffect, useMemo } from 'react';
import { useLocation, useParams, Link } from 'react-router-dom';
import { fetchRidingMode } from '../services/api';
import styles from './Breadcrumbs.module.css';

interface BreadcrumbItem {
  label: string;
  path: string;
}

export default function Breadcrumbs() {
  const location = useLocation();
  const params = useParams<{ id?: string }>();
  const [modeName, setModeName] = useState<string | null>(null);

  useEffect(() => {
    const pathnames = location.pathname.split('/').filter((x) => x);
    
    // Ищем ID режима в пути (после 'riding-modes')
    const ridingModesIndex = pathnames.indexOf('riding-modes');
    if (ridingModesIndex >= 0 && ridingModesIndex < pathnames.length - 1) {
      const modeId = pathnames[ridingModesIndex + 1];
      
      if (modeId && !isNaN(Number(modeId))) {
        fetchRidingMode(parseInt(modeId, 10))
          .then((mode) => {
            if (mode) {
              setModeName(mode.name);
            }
          })
          .catch(() => {
            // Игнорируем ошибки, используем ID по умолчанию
          });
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
    
    pathnames.forEach((pathname, index) => {
      currentPath += `/${pathname}`;
      
      if (pathname === 'riding-modes') {
        breadcrumbItems.push({ label: 'Режимы езды', path: currentPath });
      } else if (!isNaN(Number(pathname))) {
        // Используем название режима если загружено, иначе ID
        const label = modeName || `Режим #${pathname}`;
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
