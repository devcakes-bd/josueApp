import { useState } from 'react';
import UserManagement from '@/components/configuration/UserManagement';
import MinistryManagement from '@/components/configuration/MinistryManagement';
import styles from './ConfigurationPage.module.scss';

function ConfigurationPage({ onNavigate, user }) {
  const [activeTab, setActiveTab] = useState('usuarios'); // 'usuarios' | 'ministerios'

  // Verificación simple de rol (en una app real esto sería más robusto)
  if (user?.rol !== 'Admin') {
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <button onClick={() => onNavigate({ page: 'home' })} className={styles.backButton}>←</button>
          <h2 className={styles.title}>Configuración</h2>
        </div>
        <div className={styles.contentArea}>
          <p>Lo sentimos, no tienes permisos para acceder a esta sección.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button onClick={() => onNavigate({ page: 'home' })} className={styles.backButton} title="Volver">
          ←
        </button>
        <h2 className={styles.title}>Configuración</h2>
      </div>

      <div className={styles.layout}>
        <nav className={styles.sidebar}>
          <button 
            className={`${styles.navItem} ${activeTab === 'usuarios' ? styles.active : ''}`}
            onClick={() => setActiveTab('usuarios')}
          >
            👥 Gestión de Usuarios
          </button>
          <button 
            className={`${styles.navItem} ${activeTab === 'ministerios' ? styles.active : ''}`}
            onClick={() => setActiveTab('ministerios')}
          >
            🏛️ Gestión de Ministerios
          </button>
        </nav>

        <main className={styles.contentArea}>
          {activeTab === 'usuarios' && <UserManagement />}
          {activeTab === 'ministerios' && <MinistryManagement />}
        </main>
      </div>
    </div>
  );
}

export default ConfigurationPage;
