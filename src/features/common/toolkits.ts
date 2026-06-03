import { type ClassValue, clsx } from 'clsx'
import ky from 'ky'
import { twMerge } from 'tailwind-merge'

export const pokeApi = ky.create({
  prefix: 'https://pokeapi.co/api/v2/',
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
