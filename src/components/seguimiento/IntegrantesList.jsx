import { useState, useEffect } from 'react';
import { getAllIntegrantes } from '@/services/integrantesService';
import { getSeguimientosByIntegrante } from '@/services/mockDataService';
import Input from '@/components/common/Input';
import Modal from '@/components/common/Modal';
import Button from '@/components/common/Button';
import styles from './IntegrantesList.module.scss';

function IntegrantesList({ onNavigate, onHacerSeguimiento }) {
  const [integrantes, setIntegrantes] = useState([]);
  const [filtro, setFiltro] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;

  // Estados para el manejo de histórico
  const [modalHistorialOpen, setModalHistorialOpen] = useState(false);
  const [modalNoHistorialOpen, setModalNoHistorialOpen] = useState(false);
  const [selectedIntegranteHistorial, setSelectedIntegranteHistorial] = useState(null);
  const [historialData, setHistorialData] = useState([]);
  const [loadingHistorial, setLoadingHistorial] = useState(false);

  useEffect(() => {
    const cargarDatos = async () => {
      const data = await getAllIntegrantes();
      setIntegrantes(data.filter(i => i.id)); // Filtramos filas vacías del CSV
    };
    cargarDatos();
  }, []);

  // Lógica de búsqueda y paginación
  const integrantesFiltrados = integrantes.filter(i =>
    i.primer_nombre.toLowerCase().includes(filtro.toLowerCase()) ||
    i.primer_apellido.toLowerCase().includes(filtro.toLowerCase()) ||
    i.numero_documento.includes(filtro)
  );

  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = integrantesFiltrados.slice(indexOfFirstRecord, indexOfLastRecord);
  const nPages = Math.ceil(integrantesFiltrados.length / recordsPerPage);

  // Manejador para "Ver Seguimientos"
  const handleVerSeguimientos = async (integrante) => {
    setSelectedIntegranteHistorial(integrante);
    setLoadingHistorial(true);
    
    try {
      const data = await getSeguimientosByIntegrante(integrante.id);
      
      if (data && data.length > 0) {
        setHistorialData(data);
        setModalHistorialOpen(true);
      } else {
        setModalNoHistorialOpen(true);
      }
    } catch (error) {
      console.error("Error al cargar historial:", error);
    } finally {
      setLoadingHistorial(false);
    }
  };

  const handleCrearNotaDesdeModal = () => {
    setModalNoHistorialOpen(false);
    onHacerSeguimiento(selectedIntegranteHistorial);
  };

  return (
    <div>
      <div className={styles.toolbar}>
        <button onClick={() => onNavigate({ page: 'home' })} className={styles.backButton} title="Volver">
          ←
        </button>
        <h2 className={styles.viewTitle}>Seguimiento Individual</h2>
      </div>

      <Input
        label="Buscar Integrante"
        placeholder="Buscar por nombre o documento..."
        value={filtro}
        onChange={(e) => {
          setFiltro(e.target.value);
          setCurrentPage(1); // Resetear a la primera página con cada búsqueda
        }}
      />
      
      <table className={styles.grid}>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Documento</th>
            <th>Teléfono</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {currentRecords.map(integrante => (
            <tr key={integrante.id}>
              <td data-label="Nombre">{`${integrante.primer_nombre} ${integrante.primer_apellido}`}</td>
              <td data-label="Documento">{integrante.numero_documento}</td>
              <td data-label="Teléfono">{integrante.telefono}</td>
              <td data-label="Acciones">
                <div className={styles.actionButtons}>
                  <button onClick={() => onHacerSeguimiento(integrante)} className={styles.actionBtn}>Hacer Seguimiento</button>
                  <button 
                    onClick={() => handleVerSeguimientos(integrante)} 
                    className={`${styles.actionBtn} ${styles.secondary}`}
                    disabled={loadingHistorial}
                  >
                    {loadingHistorial && selectedIntegranteHistorial?.id === integrante.id ? 'Cargando...' : 'Ver Seguimientos'}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Paginación */}
      <div className={styles.pagination}>
        {Array.from({ length: nPages }, (_, i) => i + 1).map(pageNumber => (
          <button key={pageNumber} onClick={() => setCurrentPage(pageNumber)} className={currentPage === pageNumber ? styles.activePage : ''}>
            {pageNumber}
          </button>
        ))}
      </div>

      {/* Modal: Historial Existente */}
      <Modal isOpen={modalHistorialOpen} onClose={() => setModalHistorialOpen(false)}>
        <h2>Historial de {selectedIntegranteHistorial?.primer_nombre}</h2>
        <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
          <table className={styles.historialTable}>
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Autor</th>
                <th>Observación</th>
              </tr>
            </thead>
            <tbody>
              {historialData.map(h => (
                <tr key={h.id}>
                  <td>{h.fecha}</td>
                  <td>{h.autor}</td>
                  <td>{h.observacion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={styles.modalActions}>
          <Button onClick={() => setModalHistorialOpen(false)}>Cerrar</Button>
        </div>
      </Modal>

      {/* Modal: Sin Historial */}
      <Modal isOpen={modalNoHistorialOpen} onClose={() => setModalNoHistorialOpen(false)}>
        <h2>Sin Historial</h2>
        <p>El usuario <strong>{selectedIntegranteHistorial?.primer_nombre} {selectedIntegranteHistorial?.primer_apellido}</strong> no tiene seguimientos registrados.</p>
        <p>¿Desea crear una nota de seguimiento ahora?</p>
        <div className={styles.modalActions}>
          <Button onClick={handleCrearNotaDesdeModal}>Sí, Crear Nota</Button>
          <Button onClick={() => setModalNoHistorialOpen(false)} className={styles.secondary}>Cancelar</Button>
        </div>
      </Modal>
    </div>
  );
}

export default IntegrantesList;