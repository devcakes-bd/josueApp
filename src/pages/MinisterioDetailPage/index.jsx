import { useState, useEffect } from 'react';
import { getSeguimientosByMinisterio, saveSeguimientoMinisterio } from '@/services/mockDataService';
import Button from '@/components/common/Button';
import styles from './MinisterioDetailPage.module.scss';

function MinisterioDetailPage({ user, onNavigate, entity }) {
  const [activeTab, setActiveTab] = useState('notas'); // 'notas' | 'historial'
  const [observacion, setObservacion] = useState('');
  const [historial, setHistorial] = useState([]);
  const [loadingHistorial, setLoadingHistorial] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (entity?.id) {
      loadHistorial();
    }
  }, [entity]);

  const loadHistorial = async () => {
    setLoadingHistorial(true);
    try {
      const data = await getSeguimientosByMinisterio(entity.id);
      setHistorial(data);
    } catch (error) {
      console.error("Error cargando historial", error);
    } finally {
      setLoadingHistorial(false);
    }
  };

  const handleSaveNota = async () => {
    if (!observacion.trim()) return;
    
    setSaving(true);
    try {
      const newNota = {
        ministerioId: entity.id,
        autor: user?.nombre || 'Usuario',
        observacion: observacion
      };
      
      await saveSeguimientoMinisterio(newNota);
      await loadHistorial(); // Recargar historial
      
      setObservacion('');
      alert('Nota guardada correctamente');
      setActiveTab('historial'); // Cambiar a historial para ver la nota
    } catch (error) {
      console.error("Error al guardar", error);
      alert('Error al guardar la nota');
    } finally {
      setSaving(false);
    }
  };

  // Determinar a dónde volver
  const handleBack = () => {
    // Si es un barrio (string id que empieza con 'Refanes -'), volvemos a la lista de refanes
    if (typeof entity.id === 'string' && entity.id.startsWith('Refanes -')) {
      onNavigate({ page: 'refanesList' });
    } else {
      // Si es un ministerio normal, volvemos a la lista de grupos
      onNavigate({ page: 'seguimientoGrupal' });
    }
  };

  if (!entity) return <div>Cargando...</div>;

  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <button onClick={handleBack} className={styles.backButton} title="Volver">
          ←
        </button>
        <h2 className={styles.pageTitle}>{entity.nombre}</h2>
      </div>

      <div className={styles.content}>
        <div className={styles.tabs}>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'notas' ? styles.active : ''}`}
            onClick={() => setActiveTab('notas')}
          >
            Nueva Nota
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'historial' ? styles.active : ''}`}
            onClick={() => setActiveTab('historial')}
          >
            Historial ({historial.length})
          </button>
        </div>

        {activeTab === 'notas' && (
          <div className={styles.noteForm}>
            <textarea
              placeholder="Escribe una observación o nota de seguimiento..."
              value={observacion}
              onChange={(e) => setObservacion(e.target.value)}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button onClick={handleSaveNota} disabled={saving || !observacion.trim()}>
                {saving ? 'Guardando...' : 'Guardar Nota'}
              </Button>
            </div>
          </div>
        )}

        {activeTab === 'historial' && (
          <div>
            {loadingHistorial ? (
              <p className={styles.emptyState}>Cargando historial...</p>
            ) : historial.length > 0 ? (
              <table className={styles.historialTable}>
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Autor</th>
                    <th>Observación</th>
                  </tr>
                </thead>
                <tbody>
                  {historial.map(h => (
                    <tr key={h.id}>
                      <td>{h.fecha}</td>
                      <td>{h.autor}</td>
                      <td>{h.observacion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className={styles.emptyState}>No hay seguimientos registrados aún.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default MinisterioDetailPage;
