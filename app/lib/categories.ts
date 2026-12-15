// Shared equipment categories used by filters, forms, and the home page.
// Older listings may use values outside this list; getCategoryLabel still
// turns those values into a readable label.
export const equipmentCategories = [
  { value: "construction", label: "Construction Equipment" },
  { value: "photography", label: "Photography Equipment" },
  { value: "vehicles-transportation", label: "Vehicles & Transportation" },
  { value: "agriculture", label: "Agriculture Equipment" },
  { value: "electronics", label: "Electronics" },
  { value: "event", label: "Event Equipment" },
  { value: "landscaping", label: "Landscaping" },
  { value: "material-handling", label: "Material Handling" },
  { value: "other", label: "Other" },
]

export function getCategoryLabel(category: string) {
  const key = category?.trim().toLowerCase() ?? ""
  const match = equipmentCategories.find((item) => item.value === key)

  if (match) {
    return match.label
  }

  if (!key) {
    return "Not specified"
  }

  // Legacy values (for example "heavy-machinery") still display nicely.
  return key
    .replace(/-/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
}
