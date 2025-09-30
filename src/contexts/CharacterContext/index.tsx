import { createContext, useReducer } from 'react'
import { DIRECTION_KEYS, CHARACTER_SIZE } from '../../lib/constants'

import type { DirectionKey } from '../../lib/types'

const ACTIONS = {
  SET_CHARACTER_NAME: "SET_CHARACTER_NAME",
  SET_CHARACTER_COLOR: "SET_CHARACTER_COLOR",
  SET_CHARACTER_POSITION_BY_KEY: "SET_CHARACTER_POSITION_BY_KEY",
} as const;

type CharacterPosition = { x: number, y: number }
type CharacterMoveAction = { key: DirectionKey, canvasHeight: number, canvasWidth: number }

interface State {
  name: string
  color: string,
  position: CharacterPosition
}

type CharacterReducerActions = {
  type: typeof ACTIONS.SET_CHARACTER_NAME, payload: { name: string }
} | {
  type: typeof ACTIONS.SET_CHARACTER_COLOR, payload: { color: string }
} | {
  type: typeof ACTIONS.SET_CHARACTER_POSITION_BY_KEY, payload: CharacterMoveAction
}

const initialState: State = {
  name: '',
  color: '',
  position: {
    x: CHARACTER_SIZE.width,
    y: CHARACTER_SIZE.height
  }
}

const getNewPosition = (key: string, canvasHeight: number, canvasWidth: number, position: CharacterPosition) => {
  switch (key) {
    case DIRECTION_KEYS.ARROW_UP:
      return { ...position, y: Math.max(position.y - 5, 0) };
    case DIRECTION_KEYS.ARROW_DOWN:
      return { ...position, y: Math.min(position.y + 5, canvasHeight - CHARACTER_SIZE.height) };
    case DIRECTION_KEYS.ARROW_LEFT:
      return { ...position, x: Math.max(position.x - 5, 0) };
    case DIRECTION_KEYS.ARROW_RIGHT:
      return { ...position, x: Math.min(position.x + 5, canvasWidth - CHARACTER_SIZE.width) };
    default:
      return position;
  }
};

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

    case ACTIONS.SET_CHARACTER_POSITION_BY_KEY: {
      const { key, canvasHeight, canvasWidth } = action.payload

      return {
        ...state,
        position: getNewPosition(key, canvasHeight, canvasWidth, state.position)
      }
    }

    default:
      return state
  }
}

const CharacterContext = createContext<{
  name: string,
  color: string,
  position: CharacterPosition,
  isCharacterAdded: boolean
  actions: {
    setCharacterName: (value: string) => void
    setCharacterColor: (color: string) => void
    setCharacterPosition: ({ key, canvasHeight, canvasWidth }: CharacterMoveAction) => void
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

  const setCharacterPosition = ({ key, canvasHeight, canvasWidth }: CharacterMoveAction) => {
    dispatch({
      type: ACTIONS.SET_CHARACTER_POSITION_BY_KEY,
      payload: { key, canvasHeight, canvasWidth }
    })
  }

  return (
    <CharacterContext.Provider
      value={{
        position: state.position,
        name: state.name,
        color: state.color,
        isCharacterAdded: !!state.name && !!state.color,
        actions: {
          setCharacterName,
          setCharacterColor,
          setCharacterPosition
        }
      }}>
      {children}
    </CharacterContext.Provider>
  )
}

export { CharacterProvider, CharacterContext }