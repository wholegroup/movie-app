export class HttpError extends Error {
  /**
   * @param {string} message
   * @param {number} status
   * @param {string} [code]
   */
  constructor (message, status, code) {
    super(message)
    this.name = 'HttpError'
    this.status = status
    this.code = code
  }
}
