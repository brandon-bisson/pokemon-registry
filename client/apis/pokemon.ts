import request from 'superagent'
import type {
  ApiLink,
  Pokemon,
  PokemonGeneration,
} from '../../models/pokemon.ts'

export async function fetchPokemonByName(name: string) {
  const res = await request.get(`https://pokeapi.co/api/v2/pokemon/${name}`)
  return res.body as Pokemon
}

export async function fetchPokemonGeneration(generation: number) {
  const res = await request.get(
    `https://pokeapi.co/api/v2/generation/${generation}`,
  )

  const data = res.body.pokemon_species.map((p: ApiLink) =>
    fetchPokemonByName(p.name),
  )

  let allPokemon

  Promise.all(data)
    .then((values) => {
      allPokemon = values
    })
    .catch((e) => {
      console.error(e)
    })

  // .map over the res.body.species names, call fetchPokemonByName
  //  promise.all the .map
  res.body.pokemon_species = allPokemon

  return res.body as PokemonGeneration
}
