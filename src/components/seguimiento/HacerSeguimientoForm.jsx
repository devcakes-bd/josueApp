import { useState, useEffect } from 'react';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Modal from '@/components/common/Modal';
import styles from './HacerSeguimientoForm.module.scss';
import { saveSeguimiento, getSeguimientosByIntegrante } from '@/services/mockDataService';

function HacerSeguimientoForm({ integrante, onVolver }) {
  const [observacion, setObservacion] = useState('');
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [countdown, setCountdown] = useState(10);
  
  // Estados para el histórico
  const [showHistorial, setShowHistorial] = useState(false);
  const [historial, setHistorial] = useState([]);
  const [loadingHistorial, setLoadingHistorial] = useState(false);
  const [selectedNota, setSelectedNota] = useState(null); // Para ver detalle

  const currentDate = new Date().toLocaleDateString('es-CO');

  // Efecto para el contador de cierre automático
  useEffect(() => {
    let timer;
    if (isSuccessModalOpen && countdown > 0) {
      timer = setTimeout(() => setCountdown(c => c - 1), 1000);
    } else if (isSuccessModalOpen && countdown === 0) {
      handleCloseSuccess();
    }
    return () => clearTimeout(timer);
  }, [isSuccessModalOpen, countdown]);

  const handleSave = async () => {
    if (!observacion.trim()) return;

    // Guardar usando el servicio mock
    await saveSeguimiento({
      integranteId: integrante.id,
      autor: 'Usuario Actual', // Podría venir del contexto de auth
      observacion: observacion
    });

    // Mostrar modal de éxito e iniciar contador
    setCountdown(10);
    setIsSuccessModalOpen(true);
  };

  const handleCloseSuccess = () => {
    setIsSuccessModalOpen(false);
    setObservacion(''); // Limpiar campo
    onVolver(); // Volver a la lista
  };

  const handleSalir = () => {
    if (observacion.trim() !== '') {
      setIsExitModalOpen(true);
    } else {
      onVolver();
    }
  };

  const toggleHistorial = async () => {
    if (!showHistorial) {
      setLoadingHistorial(true);
      const data = await getSeguimientosByIntegrante(integrante.id);
      setHistorial(data);
      setLoadingHistorial(false);
    }
    setShowHistorial(!showHistorial);
  };

  return (
    <div className={styles.container}>
      <Card>
        <div className={styles.header}>
          <div className={styles.headerInfo}>
            <h3>{`${integrante.primer_nombre} ${integrante.primer_apellido}`}</h3>
            <p><strong>Documento:</strong> {integrante.numero_documento}</p>
            <p><strong>Fecha:</strong> {currentDate}</p>
          </div>
          <Button onClick={toggleHistorial} className={styles.historialBtn}>
            {showHistorial ? 'Ocultar Histórico' : '📜 Ver Histórico'}
          </Button>
        </div>

        {showHistorial && (
          <div className={styles.historialSection}>
            <h4>Historial de Seguimientos</h4>
            {loadingHistorial ? (
              <p>Cargando...</p>
            ) : (
              <table className={styles.historialTable}>
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Autor</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {historial.length > 0 ? (
                    historial.map(h => (
                      <tr key={h.id}>
                        <td>{h.fecha}</td>
                        <td>{h.autor}</td>
                        <td>
                          <button 
                            className={styles.iconBtn} 
                            onClick={() => setSelectedNota(h)}
                            title="Ver nota"
                          >
                            👁️
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3">No hay seguimientos registrados.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
        )}

        <div className={styles.formSection}>
          <label>Nueva Observación de Seguimiento</label>
          <textarea
            value={observacion}
            onChange={(e) => setObservacion(e.target.value)}
            placeholder="Escriba los detalles del seguimiento aquí..."
            className={styles.textArea}
          />
        </div>
      </Card>
      
      <div className={styles.footerButtons}>
        <Button onClick={handleSave} disabled={!observacion.trim()}>Guardar</Button>
        <Button onClick={() => setObservacion('')} className={styles.cancelBtn}>Cancelar</Button>
        <Button onClick={handleSalir} className={styles.cancelBtn}>Salir</Button>
      </div>

      {/* Modal de Confirmación al Salir */}
      <Modal isOpen={isExitModalOpen} onClose={() => setIsExitModalOpen(false)}>
        <h2>Cambios sin Guardar</h2>
        <p>¿Desea guardar los cambios antes de salir?</p>
        <div className={styles.modalButtons}>
          <Button onClick={() => { setIsExitModalOpen(false); handleSave(); }}>Sí, Guardar</Button>
          <Button onClick={onVolver} className={styles.cancelBtn}>No, Salir</Button>
        </div>
      </Modal>

      {/* Modal de Éxito con Contador */}
      <Modal isOpen={isSuccessModalOpen} onClose={() => {}}> {/* No permitir cerrar con click afuera */}
        <div className={styles.successModal}>
          <h2>✅ Guardado Exitoso</h2>
          <p>El seguimiento se ha registrado correctamente.</p>
          <div className={styles.timer}>
            Cerrando en <strong>{countdown}</strong> segundos...
          </div>
          <Button onClick={handleCloseSuccess}>Cerrar Ahora</Button>
        </div>
      </Modal>

      {/* Modal de Detalle de Nota Histórica */}
      <Modal isOpen={!!selectedNota} onClose={() => setSelectedNota(null)}>
        {selectedNota && (
          <div className={styles.detalleNota}>
            <h3>Detalle de Seguimiento</h3>
            <p><strong>Fecha:</strong> {selectedNota.fecha}</p>
            <p><strong>Autor:</strong> {selectedNota.autor}</p>
            <div className={styles.notaContent}>
              <p>{selectedNota.observacion}</p>
            </div>
            <div className={styles.modalButtons}>
              <Button onClick={() => setSelectedNota(null)}>Cerrar</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default HacerSeguimientoForm;