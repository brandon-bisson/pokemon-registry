import { useQuery } from '@tanstack/react-query'
import { fetchPokemonGeneration } from '../apis/pokemon.ts'
import { Link } from 'react-router'
import LoadingSpinner from './LoadingSpinner.tsx'
import { useState } from 'react'

function Home() {
  const [gen, setGen] = useState(1)
  const {
    data: generation,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ['pokemon', 'generation', gen],
    queryFn: () => fetchPokemonGeneration(gen),
  })

  if (isPending) {
    return (
      <p className="home-status">
        <LoadingSpinner />
      </p>
    )
  }

  if (isError) {
    return <p className="home-status">Something Went Wrong: {error.message}</p>
  }

  function genHandler(gen: number) {
    setGen(gen)
  }

  return (
    <section className="home-page">
      <div className="home-database">
        <p className="home-eyebrow">Rocket Intelligence Division | Database</p>
        <h2>Pokémon Registry</h2>
        <p className="home-intro">
          Select a regional archive to review available Pokémon records.
        </p>
      </div>

      <div className="generation-panel">
        <p className="generation-label">Regional Archives</p>
        <div className="generation-controls" role="group" aria-label="Select a Pokémon generation">
          <button
            className={gen === 1 ? 'generation-button is-selected' : 'generation-button'}
            aria-pressed={gen === 1}
            onClick={() => {
              genHandler(1)
            }}
          >
            Gen1
          </button>
          <button
            className={gen === 2 ? 'generation-button is-selected' : 'generation-button'}
            aria-pressed={gen === 2}
            onClick={() => {
              genHandler(2)
            }}
          >
            Gen2
          </button>
          <button
            className={gen === 3 ? 'generation-button is-selected' : 'generation-button'}
            aria-pressed={gen === 3}
            onClick={() => {
              genHandler(3)
            }}
          >
            Gen3
          </button>
          <button
            className={gen === 4 ? 'generation-button is-selected' : 'generation-button'}
            aria-pressed={gen === 4}
            onClick={() => {
              genHandler(4)
            }}
          >
            Gen4
          </button>
          <button
            className={gen === 5 ? 'generation-button is-selected' : 'generation-button'}
            aria-pressed={gen === 5}
            onClick={() => {
              genHandler(5)
            }}
          >
            Gen5
          </button>
          <button
            className={gen === 6 ? 'generation-button is-selected' : 'generation-button'}
            aria-pressed={gen === 6}
            onClick={() => {
              genHandler(6)
            }}
          >
            Gen6
          </button>
          <button
            className={gen === 7 ? 'generation-button is-selected' : 'generation-button'}
            aria-pressed={gen === 7}
            onClick={() => {
              genHandler(7)
            }}
          >
            Gen7
          </button>
          <button
            className={gen === 8 ? 'generation-button is-selected' : 'generation-button'}
            aria-pressed={gen === 8}
            onClick={() => {
              genHandler(8)
            }}
          >
            Gen8
          </button>
          <button
            className={gen === 9 ? 'generation-button is-selected' : 'generation-button'}
            aria-pressed={gen === 9}
            onClick={() => {
              genHandler(9)
            }}
          >
            Gen9
          </button>
        </div>
      </div>

      <div className="registry-heading">
        <h2>Pokémon in {generation.main_region.name}</h2>
        <span>
          Archive {String(gen).padStart(2, '0')} | {generation.pokemon_species.length} records
        </span>
      </div>
      <ul className="pokemon-registry-grid">
        {generation.pokemon_species.map((p) => (
          <li className="pokemon-registry-card" key={p.id}>
            <span className="registry-record-id">Record {String(p.id).padStart(3, '0')}</span>
            <img alt={`Sprite of ${p.name}`} src={p.sprites.front_default} />
            <Link className="registry-record-link" to={`/pokemon/${p.name}`}>
              {p.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Home
