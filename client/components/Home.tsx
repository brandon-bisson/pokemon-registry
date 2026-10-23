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
      <p>
        <LoadingSpinner />
      </p>
    )
  }

  if (isError) {
    return <p>Something Went Wrong: {error.message}</p>
  }

  function genHandler(gen: number) {
    setGen(gen)
  }

  return (
    <>
      <div>
        <button
          onClick={() => {
            genHandler(1)
          }}
        >
          Gen1
        </button>
        <button
          onClick={() => {
            genHandler(2)
          }}
        >
          Gen2
        </button>
        <button
          onClick={() => {
            genHandler(3)
          }}
        >
          Gen3
        </button>
        <button
          onClick={() => {
            genHandler(4)
          }}
        >
          Gen4
        </button>
        <button
          onClick={() => {
            genHandler(5)
          }}
        >
          Gen5
        </button>
        <button
          onClick={() => {
            genHandler(6)
          }}
        >
          Gen6
        </button>
        <button
          onClick={() => {
            genHandler(7)
          }}
        >
          Gen7
        </button>
        <button
          onClick={() => {
            genHandler(8)
          }}
        >
          Gen8
        </button>
        <button
          onClick={() => {
            genHandler(9)
          }}
        >
          Gen9
        </button>
        <h2>Pokémon in {generation.main_region.name}:</h2>
        <ul>
          {/* ADD IMAGES FOR THE MAP */}
          {generation.pokemon_species.map((p) => (
            <li key={p.id}>
              <img alt="sprite of pokemon" src={p.sprites.front_default} />
              <Link to={`/pokemon/${p.name}`}>{p.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default Home
