import { createPortal } from 'react-dom';
import styles from './Modal.module.scss';

function Modal({ isOpen, onClose, children, showCloseButton = true }) {
  if (!isOpen) return null;

  // Usamos un Portal para renderizar el modal en el body, evitando problemas de z-index.
  return createPortal(
    <div className={styles.modalBackdrop} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        {showCloseButton && <button className={styles.closeButton} onClick={onClose}>×</button>}
        {children}
      </div>
    </div>,
    document.getElementById('root') // Renderizamos el portal junto al root de la App
  );
}

export default Modal;