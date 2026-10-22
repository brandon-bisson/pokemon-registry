export interface PokemonGeneration {
  id: number
  main_region: ApiLink
  moves?: ApiLink[]
  name: string
  weight: number
  height: number
  names?: Name[]
  pokemon_species: Pokemon[]
  types?: ApiLink[]
  version_groups?: ApiLink[]
}

export interface Name {
  language: ApiLink
  name: string
}

export interface ApiLink {
  name: string
  url: string
}

export interface Pokemon {
  name: string
  id: number
  height: number
  weight: number
  base_experience: number
  sprites: {
    front_default: string
    back_default: string
  }
  abilities: Array<Ability>
  moves: Array<Move>
  types: Array<TypeInfo>
  stats: Array<Stats>
}

interface Ability {
  ability: { name: string; url: string }
  is_hidden: boolean
  slot: number
}

interface Move {
  move: { name: string; url: string }
}

interface TypeInfo {
  slot: number
  type: { name: string; url: string }
}

export interface SearchResults {
  results: Result[]
}

export interface Result {
  name: string
  url: string
}

interface Stats {
  stat: { name: string; base_stat: number }
  base_stat: number
  is_hidden: boolean
  slot: number
}