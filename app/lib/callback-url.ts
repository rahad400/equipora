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

  // Never send a signed-in user back to an auth page: /login with a
  // /login callback would redirect to itself forever.
  const callbackPath = callbackUrl.split(/[?#]/)[0]
  if (callbackPath === "/login" || callbackPath === "/signup") {
    return ""
  }

  return callbackUrl
}
