
export const uploadEquipmentImage = async (file: File) => {
  const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

  if (!apiKey) {
    throw new Error("ImgBB API key is missing.");
  }

  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(
    `https://api.imgbb.com/1/upload?key=${apiKey}`,
    {
      method: "POST",
      body: formData,
    }
  );

  const contentType = res.headers.get("content-type") || "";

  if (!contentType.includes("json")) {
    throw new Error(
      `Image upload service returned a non-JSON response (HTTP ${res.status}).`
    );
  }

  const result = await res.json();

  if (!res.ok || !result.success) {
    throw new Error(result.error?.message || "Image upload failed.");
  }

  return result.data.url as string;
};
