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
    <article className="pokemon-detail">
      <div className="pokemon-columns">
        <section className="pokemon-box pokemon-left">
          <div className="pokemon-hero">
            <div>
              <p className="eyebrow">Pokédex entry #{String(pokemon.id).padStart(3, '0')}</p>
              <h1>{pokemon.name}</h1>
              <div className="type-list">
                {pokemon.types.map(({ type, slot }) => (
                  <span className={`type-badge type-${type.name}`} key={slot}>
                    {type.name}
                  </span>
                ))}
              </div>
            </div>
            <img
              className="pokemon-artwork"
              src={pokemon.sprites.front_default}
              alt={`Front Default Sprite for ${pokemon.name}`}
              onClick={() => cry(pokemon.id)}
            />
          </div>

          <section className="detail-grid">
            <div className="detail-card">
              <h2>Measurements</h2>
              <p><strong>Height</strong><span>{pokemon.height / 10} m</span></p>
              <p><strong>Weight</strong><span>{pokemon.weight / 10} kg</span></p>
            </div>
            <div className="detail-card">
              <h2>Abilities</h2>
              {pokemon.abilities.map(({ ability, slot }) => (
                <p key={slot}>{ability.name}</p>
              ))}
            </div>
            <div className="detail-card">
              <h2>Stats</h2>
              {pokemon.stats.map(({ stat, base_stat }) => (
                <p className="stat-row" key={stat.name}>
                  <strong>{stat.name}</strong><span>{base_stat}</span>
                </p>
              ))}
            </div>
          </section>

          {addMutation.isPending && <p>Loading...</p>}
          {addMutation.isSuccess && <p className="success-message">Added to your team!</p>}
          <button
            className="primary-button"
            onClick={() =>
              addMutation.mutate({
                'og-name': pokemon.name,
                'custom-name': pokemon.name,
                'og-id': pokemon.id,
                moves: pokemon.moves.slice(0, 3),
              })
            }
          >
            Add Pokemon to team
          </button>
        </section>

        <section className="pokemon-box pokemon-right">
          <div className="detail-card">
            <h2>Moves</h2>
            {pokemon.moves.map(({ move }) => (
              <p key={move.name}>{move.name}</p>
            ))}
          </div>
        </section>
      </div>
    </article>
  )
}

export default PokemonDetails