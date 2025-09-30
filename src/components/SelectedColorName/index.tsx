import { useFetchSelectedColorName } from './useFetchSelectedColorName';
import { useCharacterContext } from '../../contexts/CharacterContext/useCharacterContext';
import styles from './SelectedColorName.module.css';

export const SelectedColorName = () => {
  const { color } = useCharacterContext();
  const { loading, error, data } = useFetchSelectedColorName();

  if (loading) return <span className={styles.loading}>Loading...</span>;
  if (error) return <span className={styles.error}>{error}</span>;

  return (
    <span
      className={styles.colorName}
      style={{ color: color || "#111827" }}
    >
      Selected value: {data || "No color selected"}
    </span>
  );
};
