export function getSafeCallbackUrl(value: string | null | undefined) {
  if (!value) {
    return ""
  }

  let callbackUrl = value.trim()

  try {
    callbackUrl = decodeURIComponent(callbackUrl)
  } catch {
    return ""
  }

  if (!callbackUrl.startsWith("/")) {
    return ""
  }

  if (callbackUrl.startsWith("//") || callbackUrl.includes("://")) {
    return ""
  }

  if (callbackUrl.includes("\\")) {
    return ""
  }

  return callbackUrl
}
