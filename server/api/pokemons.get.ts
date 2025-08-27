export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const limit = query.limit || 20
  const offset = query.offset || 0

  return await $fetch('https://pokeapi.co/api/v2/pokemon', {
    query: { limit, offset }
  })
})
