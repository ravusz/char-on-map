import { useDrawCharacter } from "./useDrawCharacter";
import styles from "./Map.module.css";

export const MapCanvas = () => {
  const { ref, handleNavigation } = useDrawCharacter()

  return (
    <canvas
      ref={ref}
      tabIndex={0}
      onKeyDown={handleNavigation}
      className={styles.mapCanvas}
    />
  );
}