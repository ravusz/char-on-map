import { DIRECTION_KEYS } from './constants'

export type DirectionKey = typeof DIRECTION_KEYS[keyof typeof DIRECTION_KEYS];