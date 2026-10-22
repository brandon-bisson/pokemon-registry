import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { TOKEN } from '../env.ts'
import {TeamMember} from '../../models/paataka.ts'
import request from 'superagent'


export function useAddPokemon() {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async (values: { TeamMember: TeamMember }) => {
      const res = await request
        .post('https://paataka.cloud/api/_/fluffy-foxes/team')
        .auth(TOKEN, { type: 'bearer' })
        .send( values )

      return res.body
    },

    onSuccess: async () => {
      qc.invalidateQueries({ queryKey: ['team'] })
    },
  })
}