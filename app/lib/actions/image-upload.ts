"use server"

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"]
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024
const MAX_PROFILE_IMAGE_SIZE_BYTES = 2 * 1024 * 1024

function getImgbbApiKey() {
  return process.env.IMGBB_API_KEY?.trim() || ""
}

// The key stays on the server. The browser only learns whether upload is turned on.
export async function isImageUploadAvailable(): Promise<boolean> {
  return Boolean(getImgbbApiKey())
}

async function uploadImageToImgbbWithLimit(
  file: File,
  maxSizeBytes: number,
  sizeErrorMessage: string
): Promise<string> {
  const apiKey = getImgbbApiKey()

  if (!apiKey) {
    throw new Error(
      "Image upload is unavailable right now. Please use a direct image URL instead."
    )
  }

  const fileType = typeof file?.type === "string" ? file.type : ""
  const fileSize = typeof file?.size === "number" ? file.size : -1

  if (fileSize < 0 || typeof file?.arrayBuffer !== "function") {
    throw new Error("Please select a JPG, PNG, or WEBP image.")
  }

  if (!ALLOWED_IMAGE_TYPES.includes(fileType)) {
    throw new Error("Please select a JPG, PNG, or WEBP image.")
  }

  if (fileSize > maxSizeBytes) {
    throw new Error(sizeErrorMessage)
  }

  const formData = new FormData()
  formData.append("image", file)

  const response = await fetch(
    `https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      body: formData,
    }
  )

  const contentType = response.headers.get("content-type") || ""

  if (!contentType.includes("json")) {
    throw new Error(
      `Image upload service returned an unexpected response (HTTP ${response.status}).`
    )
  }

  const result = await response.json()

  if (
    !response.ok ||
    !result?.success ||
    typeof result?.data?.url !== "string"
  ) {
    throw new Error(result?.error?.message || "Image upload failed.")
  }

  return result.data.url
}

// Upload an image file to ImgBB when IMGBB_API_KEY is configured
export async function uploadImageToImgbb(file: File): Promise<string> {
  return uploadImageToImgbbWithLimit(
    file,
    MAX_IMAGE_SIZE_BYTES,
    "Image size must be less than 5MB."
  )
}

export async function uploadProfileImageToImgbb(file: File): Promise<string> {
  return uploadImageToImgbbWithLimit(
    file,
    MAX_PROFILE_IMAGE_SIZE_BYTES,
    "Profile image size must be 2MB or less."
  )
}
