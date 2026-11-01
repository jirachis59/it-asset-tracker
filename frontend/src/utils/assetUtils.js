export function getErrorMessage(error) {
  return error instanceof Error
    ? error.message
    : "An unexpected error occurred.";
}

export function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return date.toLocaleString();
}

export function getCategoryName(asset, categories) {
  if (asset.categoryName) return asset.categoryName;
  if (typeof asset.category === "string") return asset.category;
  if (asset.category?.name) return asset.category.name;

  const categoryId = asset.categoryId ?? asset.category?.id;

  const category = categories.find(
    (item) => String(item.id) === String(categoryId)
  );

  return category?.name || "—";
}

export function getAssignedUsername(asset) {
  return (
    asset.assignedToUsername ||
    asset.assignedTo?.username ||
    asset.assignedUser?.username ||
    asset.assignedToName ||
    "—"
  );
}

export function getAssetStatus(asset) {
  return String(asset.status || "UNKNOWN").toUpperCase();
}