import { useState } from 'react';
import styles from './Register.module.scss';
import Card from '@/components/common/Card';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import Modal from '@/components/common/Modal'; // Importamos Modal
import { register } from '@/services/authService'; // Importamos el nuevo servicio
// Podríamos crear un componente GoogleButton, por ahora lo estilizaremos aquí

function Register({ onNavigate }) { // Recibimos la función de navegación
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [modalInfo, setModalInfo] = useState({ isOpen: false, title: '', message: '' });


  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    try {
      const response = await register(name, email, password);
      setModalInfo({ isOpen: true, title: '¡Éxito!', message: response.message });
    } catch (err) {
      setModalInfo({ isOpen: true, title: 'Error en el Registro', message: err.message });
    } finally {
      setIsLoading(false);
    }
  };

  const closeModal = () => {
    setModalInfo({ isOpen: false, title: '', message: '' });
     // Si el registro fue exitoso, podríamos navegar al login
     if (modalInfo.title === '¡Éxito!') {
        onNavigate('login');
     }
  };

  return (
    <>
      <div className={styles.registerContainer}>
        <div className={styles.appHeader}>
          <h1 className={styles.appTitle}>Josue</h1>
          <p className={styles.slogan}>Crea tu cuenta de seguimiento</p>
        </div>

        <Card>
          <form onSubmit={handleSubmit}>
            <h2 className={styles.title}>Registro de Usuario</h2>
            <Input label="Nombre Completo" value={name} onChange={(e) => setName(e.target.value)} />
            <Input label="Correo Electrónico" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <Input label="Contraseña" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <div style={{ marginTop: '20px' }}>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Creando cuenta...' : 'Crear Cuenta'}
              </Button>
            </div>
            <div className={styles.divider}>o</div>
            <Button type="button" className={styles.googleButton} disabled>
              Registrarse con Google
            </Button>
            <p className={styles.loginLink}>
              ¿Ya tienes una cuenta? <a href="#" onClick={() => onNavigate('login')}>Inicia sesión</a>
            </p>
          </form>
        </Card>
      </div>

      <Modal isOpen={modalInfo.isOpen} onClose={closeModal}>
        <h2>{modalInfo.title}</h2>
        <p>{modalInfo.message}</p>
      </Modal>
    </>
  );
}

export default Register;