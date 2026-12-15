# Pokémon Team Builder

Browse Pokémon by generation, look up any Pokémon's stats, and add your favourites to a team. Data comes from the free [PokéAPI](https://pokeapi.co).

Built in two days (22–23 Oct 2026) as a group project at [Dev Academy Aotearoa](https://devacademy.co.nz), with [Travis Nicol](https://github.com/Da-Insane-T-Man) and [Htem36](https://github.com/harlem-temoananui), as "Team Rocket".

## Screenshots

![The Pokémon Registry, showing every Pokémon in a generation](docs/screenshots/registry.jpg)

![A Pokémon details page with stats, abilities and moves](docs/screenshots/pokemon-details.jpg)

## What it does

- **Pokémon Registry (home page):** shows every Pokémon in a generation with its picture.
- **Details page:** height, weight, abilities, stats and moves, and you can hear its cry.
- **Team builder:** add a Pokémon to your team, saved through Dev Academy's Pātaka data API.

## My part

- Rewrote the `fetchPokemonGeneration` function. PokéAPI's generation list only gives names, so it now loads each Pokémon's full data, which the home page needs for pictures.
- Built the home page grid with each Pokémon's picture.
- Merged the team's pull requests.

## Built with

React · TypeScript · React Query · React Router · Vite · Superagent · PokéAPI

## Run it locally

```bash
npm install
npm run dev
```

Open <http://localhost:5173>. Browsing works straight away. Saving a team needs a Pātaka token in a `.env` file as `VITE_TOKEN`.

## Credit

Originally built in the Dev Academy cohort's GitHub as "Team-Rocket" ([Koanga-2026/Team-Rocket](https://github.com/Koanga-2026/Team-Rocket)). The full history is kept here so everyone's commits still show.
