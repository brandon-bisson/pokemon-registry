import { useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { fetchTeam } from '../apis/paataka'
import LoadingSpinner from './LoadingSpinner'
import { TeamMember } from '../../models/paataka'

function TeamPage() {
  const {
    data: team,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ['team'],
    queryFn: () => fetchTeam(),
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
  return (
    <>
      <p>team page</p>
      <ul>
        {team.items.map((p: TeamMember) => (
          <li key={p['og-id']}>{p['og-name']}</li>
        ))}
      </ul>
    </>
  )
}

export default TeamPage
