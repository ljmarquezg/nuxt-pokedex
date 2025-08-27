import type { PokemonData } from "~/types/pokemonData";

export default defineEventHandler(async (event) => {
  try {
    const query = getQuery(event)
    const { name, limit, offset, includeEvolution = true } = query
debugger
    if (!name) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Pokemon ID is required'
      })
    }

    const pokemonData: PokemonData = await $fetch(`https://pokeapi.co/api/v2/pokemon/${name}`, {
      query: { limit, offset },
    });
    let result: PokemonData = { ...pokemonData }
    const id: string = result.id;

    // Optionally include evolution chain
    if (includeEvolution === 'true' || includeEvolution) {
      try {
        // Call our separate evolution API
        result.evolution_data = await $fetch(`/api/evolution`, {
          query: { id }
        })
      } catch (evolutionError) {
        console.warn('Could not fetch evolution data:', evolutionError)
        result.evolution_data = null
      }
    }

    // Cache based on complexity of request
    const cacheTime = includeEvolution === 'true' ? 7200 : 3600 // 2 hours if evolution, 1 hour otherwise
    setHeader(event, 'Cache-Control', `public, max-age=${cacheTime}`)

    return result

  } catch (error: unknown) {
    // Send errors:
    return sendError(event, createError({
      statusCode: error?.statusCode,
      statusMessage: error?.statusMessage,
    }))
  }
})
