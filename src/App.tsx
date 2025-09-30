import './App.css'
import { AddCharacterForm } from './components/AddCharacterForm'
import { CharacterProvider } from './contexts/CharacterContext'

function App() {

  return (
    <CharacterProvider>
      <AddCharacterForm />
    </CharacterProvider>
  )
}

export default App
