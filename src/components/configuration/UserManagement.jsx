import { useState, useEffect } from 'react';
import { getUsers, updateUserPermissions } from '@/services/mockDataService';
import Button from '@/components/common/Button';
import Modal from '@/components/common/Modal';
import styles from '@/pages/ConfigurationPage/ConfigurationPage.module.scss';

const AVAILABLE_PERMISSIONS = [
  { id: 'admin_total', label: 'Administrador Total (Acceso a todo)' },
  { id: 'ver_seguimientos', label: 'Ver Seguimientos' },
  { id: 'crear_notas', label: 'Crear Notas de Seguimiento' },
  { id: 'gestion_ministerios', label: 'Gestionar Ministerios' },
  { id: 'gestion_usuarios', label: 'Gestionar Usuarios' },
];

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [tempPermissions, setTempPermissions] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    const data = await getUsers();
    setUsers(data);
    setLoading(false);
  };

  const handleEditPermissions = (user) => {
    setSelectedUser(user);
    setTempPermissions(user.permisos || []);
    setModalOpen(true);
  };

  const togglePermission = (permId) => {
    setTempPermissions(prev => {
      if (prev.includes(permId)) {
        return prev.filter(p => p !== permId);
      } else {
        return [...prev, permId];
      }
    });
  };

  const handleSavePermissions = async () => {
    if (selectedUser) {
      await updateUserPermissions(selectedUser.id, tempPermissions);
      setModalOpen(false);
      loadUsers();
    }
  };

  if (loading) return <p>Cargando usuarios...</p>;

  return (
    <div className={styles.panelContainer}>
      <h3>Gestión de Usuarios</h3>
      <p className={styles.subtitle}>Administra los permisos detallados de acceso a la plataforma.</p>
      
      <div className={styles.tableWrapper}>
        <table className={styles.configTable}>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Permisos</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.nombre}</td>
                <td>{user.email}</td>
                <td>
                  <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                    {user.permisos && user.permisos.length > 0 ? (
                      user.permisos.map(p => (
                        <span key={p} className={styles.badge} style={{ fontSize: '0.75rem' }}>
                          {AVAILABLE_PERMISSIONS.find(ap => ap.id === p)?.label || p}
                        </span>
                      ))
                    ) : (
                      <span style={{ color: '#999', fontSize: '0.85rem' }}>Sin permisos</span>
                    )}
                  </div>
                </td>
                <td>
                  <Button 
                    className={styles.smallBtn} 
                    onClick={() => handleEditPermissions(user)}
                  >
                    Editar
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} showCloseButton={true}>
        <h2>Permisos para {selectedUser?.nombre}</h2>
        <div className={styles.form}>
          <p style={{ marginBottom: '15px', color: '#666' }}>Seleccione los permisos que tendrá este usuario:</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {AVAILABLE_PERMISSIONS.map(perm => (
              <label key={perm.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                <input 
                  type="checkbox" 
                  checked={tempPermissions.includes(perm.id)}
                  onChange={() => togglePermission(perm.id)}
                  style={{ width: '18px', height: '18px' }}
                />
                {perm.label}
              </label>
            ))}
          </div>

          <div className={styles.modalActions}>
            <Button onClick={handleSavePermissions}>Guardar Cambios</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default UserManagement;
