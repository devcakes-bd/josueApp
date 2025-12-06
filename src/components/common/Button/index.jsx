import styles from './Button.module.scss';

function Button({ children, onClick, type = 'button' }) {
  return (
    <button type={type} onClick={onClick} className={styles.button}>
      {children}
    </button>
  );
}

export default Button;