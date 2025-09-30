import styles from "./Map.module.css";

export const EmptyState = () => {

  return (
    <div
      className={styles.emptyState}
    >
      Fill out the form to see the map
    </div>);
}