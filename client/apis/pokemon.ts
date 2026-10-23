import request from 'superagent'
import type { Pokemon, PokemonGeneration } from '../../models/pokemon.ts'

export async function fetchPokemonByName(name: string) {
  const res = await request.get(`https://pokeapi.co/api/v2/pokemon/${name}`)
  return res.body as Pokemon
}

export async function fetchPokemonGeneration(generation: number) {
  const res = await request.get(
    `https://pokeapi.co/api/v2/generation/${generation}`,
  )

  

  // .map over the res.body.species names, call fetchPokemonByName
  //  promise.all the .map
  
//   Promise.all([promise1, promise2, promise3]).then((values) => {
//   console.log(values);
// });

return res.body as PokemonGeneration
}


