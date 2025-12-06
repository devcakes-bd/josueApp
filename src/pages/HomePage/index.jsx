import { useState } from 'react';
import styles from './HomePage.module.scss';
import Card from '@/components/common/Card';
import Modal from '@/components/common/Modal';
import ThemeManagement from '@/components/configuration/ThemeManagement';

// 1. Recibimos 'onNavigate' como una "prop" desde App.jsx
function HomePage({ user, onNavigate }) {
  const [showThemeModal, setShowThemeModal] = useState(false);

  return (
    <div className={styles.homeContainer}>
      <div className={styles.header}>
        <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div>
            <h1 className={styles.title}>Josué</h1>
            <p className={styles.slogan}>Seguimiento espiritual, pastoral</p>
          </div>
          
          <div style={{ 
            position: 'absolute',
            right: 0,
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            gap: '10px'
          }}>
            <button 
              onClick={() => setShowThemeModal(true)} 
              style={{ 
                background: 'none', 
                border: 'none', 
                fontSize: '1.5rem', 
                cursor: 'pointer',
                color: 'var(--text-secondary)'
              }}
              title="Apariencia"
            >
              🎨
            </button>
            <button 
              onClick={() => onNavigate({ page: 'configuration' })} 
              style={{ 
                background: 'none', 
                border: 'none', 
                fontSize: '1.5rem', 
                cursor: 'pointer',
                color: 'var(--text-secondary)'
              }}
              title="Configuración"
            >
              ⚙️
            </button>
          </div>
        </div>
        <p className={styles.welcome}>Bienvenido, {user.nombre}</p>
      </div>

      <div className={styles.cardsContainer}>
        {/* 2. El onClick debe estar en un 'div' que ENVUELVE la tarjeta que queremos hacer clickeable. */}
        <div onClick={() => onNavigate({ page: 'seguimientoIndividual' })}>
          <Card>
            <div className={styles.cardContent}>
              <h2>Seguimiento Individual</h2>
              <p>Gestiona y visualiza el progreso de cada miembro.</p>
            </div>
          </Card>
        </div>

        {/* Esta es la segunda tarjeta, ahora funcional */}
        <div onClick={() => onNavigate({ page: 'seguimientoGrupal' })}>
          <Card>
            <div className={styles.cardContent}>
              <h2>Seguimiento por Ministerio</h2>
              <p>Supervisa el estado y las actividades de los ministerios.</p>
            </div>
          </Card>
        </div>

        {/* Tarjeta de Informes (Solo Admin) */}
        {user.rol === 'Admin' && (
          <div onClick={() => onNavigate({ page: 'reports' })}>
            <Card>
              <div className={styles.cardContent}>
                <h2>Informes</h2>
                <p>Genera reportes detallados individuales y ministeriales.</p>
              </div>
            </Card>
          </div>
        )}
      </div>

      <Modal isOpen={showThemeModal} onClose={() => setShowThemeModal(false)} showCloseButton={true}>
        <ThemeManagement />
      </Modal>
    </div>
  );
}

export default HomePage;