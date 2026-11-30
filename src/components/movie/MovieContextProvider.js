import { useContext } from 'react'
import movieContext from './movieContext.js'
import MovieStore from './MovieStore.js'
import globalContext from '../../context/globalContext.js'

function MovieContextProvider ({ children, ...pageProps }) {
  const { storageService, commonService } = useContext(globalContext)
  const { commonStore, syncStore, notificationStore } = useContext(globalContext)

  let contextValue
  if (typeof window !== 'undefined') {
    contextValue = {
      movieStore: new MovieStore(storageService),
      commonStore,
      syncStore,
      notificationStore,
      commonService
    }
  } else {
    contextValue = {
      movieStore: new MovieStore(null),
      commonStore,
      commonService
    }
  }

  /**
   * Initialize predefined data.
   */
  if (pageProps.movieStore) {
    contextValue.movieStore = Object.assign(
      contextValue.movieStore, pageProps.movieStore)
  }

  if (pageProps.commonStore) {
    contextValue.commonStore = Object.assign(
      contextValue.commonStore, pageProps.commonStore)
  }

  return (
    <movieContext.Provider value={contextValue}>
      {children}
    </movieContext.Provider>
  )
}

export default MovieContextProvider
