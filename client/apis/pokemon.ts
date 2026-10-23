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

  const pokemonSpecies = res.body.pokemon_species.map((p: ApiLink) =>
    fetchPokemonByName(p.name),
  )

  console.log(pokemonSpecies)

  const allPokemon = await Promise.allSettled(pokemonSpecies)

  // .map over the res.body.species names, call fetchPokemonByName
  //  promise.all the .map
  res.body.pokemon_species = allPokemon
    .filter((res) => res.status === 'fulfilled')
    .map((i) => i.value)

  console.log(res.body)

  return res.body as PokemonGeneration
}
