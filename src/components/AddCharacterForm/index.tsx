import { Input } from '../Input'
import { useCharacterContext } from '../../contexts/CharacterContext/useCharacterContext'

export const AddCharacterForm = () => {
  const { name, color, actions: { setCharacterName, setCharacterColor } } = useCharacterContext()

  return (
    <form>
      <Input
        type="text"
        placeholder="Add character name..."
        value={name}
        onChange={({ target }) => setCharacterName(target.value)}
      />

      <Input
        type='color'
        value={color}
        onChange={({ target }) => setCharacterColor(target.value)}
      />

    </form>
  );
}