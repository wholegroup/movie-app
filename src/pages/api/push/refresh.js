import SyncBackendService from '@lib/SyncBackendService.js'

/**
 * @param {import('next').NextApiRequest} req
 * @param {import('next').NextApiResponse} res
 * @returns {Promise<void>}
 */
export default async function handler (req, res) {
  const syncService = new SyncBackendService(process.env.MOVIE_APP_USERS_DB)
  try {
    await syncService.open({ runMigration: true })
    await refresh(req, res, syncService)
  } catch (err) {
    console.error('Refresh push failed:', err)
    if (!res.headersSent) {
      res.status(500).json({
        error: 'Internal Server Error'
      })
    }
  } finally {
    if (syncService.isOpen()) {
      await syncService.close()
    }
  }
}

/**
 * @param {import('next').NextApiRequest} req
 * @param {import('next').NextApiResponse} res
 * @param {SyncBackendService} syncService
 * @returns {Promise<void>}
 */
async function refresh (req, res, syncService) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST'])
    res.status(405).json({
      error: `Method ${req.method} Not Allowed`
    })
    return
  }

  // invalid endpoint
  if (typeof req.body !== 'string' || !req.body) {
    res.status(400).json({
      error: 'Invalid push endpoint'
    })
    return
  }

  const pushId = await syncService.refreshPush(req.body)
  if (pushId === null) {
    res.status(404).json({
      error: 'Push endpoint not found'
    })
    return
  }

  res.status(200)
    .json({ status: 'ok' })
}
