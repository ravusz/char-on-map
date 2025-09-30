import { useCharacterContext } from '../../contexts/CharacterContext/useCharacterContext'
import styles from './AddCharacterForm.module.css'
import { InputField } from '../InputField'
import { SelectedColorName } from '../SelectedColorName'

export const AddCharacterForm = () => {
  const { name, color, actions: { setCharacterName, setCharacterColor } } = useCharacterContext()

  return (
    <form className={styles.formWrapper}>
      <InputField
        id="character-name"
        label="Select character name"
        type="text"
        placeholder="Add character name..."
        value={name}
        onChange={({ target }) => setCharacterName(target.value)}
      />
      <div className={styles.colorField}>
        <InputField
          id="character-color"
          label="Select character color"
          type='color'
          value={color}
          onChange={({ target }) => setCharacterColor(target.value)}
        />
        <SelectedColorName />
      </div>

    </form>
  );
}