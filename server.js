import { createServer } from 'node:http'

const port = Number(process.env.API_PORT || 3001)
const apiKey = process.env.TASTEDIVE_API_KEY

function sendJson(response, status, body) {
  response.writeHead(status, { 'content-type': 'application/json; charset=utf-8' })
  response.end(JSON.stringify(body))
}

const server = createServer(async (request, response) => {
  const requestUrl = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`)

  if (request.method !== 'GET' || requestUrl.pathname !== '/api/movies/search') {
    sendJson(response, 404, { error: 'Not found.' })
    return
  }

  const query = requestUrl.searchParams.get('q')?.trim()
  if (!query) {
    sendJson(response, 400, { error: 'A movie title is required.' })
    return
  }

  if (!apiKey) {
    sendJson(response, 500, { error: 'TASTEDIVE_API_KEY is not configured.' })
    return
  }

  const params = new URLSearchParams({
    q: `movie:${query}`,
    type: 'movie',
    limit: '10',
    k: apiKey,
  })

  try {
    const upstreamResponse = await fetch(`https://tastedive.com/api/similar?${params}`)
    if (!upstreamResponse.ok) {
      console.error('TasteDive request failed with status:', upstreamResponse.status)
      sendJson(response, 502, { error: 'The movie recommendation service could not complete the search.' })
      return
    }

    const data = await upstreamResponse.json()
    const results = data?.Similar?.Results
    if (!Array.isArray(results)) {
      console.error('TasteDive returned an unexpected response shape.')
      sendJson(response, 502, { error: 'The movie recommendation service returned an invalid response.' })
      return
    }

    const movies = results
      .filter((movie) => typeof movie.Name === 'string')
      .map((movie, index) => ({
        id: `${movie.Type || 'movie'}-${movie.Name}-${index}`,
        title: movie.Name,
        poster_path: null,
        release_date: '',
      }))

    sendJson(response, 200, movies)
  } catch (error) {
    console.error('TasteDive request failed:', error)
    sendJson(response, 502, { error: 'Could not connect to the movie recommendation service.' })
  }
})

server.listen(port, '127.0.0.1', () => {
  console.log(`Movie API proxy listening on http://127.0.0.1:${port}`)
})
