export function setTheme(value = 'dark') {
  document.documentElement.setAttribute('theme', value)
}

export function getTheme() {
  const theme = document.documentElement.getAttribute('theme')
  if (theme) return theme
  return 'dark'
}
