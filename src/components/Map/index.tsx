import { useDrawCharacter } from "./useDrawCharacter";
import styles from "./Map.module.css";

export const Map = () => {
  const { ref, handleNavigation } = useDrawCharacter()

  return (
    <canvas
      ref={ref}
      tabIndex={0}
      onKeyDown={handleNavigation}
      width={500}
      height={500}
      className={styles.map}
    />
  );
}