import styles from './MinisterioCard.module.scss';

function MinisterioCard({ nombre, descripcion, icono, onClick }) {
  return (
    <div className={styles.card} onClick={onClick}>
      <span className={styles.icon}>{icono}</span>
      <h3 className={styles.title}>{nombre}</h3>
      {descripcion && <p className={styles.description}>{descripcion}</p>}
    </div>
  );
}

export default MinisterioCard;
