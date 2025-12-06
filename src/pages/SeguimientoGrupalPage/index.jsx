import { useState, useEffect } from 'react';
import { getMinisterios } from '@/services/mockDataService';
import MinisterioCard from '@/components/grupos/MinisterioCard';
import Input from '@/components/common/Input';
import styles from './SeguimientoGrupalPage.module.scss';

function SeguimientoGrupalPage({ onNavigate }) {
  const [ministerios, setMinisterios] = useState([]);
  const [filtro, setFiltro] = useState('');

  useEffect(() => {
    const cargarDatos = async () => {
      const data = await getMinisterios();
      setMinisterios(data);
    };
    cargarDatos();
  }, []);

  const ministeriosFiltrados = ministerios.filter(m =>
    m.nombre.toLowerCase().includes(filtro.toLowerCase())
  );

  const handleMinisterioClick = (ministerio) => {
    if (ministerio.esRefam) {
      // Navegar a la página de lista de Refanes
      onNavigate({ page: 'refanesList' });
    } else {
      // Navegar a la página de detalle del ministerio
      onNavigate({ 
        page: 'ministerioDetail', 
        params: { entity: ministerio } 
      });
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <button onClick={() => onNavigate({ page: 'home' })} className={styles.backButton} title="Volver">
          ←
        </button>
        <h2 className={styles.pageTitle}>Seguimiento Grupal</h2>
        
        <div className={styles.searchContainer}>
          <Input
            placeholder="Buscar ministerio..."
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
          />
        </div>
      </div>

      <div className={styles.grid}>
        {ministeriosFiltrados.map(ministerio => (
          <MinisterioCard
            key={ministerio.id}
            nombre={ministerio.nombre}
            descripcion={ministerio.descripcion}
            icono={ministerio.icono}
            onClick={() => handleMinisterioClick(ministerio)}
          />
        ))}
      </div>
    </div>
  );
}

export default SeguimientoGrupalPage;
