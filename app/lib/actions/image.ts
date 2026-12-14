// Check if a string is a valid http or https image URL
export function isValidImageUrl(value: string): boolean {
  try {
    const parsedUrl = new URL(value.trim())
    return parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:"
  } catch {
    return false
  }
}
