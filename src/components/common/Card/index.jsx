import styles from './Card.module.scss';

// El componente Card recibe 'children', que es cualquier contenido
// que pongamos dentro de la etiqueta <Card>...</Card>
function Card({ children }) {
  return (
    <div className={styles.cardContainer}>
      {children}
    </div>
  );
}

export default Card;