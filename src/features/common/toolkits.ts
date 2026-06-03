import ky from 'ky'

export const pokeApi = ky.create({
  prefix: 'https://pokeapi.co/api/v2/',
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
  },
})
