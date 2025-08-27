export default defineEventHandler(async (event) => {
  await new Promise(resolve => setTimeout(resolve, 2000))

  // Send errors:
  // return sendError(event, createError({
  //   statusCode: 500,
  //   statusMessage: 'Something went wrong',
  // }))  

  return [
    {
      id: 1,
      title: 'Learn Nuxt',
      done: false,
    },
    {
      id: 1,
      title: 'Learn Angular',
      done: false,
    },
  ]
})
