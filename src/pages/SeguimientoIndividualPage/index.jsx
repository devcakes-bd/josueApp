import { useState } from 'react';
import styles from './SeguimientoIndividualPage.module.scss';
import IntegrantesList from '@/components/seguimiento/IntegrantesList';
import HacerSeguimientoForm from '@/components/seguimiento/HacerSeguimientoForm';

function SeguimientoIndividualPage({ user, onNavigate }) {
  // Estado para controlar qué vista mostramos ('list' o 'form')
  const [currentView, setCurrentView] = useState('list');
  // Estado para saber qué integrante hemos seleccionado para hacerle seguimiento
  const [selectedIntegrante, setSelectedIntegrante] = useState(null);

  // Función para cambiar a la vista de formulario
  const handleHacerSeguimiento = (integrante) => {
    setSelectedIntegrante(integrante);
    setCurrentView('form');
  };

  // Función para volver a la lista
  const handleVolverALista = () => {
    setSelectedIntegrante(null);
    setCurrentView('list');
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.header}>
        <h1 className={styles.title}>Josué</h1>
        <p className={styles.slogan}>Seguimiento espiritual, pastoral</p>
      </div>

      {currentView === 'list' ? (
        <IntegrantesList onNavigate={onNavigate} onHacerSeguimiento={handleHacerSeguimiento} />
      ) : (
        <HacerSeguimientoForm 
          integrante={selectedIntegrante} 
          onVolver={handleVolverALista}
        />
      )}
    </div>
  );
}

export default SeguimientoIndividualPage;