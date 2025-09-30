import { createContext, useReducer } from 'react'

const ACTIONS = {
  SET_CHARACTER_NAME: "SET_CHARACTER_NAME",
  SET_CHARACTER_COLOR: "SET_CHARACTER_COLOR",
} as const;

interface State {
  name: string
  color: string
}

type CharacterReducerActions = {
  type: typeof ACTIONS.SET_CHARACTER_NAME, payload: { name: string }
} | {
  type: typeof ACTIONS.SET_CHARACTER_COLOR, payload: { color: string }
}

const initialState: State = {
  name: '',
  color: ''
}

const characterReducer = (
  state: State,
  action: CharacterReducerActions
) => {
  switch (action.type) {
    case ACTIONS.SET_CHARACTER_NAME: {
      const { name } = action.payload

      return {
        ...state,
        name
      }
    }

    case ACTIONS.SET_CHARACTER_COLOR: {
      const { color } = action.payload

      return {
        ...state,
        color
      }
    }

    default:
      return state
  }
}

const CharacterContext = createContext<{
  name: string,
  color: string,
  actions: {
    setCharacterName: (value: string) => void
    setCharacterColor: (color: string) => void
  }
} | undefined>(undefined)

const CharacterProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const [state, dispatch] = useReducer(characterReducer, initialState)


  const setCharacterName = (name: string) => {
    dispatch({ type: ACTIONS.SET_CHARACTER_NAME, payload: { name } })
  }

  const setCharacterColor = (color: string) => {
    dispatch({ type: ACTIONS.SET_CHARACTER_COLOR, payload: { color } })
  }

  return (
    <CharacterContext.Provider value={{
      name: state.name,
      color: state.color,
      actions: {
        setCharacterName,
        setCharacterColor
      }
    }}>
      {children}
    </CharacterContext.Provider>
  )
}

export { CharacterProvider, CharacterContext }