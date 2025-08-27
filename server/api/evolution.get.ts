import type { PokemonData } from "~/types/pokemonData";

export default defineEventHandler(async (event) => {
  debugger;
  try {
    const query = getQuery(event)
    const { id } = query

    if (!id) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Pokemon ID is required'
      })
    }

    const evolution: PokemonData = await $fetch(`https://pokeapi.co/api/v2/evolution-chain/${id}`);
    return { ...evolution }
  } catch (error: unknown) {
    // Send errors:
    return sendError(event, createError({
      statusCode: error?.statusCode,
      statusMessage: error?.statusMessage,
    }))
  }
})
