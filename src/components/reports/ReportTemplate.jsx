import React from 'react';
import styles from './ReportTemplate.module.scss';
import Button from '@/components/common/Button';

function ReportTemplate({ title, subtitle, data, type, author, onClose }) {
  const currentDate = new Date().toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={styles.reportOverlay}>
      <div className={styles.reportContainer}>
        <div className={styles.reportPaper}>
          <header className={styles.header}>
            <div className={styles.logoArea}>
              {/* Aquí podría ir el logo si lo tuviéramos */}
              <h1>Iglesia Pentecostal Unida de Colombia - IPUC</h1>
              <h2>Sede: BELLO-CENTRAL</h2>
            </div>
            
            <div className={styles.metaData}>
              <p><strong>Fecha:</strong> {currentDate}</p>
              <p><strong>Generado por:</strong> {author}</p>
              <p><strong>Tipo de Informe:</strong> {type}</p>
            </div>
          </header>

          <div className={styles.reportBody}>
            <h3 className={styles.reportTitle}>{title}</h3>
            {subtitle && <h4 className={styles.reportSubtitle}>{subtitle}</h4>}

            <div className={styles.content}>
              {data && data.length > 0 ? (
                <div className={styles.tableWrapper}>
                  <table className={styles.reportTable}>
                    <thead>
                      <tr>
                        <th>Fecha</th>
                        <th>Autor</th>
                        <th>Observación</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.map((item, index) => (
                        <tr key={index}>
                          <td>{item.fecha}</td>
                          <td>{item.autor}</td>
                          <td>{item.observacion}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className={styles.emptyState}>No hay registros de seguimiento para este periodo.</p>
              )}
            </div>
          </div>

          <footer className={styles.footer}>
            <p>Este documento es confidencial y para uso exclusivo del cuerpo ministerial.</p>
          </footer>
        </div>
      </div>

      <div className={styles.noPrint}>
        <Button onClick={onClose} style={{ backgroundColor: '#6c757d' }}>Cerrar</Button>
        <Button onClick={handlePrint}>Imprimir / PDF</Button>
      </div>
    </div>
  );
}

export default ReportTemplate;
