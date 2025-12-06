import { useState, useEffect } from 'react';
import { getMinisterios, createMinisterio, updateMinisterio, deleteMinisterio } from '@/services/mockDataService';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import Modal from '@/components/common/Modal';
import styles from '@/pages/ConfigurationPage/ConfigurationPage.module.scss';

function MinistryManagement() {
  const [ministerios, setMinisterios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  
  // Form state
  const [formData, setFormData] = useState({ nombre: '', descripcion: '', icono: '', barrios: [] });
  const [newBarrio, setNewBarrio] = useState('');

  useEffect(() => {
    loadMinisterios();
  }, []);

  const loadMinisterios = async () => {
    setLoading(true);
    const data = await getMinisterios();
    setMinisterios(data);
    setLoading(false);
  };

  const handleEdit = (ministerio) => {
    setEditingItem(ministerio);
    setFormData({ 
      nombre: ministerio.nombre, 
      descripcion: ministerio.descripcion, 
      icono: ministerio.icono,
      esRefam: ministerio.esRefam,
      barrios: ministerio.barrios || [] 
    });
    setModalOpen(true);
  };

  const handleCreate = () => {
    setEditingItem(null);
    setFormData({ nombre: '', descripcion: '', icono: '', barrios: [] });
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este ministerio?')) {
      await deleteMinisterio(id);
      loadMinisterios();
    }
  };

  const handleSave = async () => {
    if (!formData.nombre) return alert('El nombre es obligatorio');

    if (editingItem) {
      await updateMinisterio(editingItem.id, formData);
    } else {
      await createMinisterio(formData);
    }
    setModalOpen(false);
    loadMinisterios();
  };

  // Funciones para gestión de barrios
  const handleAddBarrio = () => {
    if (newBarrio.trim()) {
      setFormData(prev => ({
        ...prev,
        barrios: [...prev.barrios, newBarrio.trim()]
      }));
      setNewBarrio('');
    }
  };

  const handleDeleteBarrio = (index) => {
    setFormData(prev => ({
      ...prev,
      barrios: prev.barrios.filter((_, i) => i !== index)
    }));
  };

  if (loading) return <p>Cargando ministerios...</p>;

  return (
    <div className={styles.panelContainer}>
      <div className={styles.panelHeader}>
        <div>
          <h3>Gestión de Ministerios</h3>
          <p className={styles.subtitle}>Crea, edita o elimina ministerios y grupos.</p>
        </div>
        <Button onClick={handleCreate}>+ Nuevo Ministerio</Button>
      </div>
      
      <div className={styles.gridList}>
        {ministerios.map(m => (
          <div key={m.id} className={styles.listItem}>
            <div className={styles.itemInfo} style={{ textAlign: 'left' }}> {/* Asegurar alineación izquierda */}
              <span className={styles.itemIcon}>{m.icono}</span>
              <div>
                <strong>{m.nombre}</strong>
                <p>{m.descripcion}</p>
              </div>
            </div>
            <div className={styles.itemActions}>
              <button onClick={() => handleEdit(m)} className={styles.iconBtn} title="Editar">✏️</button>
              <button onClick={() => handleDelete(m.id)} className={styles.iconBtn} style={{ color: 'red' }} title="Eliminar">🗑️</button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} showCloseButton={true}>
        <h2>{editingItem ? 'Editar Ministerio' : 'Nuevo Ministerio'}</h2>
        <div className={styles.form}>
          <label>Nombre</label>
          <Input 
            value={formData.nombre} 
            onChange={(e) => setFormData({...formData, nombre: e.target.value})} 
          />
          
          <label>Descripción</label>
          <Input 
            value={formData.descripcion} 
            onChange={(e) => setFormData({...formData, descripcion: e.target.value})} 
          />
          
          <label>Icono (Emoji)</label>
          <Input 
            value={formData.icono} 
            onChange={(e) => setFormData({...formData, icono: e.target.value})} 
            placeholder="Ej: 🎸"
          />

          {/* Sección condicional para Refanes */}
          {(formData.esRefam || (editingItem && editingItem.esRefam)) && (
            <div className={styles.refanesSection}>
              <h3>Gestión de Barrios (Refanes)</h3>
              
              <div className={styles.addBarrioContainer}>
                <div style={{ flex: 1, minWidth: '200px' }}>
                  <Input 
                    value={newBarrio} 
                    onChange={(e) => setNewBarrio(e.target.value)} 
                    placeholder="Nombre del nuevo barrio"
                  />
                </div>
                <Button onClick={handleAddBarrio} style={{ whiteSpace: 'nowrap', height: 'fit-content', alignSelf: 'flex-end', marginBottom: '2px' }}>Agregar</Button>
              </div>

              <div className={styles.barriosList}>
                {formData.barrios.map((barrio, index) => (
                  <div key={index} className={styles.barrioTag}>
                    {barrio}
                    <button 
                      onClick={() => handleDeleteBarrio(index)}
                      className={styles.removeTagBtn}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className={styles.modalActions}>
            <Button onClick={handleSave}>{editingItem ? 'Actualizar' : 'Crear'}</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default MinistryManagement;
