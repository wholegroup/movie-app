import SyncBackendService from '../../lib/SyncBackendService.js'
import Toolbar from '../components/app/Toolbar.js'
import MovieItem from '../components/movie/MovieItem.js'
import MovieLoader from '../components/movie/MovieLoader.js'
import MovieContextProvider from '../components/movie/MovieContextProvider.js'

// noinspection JSUnusedGlobalSymbols
/**
 * Movie page
 */
export default function MoviePage ({ ...pageProps }) {
  return (
    <MovieContextProvider {...pageProps}>
      <Toolbar />
      <MovieLoader />
      <MovieItem />
    </MovieContextProvider>
  )
}

// noinspection JSUnusedGlobalSymbols
/**
 * @param {{
 *   query: import('querystring').ParsedUrlQuery,
 *   req: import('http').IncomingMessage,
 *   res: import('http').ServerResponse
 * }} params
 * @returns {Promise<object>}
 */
export const getServerSideProps = async function ({ query, req, res }) {
  const slug = (/** @type {string[]} */ (query.slug)).join('/')
  const syncService = new SyncBackendService(process.env.MOVIE_APP_MOVIES_DB)
  try {
    await syncService.open()

    const movie = await syncService.findMovieBySlug(slug)
    if (!movie) {
      const clientIp = req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '???'
      console.warn(`${clientIp} [${new Date().toISOString()}] 404 Not Found: /${slug}`)
      res.statusCode = 404
      return {
        props: {
          commonStore: {
            responseError: {
              statusCode: res.statusCode
            }
          },
          ts: Date.now()
        }
      }
    }

    return {
      props: {
        ts: Date.now(),
        movieStore: {
          movie,
          votes: await syncService.findVotesByMovieId(movie.movieId),
          images: await syncService.findImagesByMovieId(movie.movieId),
          byBackend: true
        },
      }
    }
  } finally {
    if (syncService.isOpen()) {
      await syncService.close()
    }
  }
}
