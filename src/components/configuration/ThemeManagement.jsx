import { useTheme } from '@/context/ThemeContext';
import styles from '@/pages/ConfigurationPage/ConfigurationPage.module.scss';

function ThemeManagement() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={styles.panelContainer}>
      <h3>Apariencia</h3>
      <p className={styles.subtitle}>Personaliza la apariencia de la aplicación.</p>
      
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {/* Opción Claro */}
        <div 
          onClick={() => toggleTheme('light')}
          style={{ 
            cursor: 'pointer',
            border: theme === 'light' ? '2px solid #007aff' : '1px solid #ddd',
            borderRadius: '12px',
            padding: '10px',
            width: '150px',
            opacity: theme === 'light' ? 1 : 0.7,
            transition: 'all 0.2s'
          }}
        >
          <div style={{ 
            height: '80px', 
            background: '#f5f5f7', 
            borderRadius: '8px', 
            marginBottom: '10px',
            border: '1px solid #e5e5e5',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem'
          }}>
            ☀️
          </div>
          <div style={{ textAlign: 'center', fontWeight: '500' }}>Claro</div>
        </div>

        {/* Opción Oscuro */}
        <div 
          onClick={() => toggleTheme('dark')}
          style={{ 
            cursor: 'pointer',
            border: theme === 'dark' ? '2px solid #0a84ff' : '1px solid #ddd',
            borderRadius: '12px',
            padding: '10px',
            width: '150px',
            opacity: theme === 'dark' ? 1 : 0.7,
            transition: 'all 0.2s'
          }}
        >
          <div style={{ 
            height: '80px', 
            background: 'repeating-linear-gradient(90deg, #2c2c2e 0px, #2c2c2e 1px, #3a3a3c 1px, #3a3a3c 2px)', 
            borderRadius: '8px', 
            marginBottom: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            color: 'white'
          }}>
            🌙
          </div>
          <div style={{ textAlign: 'center', fontWeight: '500' }}>Oscuro (Metal)</div>
        </div>
      </div>
    </div>
  );
}

export default ThemeManagement;
