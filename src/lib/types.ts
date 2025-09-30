import { DIRECTION_KEYS } from './lib/constants'

export type DirectionKey = typeof DIRECTION_KEYS[keyof typeof DIRECTION_KEYS];