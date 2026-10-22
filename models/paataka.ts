

export interface Team {
  team: TeamMember[]
}

export interface TeamMember {
  "og-name": string;
  "custom-name": string;
  "og-id": number;
  moves: Move[]; 
}

export interface Move {
  move1: string
  move2: string
  move3: string
  move4: string
}