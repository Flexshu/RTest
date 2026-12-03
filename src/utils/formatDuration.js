export function formatDuration(minutes) {
  const total = Number(minutes)
  const hours = Math.floor(total / 60)
  const rest = total % 60

  if (hours === 0) {
    return `${rest} хв`
  }

  if (rest === 0) {
    return `${hours} год`
  }

  return `${hours} год ${rest} хв`
}