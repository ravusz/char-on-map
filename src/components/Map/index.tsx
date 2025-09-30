import { EmptyState } from "./EmptyState";
import { MapCanvas } from "./MapCanvas";
import { useCharacterContext } from '../../contexts/CharacterContext/useCharacterContext';

export const Map = () => {
  const { isCharacterAdded } = useCharacterContext();

  return isCharacterAdded ? <MapCanvas /> : <EmptyState />
}