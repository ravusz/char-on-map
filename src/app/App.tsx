import { AddCharacterForm } from '../components/AddCharacterForm'
import { CharacterProvider } from '../contexts/CharacterContext'
import { Map } from '../components/Map'
import styles from './App.module.css'

function App() {
  return (
    <main className={styles.container}>
      <CharacterProvider>
        <AddCharacterForm />
        <Map />
      </CharacterProvider>
    </main>
  )
}

export default App
