const dateFormatter = new Intl.DateTimeFormat('en-US', {
  day: 'numeric',
  month: 'short',
  year: 'numeric'
})

/**
 * Formats date.
 * @param {string|number|Date|null|undefined} date
 * @returns {string}
 */
export function formatDate (date) {
  if (!date) {
    return '—'
  }

  return dateFormatter.format(new Date(date))
}
