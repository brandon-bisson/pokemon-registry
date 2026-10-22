import { useQuery } from '@tanstack/react-query'
import { fetchPokemonGeneration } from '../apis/pokemon.ts'
import { Link } from 'react-router'
import LoadingSpinner from './LoadingSpinner.tsx'

function Home() {
  const {data: generation , isPending, isError, error} = useQuery ({
  queryKey: ['pokemon', 'generation', 1],
  queryFn: () => fetchPokemonGeneration(1)
})

  if (isPending) {
    return <p><LoadingSpinner /></p>
  }

  if (isError){
    return <p>Something Went Wrong: {error.message}</p>
  }

  return (
     
    <>
      <h2>Pokémon in {generation.main_region.name}:</h2>
      <ul>
        {generation.pokemon_species.map((p) => (
          <li key={p.url}>
            <Link to={`/pokemon/${p.name}`}>{p.name}</Link>
          </li>
        ))}
      </ul>
    </>
  )
}

export default Home
