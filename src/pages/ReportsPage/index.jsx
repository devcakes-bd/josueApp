import { useState, useEffect } from 'react';
import styles from './ReportsPage.module.scss';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import Modal from '@/components/common/Modal';
import ReportTemplate from '@/components/reports/ReportTemplate';
import { getAllIntegrantes } from '@/services/integrantesService';
import { getMinisterios, getSeguimientosByIntegrante, getSeguimientosByMinisterio } from '@/services/mockDataService';

function ReportsPage({ onNavigate, user }) {
  const [reportType, setReportType] = useState(null); // 'individual' | 'ministerio'
  const [generatedReport, setGeneratedReport] = useState(null);
  
  // Estados para Individual
  const [integrantes, setIntegrantes] = useState([]);
  const [filtroIndividual, setFiltroIndividual] = useState('');
  const [loadingIndividual, setLoadingIndividual] = useState(false);

  // Estados para Ministerio
  const [ministerios, setMinisterios] = useState([]);
  const [selectedMinisterio, setSelectedMinisterio] = useState(null);
  const [selectedBarrio, setSelectedBarrio] = useState(''); // Para Refanes
  const [loadingMinisterios, setLoadingMinisterios] = useState(false);

  useEffect(() => {
    if (reportType === 'individual') {
      loadIntegrantes();
    } else if (reportType === 'ministerio') {
      loadMinisteriosData();
    }
  }, [reportType]);

  const loadIntegrantes = async () => {
    setLoadingIndividual(true);
    const data = await getAllIntegrantes();
    setIntegrantes(data.filter(i => i.id));
    setLoadingIndividual(false);
  };

  const loadMinisteriosData = async () => {
    setLoadingMinisterios(true);
    const data = await getMinisterios();
    setMinisterios(data);
    setLoadingMinisterios(false);
  };

  // Generar Informe Individual
  const handleGenerateIndividual = async (integrante) => {
    const data = await getSeguimientosByIntegrante(integrante.id);
    setGeneratedReport({
      title: `Informe de Seguimiento Individual`,
      subtitle: `Integrante: ${integrante.primer_nombre} ${integrante.primer_apellido} - Doc: ${integrante.numero_documento}`,
      type: 'Individual',
      author: user?.nombre || 'Admin',
      data: data
    });
  };

  // Generar Informe Ministerial
  const handleGenerateMinisterial = async () => {
    if (!selectedMinisterio) return;

    let data = [];
    let subtitle = `Ministerio: ${selectedMinisterio.nombre}`;

    // Lógica para Refanes
    if (selectedMinisterio.esRefam) {
      if (selectedBarrio === 'GENERAL') {
        subtitle += ` - Informe General (Todos los Barrios)`;
        // Aquí idealmente filtraríamos por todos los refanes, por ahora simulamos trayendo todo del ID base
        // En un backend real, haríamos un fetch específico.
        // Para el mock, usaremos el ID del ministerio base.
        data = await getSeguimientosByMinisterio(selectedMinisterio.id); 
      } else {
        subtitle += ` - Barrio: ${selectedBarrio}`;
        // Simulamos traer datos específicos del barrio
        // En el mockService, getSeguimientosByMinisterio filtra por ministerioId.
        // Si pasamos "Refanes - Barrio", el mock debería manejarlo si existieran datos con ese ID.
        // Para efectos de demostración, usaremos el ID base pero filtraremos en memoria si fuera necesario,
        // o asumiremos que el backend lo maneja.
        data = await getSeguimientosByMinisterio(`Refanes - ${selectedBarrio}`);
        
        // Si no hay datos específicos mockeados, intentamos traer los generales para no mostrar vacío en la demo
        if (data.length === 0) {
             const allData = await getSeguimientosByMinisterio(selectedMinisterio.id);
             // Filtramos simuladamente si la observación menciona el barrio (esto es solo para el mock)
             data = allData; 
        }
      }
    } else {
      data = await getSeguimientosByMinisterio(selectedMinisterio.id);
    }

    setGeneratedReport({
      title: `Informe de Seguimiento Ministerial`,
      subtitle: subtitle,
      type: 'Ministerial',
      author: user?.nombre || 'Admin',
      data: data
    });
  };

  const filteredIntegrantes = integrantes.filter(i => 
    i.primer_nombre.toLowerCase().includes(filtroIndividual.toLowerCase()) ||
    i.numero_documento.includes(filtroIndividual)
  ).slice(0, 5); // Limitar a 5 sugerencias

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button onClick={() => onNavigate({ page: 'home' })} className={styles.backButton} title="Volver">
          ←
        </button>
        <h2 className={styles.title}>Generación de Informes</h2>
      </div>

      <div className={styles.content}>
        {!reportType ? (
          <div className={styles.selectionContainer}>
            <h3>Seleccione el tipo de informe a generar</h3>
            <div className={styles.reportTypeButtons}>
              <button 
                className={styles.typeButton}
                onClick={() => setReportType('individual')}
              >
                <span>👤</span>
                <strong>Individual</strong>
                <p>Informe detallado por integrante</p>
              </button>
              
              <button 
                className={styles.typeButton}
                onClick={() => setReportType('ministerio')}
              >
                <span>👥</span>
                <strong>Ministerial</strong>
                <p>Informe por grupo o ministerio</p>
              </button>
            </div>
          </div>
        ) : (
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <Button onClick={() => { setReportType(null); setGeneratedReport(null); }} style={{ width: 'auto', marginBottom: '30px', backgroundColor: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}>
              ← Volver a selección
            </Button>

            {reportType === 'individual' && (
              <div>
                <h3>Informe Individual</h3>
                <Input 
                  label="Buscar Integrante"
                  placeholder="Nombre o documento..."
                  value={filtroIndividual}
                  onChange={(e) => setFiltroIndividual(e.target.value)}
                />
                
                {filtroIndividual && (
                  <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {filteredIntegrantes.map(integrante => (
                      <div key={integrante.id} style={{ 
                        padding: '15px', 
                        background: 'var(--bg-primary)', 
                        borderRadius: '8px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        border: '1px solid var(--border-color)'
                      }}>
                        <div>
                          <strong>{integrante.primer_nombre} {integrante.primer_apellido}</strong>
                          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Doc: {integrante.numero_documento}</p>
                        </div>
                        <Button onClick={() => handleGenerateIndividual(integrante)} style={{ width: 'auto' }}>
                          Generar Informe
                        </Button>
                      </div>
                    ))}
                    {filteredIntegrantes.length === 0 && <p>No se encontraron integrantes.</p>}
                  </div>
                )}
              </div>
            )}

            {reportType === 'ministerio' && (
              <div>
                <h3>Informe Ministerial</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px', marginTop: '20px' }}>
                  {ministerios.map(m => (
                    <div 
                      key={m.id} 
                      onClick={() => {
                        setSelectedMinisterio(m);
                        setSelectedBarrio(''); // Reset barrio
                      }}
                      style={{
                        padding: '20px',
                        background: selectedMinisterio?.id === m.id ? 'var(--accent-color)' : 'var(--bg-primary)',
                        color: selectedMinisterio?.id === m.id ? 'white' : 'var(--text-primary)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        border: '1px solid var(--border-color)',
                        textAlign: 'center',
                        transition: 'all 0.2s'
                      }}
                    >
                      <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{m.icono}</div>
                      <strong>{m.nombre}</strong>
                    </div>
                  ))}
                </div>

                <Modal 
                  isOpen={!!selectedMinisterio} 
                  onClose={() => setSelectedMinisterio(null)}
                >
                  {selectedMinisterio && (
                    <div style={{ textAlign: 'center' }}>
                      <h3 style={{ marginBottom: '20px', color: 'var(--text-primary)' }}>{selectedMinisterio.nombre}</h3>
                      
                      {selectedMinisterio.esRefam ? (
                        <div style={{ marginTop: '15px' }}>
                          <p style={{ marginBottom: '10px', color: 'var(--text-secondary)' }}>Seleccione el alcance del informe:</p>
                          <select 
                            style={{ 
                              width: '100%', 
                              padding: '12px', 
                              borderRadius: '8px', 
                              border: '1px solid var(--border-color)',
                              background: 'var(--bg-secondary)',
                              color: 'var(--text-primary)',
                              fontSize: '1rem',
                              marginBottom: '20px'
                            }}
                            value={selectedBarrio}
                            onChange={(e) => setSelectedBarrio(e.target.value)}
                          >
                            <option value="">-- Seleccione --</option>
                            <option value="GENERAL">Informe General (Todos los Refanes)</option>
                            {selectedMinisterio.barrios?.map(barrio => (
                              <option key={barrio} value={barrio}>{barrio}</option>
                            ))}
                          </select>
                          
                          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                            <Button 
                              onClick={handleGenerateMinisterial} 
                              disabled={!selectedBarrio}
                            >
                              Generar Informe
                            </Button>
                            <Button 
                              onClick={() => setSelectedMinisterio(null)}
                              style={{ backgroundColor: '#6c757d' }}
                            >
                              Cancelar
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div style={{ marginTop: '15px' }}>
                          <p style={{ marginBottom: '20px', color: 'var(--text-secondary)' }}>Se generará un informe con todos los seguimientos de este ministerio.</p>
                          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                            <Button onClick={handleGenerateMinisterial}>
                              Generar Informe
                            </Button>
                            <Button 
                              onClick={() => setSelectedMinisterio(null)}
                              style={{ backgroundColor: '#6c757d' }}
                            >
                              Cancelar
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </Modal>
              </div>
            )}
          </div>
        )}
      </div>

      {generatedReport && (
        <ReportTemplate 
          {...generatedReport} 
          onClose={() => setGeneratedReport(null)} 
        />
      )}
    </div>
  );
}

export default ReportsPage;
