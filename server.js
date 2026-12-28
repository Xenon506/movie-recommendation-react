import { createServer } from 'node:http'

const port = Number(process.env.API_PORT || 3001)
const accessToken = process.env.TMDB_ACCESS_TOKEN
const apiKey = process.env.TMDB_API_KEY
const tmdbApiBaseUrl = 'https://api.themoviedb.org/3'

function sendJson(response, status, body) {
  response.writeHead(status, { 'content-type': 'application/json; charset=utf-8' })
  response.end(JSON.stringify(body))
}

async function getTmdbData(path, params = {}) {
  const url = new URL(`${tmdbApiBaseUrl}${path}`)
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value)
  }

  const headers = { accept: 'application/json' }
  if (accessToken) {
    headers.authorization = `Bearer ${accessToken}`
  } else if (apiKey) {
    url.searchParams.set('api_key', apiKey)
  }

  const upstreamResponse = await fetch(url, { headers })

  if (!upstreamResponse.ok) {
    console.error('TMDB request failed with status:', upstreamResponse.status)
    if (upstreamResponse.status === 401) {
      throw new Error('TMDB rejected the credentials. Check the API key or Read Access Token.')
    }
    throw new Error('TMDB could not complete the movie request.')
  }

  return upstreamResponse.json()
}

function normalizeMovies(results) {
  if (!Array.isArray(results)) {
    throw new Error('TMDB returned an unexpected response shape.')
  }

  return results
    .filter((movie) => Number.isInteger(movie.id) && typeof movie.title === 'string')
    .map(({ id, title, poster_path, release_date, overview, vote_average }) => ({
      id,
      title,
      poster_path: typeof poster_path === 'string' ? poster_path : null,
      release_date: typeof release_date === 'string' ? release_date : '',
      overview: typeof overview === 'string' ? overview : '',
      vote_average: typeof vote_average === 'number' ? vote_average : null,
    }))
}

const server = createServer(async (request, response) => {
  const requestUrl = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`)

  if (request.method !== 'GET' || !requestUrl.pathname.startsWith('/api/movies/')) {
    sendJson(response, 404, { error: 'Not found.' })
    return
  }

  if (!accessToken && !apiKey) {
    sendJson(response, 500, { error: 'TMDB_API_KEY or TMDB_ACCESS_TOKEN is not configured.' })
    return
  }

  try {
    if (requestUrl.pathname === '/api/movies/popular') {
      const data = await getTmdbData('/movie/popular')
      sendJson(response, 200, normalizeMovies(data.results))
      return
    }

    if (requestUrl.pathname === '/api/movies/search') {
      const query = requestUrl.searchParams.get('q')?.trim()
      if (!query) {
        sendJson(response, 400, { error: 'A movie title is required.' })
        return
      }

      const data = await getTmdbData('/search/movie', { query })
      sendJson(response, 200, normalizeMovies(data.results))
      return
    }

    const movieIdMatch = requestUrl.pathname.match(/^\/api\/movies\/(\d+)$/)
    if (movieIdMatch) {
      const data = await getTmdbData(`/movie/${movieIdMatch[1]}`)
      const [movie] = normalizeMovies([data])
      if (!movie) {
        throw new Error('TMDB returned an unexpected movie response.')
      }

      sendJson(response, 200, movie)
      return
    }

    sendJson(response, 404, { error: 'Not found.' })
  } catch (error) {
    console.error('Movie API request failed:', error)
    sendJson(response, 502, {
      error: error instanceof Error ? error.message : 'Could not fetch movies from TMDB.',
    })
  }
})

server.listen(port, '127.0.0.1', () => {
  console.log(`Movie API proxy listening on http://127.0.0.1:${port}`)
})
