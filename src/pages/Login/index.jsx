import { useState, useEffect } from 'react';
import styles from './Login.module.scss';
import Card from '@/components/common/Card';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import Modal from '@/components/common/Modal';
import { login } from '@/services/authService';

function Login({ onNavigate, onLoginSuccess}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // Nuevos estados para manejar el feedback de la API
  const [isLoading, setIsLoading] = useState(false);
  const [modalInfo, setModalInfo] = useState({
    isOpen: false,
    title: '',
    message: '',
  });

  // Nuevo estado para guardar los datos del usuario tras un login exitoso
  const [successfulLoginData, setSuccessfulLoginData] = useState(null);

  // --- NUEVO HOOK useEffect ---
  // Este efecto se ejecuta cuando 'successfulLoginData' cambia.
  useEffect(() => {
    // Si hay datos de un login exitoso...
    if (successfulLoginData) {
      // ...iniciamos un temporizador de 3 segundos.
      const timer = setTimeout(() => {
        // Después de 3 segundos, llamamos a la función para navegar a la HomePage.
        onLoginSuccess(successfulLoginData);
      }, 3000); // 3000 milisegundos = 3 segundos

      // Función de limpieza: si el componente se desmonta antes, se limpia el temporizador.
      return () => clearTimeout(timer);
    }
  }, [successfulLoginData, onLoginSuccess]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      const userData = await login(email, password);
      // Si la promesa se resuelve, el login fue exitoso
        // --- LÓGICA CORREGIDA ---
      // 1. Mostramos el modal de bienvenida.
      setModalInfo({
        isOpen: true,
        title: `¡Bienvenido, ${userData.nombre}!`,
        message: `Has iniciado sesión correctamente.`,
      });
      // 2. Guardamos los datos del usuario para que el useEffect los procese.
      setSuccessfulLoginData(userData);
      // Aquí redirigiríamos al dashboard, por ejemplo.
    } catch (err) {
       setModalInfo({
        isOpen: true,
        title: 'Error de Autenticación',
        message: err.message,
      });
    } finally {
      // Se ejecuta siempre, al final del try o del catch
      setIsLoading(false); // Terminamos la carga
    }
  };

    const closeModal = () => {
    setModalInfo({ isOpen: false, title: '', message: '' });
  };

  return (
    <div className={styles.loginContainer}>
      <div className={styles.appHeader}>
        <h1 className={styles.appTitle}>Josué</h1>
        <p className={styles.slogan}>Seguimiento espiritual, pastoral</p>
      </div>
       <Modal isOpen={modalInfo.isOpen} onClose={closeModal} showCloseButton={false}>
        <h2>{modalInfo.title}</h2>
        <p>{modalInfo.message}</p>
      </Modal>

      <Card>
        <form onSubmit={handleSubmit}>
          <h2 className={styles.title}>Iniciar Sesión</h2>
          <Input
            label="Correo Electrónico"
            type="email"
            placeholder="tu.correo@ejemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label="Contraseña"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          
          <div className={styles.buttonContainer}>
            <Button type="submit" disabled={isLoading}>
              {/* Cambiamos el texto del botón si está cargando */}
              {isLoading ? 'Ingresando...' : 'Ingresar'}
            </Button>
            <p className={styles.registerLink}>
            ¿No tienes una cuenta? <a href="#" onClick={() => onNavigate('register')}>Crea una aquí</a>
            </p>
          </div>
        </form>
      </Card>
    </div>
  );
}

export default Login;