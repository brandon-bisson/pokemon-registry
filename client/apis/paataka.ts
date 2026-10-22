import request from 'superagent'
import { TOKEN } from '../env.ts'
import { Team } from '../../models/paataka'
// import type 


export async function fetchTeam() {
  const res = await request
  .get('https://paataka.cloud/api/_/fluffy-foxes/team')
  .auth(TOKEN, { type: 'bearer' })


return res.body as Team}

