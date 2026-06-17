export function legacyAsset(path: string) {
  return `/legacy/assets/${path.split('/').map(encodeURIComponent).join('/')}`
}
