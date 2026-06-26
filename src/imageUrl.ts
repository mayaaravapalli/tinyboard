const IMAGE_EXT = /\.(avif|gif|jpe?g|png|svg|webp)(\?|$)/i

export function looksLikeImageUrl(raw: string): boolean {
  const url = raw.trim()
  if (!url) return false

  try {
    const { hostname, pathname } = new URL(url)
    if (IMAGE_EXT.test(pathname)) return true

    const host = hostname.toLowerCase()
    return (
      host.includes('unsplash.com') ||
      host.includes('images.unsplash.com') ||
      host.includes('picsum.photos') ||
      host.includes('wikimedia.org') ||
      host.includes('imgur.com') ||
      host.includes('i.imgur.com')
    )
  } catch {
    return false
  }
}

export function imageUrlHint(raw: string): string | null {
  const url = raw.trim()
  if (!url) return null

  if (!looksLikeImageUrl(url)) {
    return 'That link may not be a direct image. Right-click a photo online and choose “Copy Image Address”.'
  }

  return null
}
