import styles from './Input.module.scss';

function Input({ label, type = 'text', placeholder, value, onChange }) {
  return (
    <div className={styles.inputGroup}>
      <label className={styles.label}>{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={styles.input}
      />
    </div>
  );
}

export default Input;