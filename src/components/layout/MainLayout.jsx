import { useTheme } from '@/context/ThemeContext';
import styles from './MainLayout.module.scss';

const MainLayout = ({ children }) => {
  const { theme } = useTheme();

  return (
    <div className={styles.layoutContainer} data-theme={theme}>
      <div className={styles.contentWrapper}>
        {children}
      </div>
    </div>
  );
};

export default MainLayout;
