import styles from './RefanesListPage.module.scss';

// Lista de barrios hardcodeada o podría venir de props/servicio si fuera dinámica
const BARRIOS = ['Bello Centro', 'Niquía', 'Cabañas', 'Paris', 'Fontidueño', 'Trapiche', 'Valadares', 'Santa Ana'];

function RefanesListPage({ onNavigate }) {
  
  const handleBarrioClick = (barrio) => {
    // Navegar al detalle pasando el barrio como entidad
    onNavigate({ 
      page: 'ministerioDetail', 
      params: { 
        entity: {
          id: `Refanes - ${barrio}`,
          nombre: `Refanes: ${barrio}`,
          descripcion: `Seguimiento del grupo familiar en ${barrio}`
        } 
      } 
    });
  };

  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <button onClick={() => onNavigate({ page: 'seguimientoGrupal' })} className={styles.backButton} title="Volver">
          ←
        </button>
        <h2 className={styles.pageTitle}>Refanes</h2>
      </div>
      
      <p className={styles.description}>Seleccione un barrio para gestionar su seguimiento:</p>

      <div className={styles.grid}>
        {BARRIOS.map((barrio, index) => (
          <div key={index} className={styles.barrioCard} onClick={() => handleBarrioClick(barrio)}>
            <span className={styles.icon}>🏘️</span>
            <h3>{barrio}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RefanesListPage;
