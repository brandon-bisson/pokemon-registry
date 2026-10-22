import { useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { fetchPokemonByName } from '../apis/pokemon'
import LoadingSpinner from './LoadingSpinner'
import { useEffect } from 'react'
import { useAddPokemon } from '../functions/useAddPokemon'

//import Home from '/home'
//import { Link } from 'react-router'

function PokemonDetails () {


  function cry(id: number) {
  const audio = new Audio(
    `https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${id}.ogg`
  )
  audio.volume = 0.4
  void audio.play().catch((error) => {
    console.error('Could not play Pokémon cry:', error)
  })
}

  
  const { name } = useParams()
  const {
    data: pokemon,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ['pokemon', name],
    queryFn: () => fetchPokemonByName(name as string),
  })
  const addMutation = useAddPokemon()
  useEffect(() => {
  if (!pokemon) return
  cry(pokemon.id)
}, [pokemon?.id])


  console.log(pokemon)
  if (isPending) {
    return <LoadingSpinner />
  }

  if (isError) {
    return <p>Error the pokemon got away! {error.message}</p>
  }



  return (
    
    <div>
      <h1>{name.toUpperCase()}</h1>
      
      {addMutation.isPending && <p>Loading...</p>}
      {addMutation.isSuccess && <p>Added!</p>}
      
      <button onClick={()=>{addMutation.mutate({ "og-name": pokemon.name,
  "custom-name": pokemon.name,
  "og-id": pokemon.id,
  moves: pokemon.moves.slice(0, 3) })}}>Add Pokemon to team</button> 
      <h2>Types: </h2>
      {pokemon.types.map(({ type, slot }) => (
        <p key={slot}>{type.name}</p>
      ))}
      <img
        src={pokemon.sprites.front_default}
        alt={`Front Default Sprite for ${pokemon.name}`}
        onClick={() => cry(pokemon.id)}
      />
      <section>
       <h2>Height: {pokemon.height / 10}{'m'}</h2> 
       <h2>Weight: {pokemon.weight / 10}{'kg'}</h2>
       </section>
      <section>
        <h2>Abilities: </h2>
        {pokemon.abilities.map(({ ability, slot }) => (
          <p key={slot}>{ability.name}</p>
        ))}
      </section>
      <section>
        <h2>Moves: </h2>
        {pokemon.moves.map(({ move }) => (
          <p key={move.name}>{move.name}</p>
        ))}
      </section>
      <section>
        <h2>Stats: </h2>
        {pokemon.stats.map(({ stat, base_stat }) => (
          <p key={stat.name}>
            {stat.name}: {base_stat}
          </p>
        ))}
      </section>
    </div>
  )
}

export default PokemonDetails